import { WebGPUBuffer } from "./WebGPUBuffer.js";
import { WebGPUPipeline } from "./WebGPUPipeline.js";
import { WebGPUTextureImpl } from "./WebGPUTexture.js";

//#region src/core/renderer/webgpu/WebGPURenderer.ts
/**
* Uniform buffer layout (must match WGSL struct):
* - modelMatrix:          64 bytes  (offset 0)
* - viewProjectionMatrix: 64 bytes  (offset 64)
* - boneMatrices:         1536 bytes (offset 128, 24 * 64)
* - alphaTest:            4 bytes   (offset 1664)
* - padding:              12 bytes  (offset 1668, align to 16)
* Total: 1680 bytes
*/
const UNIFORM_BUFFER_SIZE = 1696;
const OFFSET_MODEL_MATRIX = 0;
const OFFSET_VIEW_PROJECTION_MATRIX = 64;
const OFFSET_BONE_MATRICES = 128;
const OFFSET_ALPHA_TEST = 1664;
const OFFSET_AMBIENT_INTENSITY = 1668;
const OFFSET_DIFFUSE_INTENSITY = 1672;
const OFFSET_LIGHT_DIRECTION = 1680;
/** Pool size for per-draw-call uniform buffers */
const UNIFORM_POOL_SIZE = 32;
var WebGPURenderer = class WebGPURenderer {
	backend = "webgpu";
	canvas;
	pixelRatio;
	supportsRenderTargets = false;
	device;
	context;
	format;
	disposed = false;
	_width;
	_height;
	sampleCount;
	msaaTexture = null;
	msaaTextureView = null;
	depthTexture = null;
	depthTextureView = null;
	commandEncoder = null;
	renderPassEncoder = null;
	currentTextureView = null;
	uniformBuffers = [];
	uniformBindGroupLayout;
	uniformBindGroups = [];
	uniformData;
	uniformDataView;
	uniformFloat32View;
	currentDrawIndex = 0;
	lastPipelineId = -1;
	textureBindGroupCache = /* @__PURE__ */ new Map();
	constructor(options, device, context, format) {
		this.canvas = options.canvas;
		this.pixelRatio = options.pixelRatio ?? globalThis.devicePixelRatio ?? 1;
		this.device = device;
		this.context = context;
		this.format = format;
		this.sampleCount = options.antialias ?? true ? 4 : 1;
		this._width = this.canvas.width;
		this._height = this.canvas.height;
		this.uniformData = new ArrayBuffer(UNIFORM_BUFFER_SIZE);
		this.uniformDataView = new DataView(this.uniformData);
		this.uniformFloat32View = new Float32Array(this.uniformData);
		this.uniformBindGroupLayout = device.createBindGroupLayout({ entries: [{
			binding: 0,
			visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
			buffer: { type: "uniform" }
		}] });
		for (let i = 0; i < UNIFORM_POOL_SIZE; i++) this.createUniformSlot();
		this.createDepthTexture();
	}
	/**
	* Async factory method for WebGPU initialization
	*/
	static async create(options) {
		if (!navigator.gpu) throw new Error("WebGPU is not supported");
		const adapter = await navigator.gpu.requestAdapter({ powerPreference: "high-performance" });
		if (!adapter) throw new Error("Failed to get WebGPU adapter");
		const device = await adapter.requestDevice({
			requiredFeatures: [],
			requiredLimits: {}
		});
		try {
			const context = options.canvas.getContext("webgpu");
			if (!context) throw new Error("Failed to get WebGPU context");
			const format = navigator.gpu.getPreferredCanvasFormat();
			context.configure({
				device,
				format,
				alphaMode: "premultiplied"
			});
			return new WebGPURenderer(options, device, context, format);
		} catch (error) {
			device.destroy();
			throw error;
		}
	}
	get width() {
		return this._width;
	}
	get height() {
		return this._height;
	}
	/** Create or recreate depth texture and MSAA texture */
	createDepthTexture() {
		if (this.depthTexture) this.depthTexture.destroy();
		if (this.msaaTexture) this.msaaTexture.destroy();
		this.depthTexture = this.device.createTexture({
			size: {
				width: this._width,
				height: this._height
			},
			format: "depth24plus",
			sampleCount: this.sampleCount,
			usage: GPUTextureUsage.RENDER_ATTACHMENT
		});
		this.depthTextureView = this.depthTexture.createView();
		if (this.sampleCount > 1) {
			this.msaaTexture = this.device.createTexture({
				size: {
					width: this._width,
					height: this._height
				},
				format: this.format,
				sampleCount: this.sampleCount,
				usage: GPUTextureUsage.RENDER_ATTACHMENT
			});
			this.msaaTextureView = this.msaaTexture.createView();
		}
	}
	/** Get the uniform bind group layout for pipeline creation */
	getUniformBindGroupLayout() {
		return this.uniformBindGroupLayout;
	}
	/** Get the canvas format for pipeline creation */
	getFormat() {
		return this.format;
	}
	/** Create a buffer */
	createBuffer(usage, data) {
		return new WebGPUBuffer(this.device, usage, data);
	}
	/** Create a texture */
	async createTexture(source, options) {
		const texture = await WebGPUTextureImpl.create(this.device, source, options);
		texture.setOnDispose((id) => this.invalidateTextureCache(id));
		return texture;
	}
	/** Create a pipeline */
	createPipeline(config) {
		return new WebGPUPipeline(this.device, config, this.format, this.uniformBindGroupLayout, this.sampleCount);
	}
	/** Begin a new frame */
	beginFrame() {
		this.lastPipelineId = -1;
		this.currentDrawIndex = 0;
		this.currentTextureView = this.context.getCurrentTexture().createView();
		this.commandEncoder = this.device.createCommandEncoder();
	}
	/** Clear the framebuffer */
	clear(r, g, b, a) {
		if (!this.commandEncoder || !this.currentTextureView || !this.depthTextureView) return;
		const renderPassDescriptor = {
			colorAttachments: [this.msaaTextureView ? {
				view: this.msaaTextureView,
				resolveTarget: this.currentTextureView,
				clearValue: {
					r,
					g,
					b,
					a
				},
				loadOp: "clear",
				storeOp: "discard"
			} : {
				view: this.currentTextureView,
				clearValue: {
					r,
					g,
					b,
					a
				},
				loadOp: "clear",
				storeOp: "store"
			}],
			depthStencilAttachment: {
				view: this.depthTextureView,
				depthClearValue: 1,
				depthLoadOp: "clear",
				depthStoreOp: "store"
			}
		};
		this.renderPassEncoder = this.commandEncoder.beginRenderPass(renderPassDescriptor);
	}
	/** Draw with the given parameters */
	draw(params) {
		if (!this.renderPassEncoder) return;
		const pipeline = params.pipeline;
		if (this.lastPipelineId !== pipeline.id) {
			this.renderPassEncoder.setPipeline(pipeline.getNativePipeline());
			this.lastPipelineId = pipeline.id;
		}
		const { uniforms } = params.bindGroup;
		const float32View = this.uniformFloat32View;
		let minOffset = UNIFORM_BUFFER_SIZE;
		let maxOffset = 0;
		if (uniforms.u_modelMatrix) {
			float32View.set(uniforms.u_modelMatrix, OFFSET_MODEL_MATRIX / 4);
			minOffset = Math.min(minOffset, OFFSET_MODEL_MATRIX);
			maxOffset = Math.max(maxOffset, OFFSET_MODEL_MATRIX + 64);
		}
		if (uniforms.u_viewProjectionMatrix) {
			float32View.set(uniforms.u_viewProjectionMatrix, OFFSET_VIEW_PROJECTION_MATRIX / 4);
			minOffset = Math.min(minOffset, OFFSET_VIEW_PROJECTION_MATRIX);
			maxOffset = Math.max(maxOffset, OFFSET_VIEW_PROJECTION_MATRIX + 64);
		}
		const boneMatrices = uniforms["u_boneMatrices[0]"] || uniforms.u_boneMatrices;
		if (boneMatrices) {
			float32View.set(boneMatrices, OFFSET_BONE_MATRICES / 4);
			minOffset = Math.min(minOffset, OFFSET_BONE_MATRICES);
			maxOffset = Math.max(maxOffset, OFFSET_BONE_MATRICES + 1536);
		}
		if (uniforms.u_alphaTest !== void 0) {
			this.uniformDataView.setFloat32(OFFSET_ALPHA_TEST, uniforms.u_alphaTest, true);
			minOffset = Math.min(minOffset, OFFSET_ALPHA_TEST);
			maxOffset = Math.max(maxOffset, OFFSET_ALPHA_TEST + 4);
		}
		if (uniforms.u_ambientIntensity !== void 0) {
			this.uniformDataView.setFloat32(OFFSET_AMBIENT_INTENSITY, uniforms.u_ambientIntensity, true);
			minOffset = Math.min(minOffset, OFFSET_AMBIENT_INTENSITY);
			maxOffset = Math.max(maxOffset, OFFSET_AMBIENT_INTENSITY + 4);
		}
		if (uniforms.u_diffuseIntensity !== void 0) {
			this.uniformDataView.setFloat32(OFFSET_DIFFUSE_INTENSITY, uniforms.u_diffuseIntensity, true);
			minOffset = Math.min(minOffset, OFFSET_DIFFUSE_INTENSITY);
			maxOffset = Math.max(maxOffset, OFFSET_DIFFUSE_INTENSITY + 4);
		}
		if (uniforms.u_lightDirection) {
			const dir = uniforms.u_lightDirection;
			float32View.set(dir, OFFSET_LIGHT_DIRECTION / 4);
			minOffset = Math.min(minOffset, OFFSET_LIGHT_DIRECTION);
			maxOffset = Math.max(maxOffset, OFFSET_LIGHT_DIRECTION + 16);
		}
		const drawIdx = this.currentDrawIndex;
		while (drawIdx >= this.uniformBuffers.length) this.createUniformSlot();
		if (maxOffset > minOffset) {
			const uploadOffset = minOffset & -4;
			const uploadSize = maxOffset - uploadOffset + 3 & -4;
			this.device.queue.writeBuffer(this.uniformBuffers[drawIdx], uploadOffset, this.uniformData, uploadOffset, uploadSize);
			this.renderPassEncoder.setBindGroup(0, this.uniformBindGroups[drawIdx]);
			this.currentDrawIndex++;
		}
		const { textures } = params.bindGroup;
		const firstTextureKey = Object.keys(textures)[0];
		if (firstTextureKey) {
			const tex = textures[firstTextureKey];
			const cacheKey = tex.id;
			let cached = this.textureBindGroupCache.get(cacheKey);
			if (cached && cached.pipelineId !== pipeline.id) cached = void 0;
			if (!cached) {
				cached = {
					bindGroup: this.device.createBindGroup({
						layout: pipeline.getTextureBindGroupLayout(),
						entries: [{
							binding: 0,
							resource: tex.getSampler()
						}, {
							binding: 1,
							resource: tex.getTextureView()
						}]
					}),
					pipelineId: pipeline.id
				};
				this.textureBindGroupCache.set(cacheKey, cached);
			}
			this.renderPassEncoder.setBindGroup(1, cached.bindGroup);
		}
		for (let i = 0; i < params.vertexBuffers.length; i++) {
			const buffer = params.vertexBuffers[i];
			this.renderPassEncoder.setVertexBuffer(i, buffer.getNativeBuffer());
		}
		if (params.indexBuffer && params.indexCount) {
			const indexBuffer = params.indexBuffer;
			this.renderPassEncoder.setIndexBuffer(indexBuffer.getNativeBuffer(), "uint16");
			this.renderPassEncoder.drawIndexed(params.indexCount);
		} else if (params.vertexCount) this.renderPassEncoder.draw(params.vertexCount);
	}
	/** End the current frame */
	endFrame() {
		if (this.renderPassEncoder) {
			this.renderPassEncoder.end();
			this.renderPassEncoder = null;
		}
		if (this.commandEncoder) {
			this.device.queue.submit([this.commandEncoder.finish()]);
			this.commandEncoder = null;
		}
		this.currentTextureView = null;
	}
	/** Resize the renderer */
	resize(width, height) {
		this._width = Math.floor(width * this.pixelRatio);
		this._height = Math.floor(height * this.pixelRatio);
		this.canvas.width = this._width;
		this.canvas.height = this._height;
		this.createDepthTexture();
	}
	/**
	* Invalidate texture bind group cache for a specific texture.
	* Call this when a texture is updated or disposed.
	*/
	invalidateTextureCache(textureId) {
		this.textureBindGroupCache.delete(textureId);
	}
	/** Add one per-draw uniform slot to the pool. */
	createUniformSlot() {
		const buffer = this.device.createBuffer({
			size: UNIFORM_BUFFER_SIZE,
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		});
		this.uniformBuffers.push(buffer);
		this.uniformBindGroups.push(this.device.createBindGroup({
			layout: this.uniformBindGroupLayout,
			entries: [{
				binding: 0,
				resource: { buffer }
			}]
		}));
	}
	/** Dispose the renderer */
	dispose() {
		if (this.disposed) return;
		this.disposed = true;
		if (this.renderPassEncoder) {
			this.renderPassEncoder.end();
			this.renderPassEncoder = null;
		}
		if (this.commandEncoder) {
			this.device.queue.submit([this.commandEncoder.finish()]);
			this.commandEncoder = null;
		}
		this.textureBindGroupCache.clear();
		this.msaaTextureView = null;
		if (this.msaaTexture) {
			this.msaaTexture.destroy();
			this.msaaTexture = null;
		}
		this.depthTextureView = null;
		if (this.depthTexture) {
			this.depthTexture.destroy();
			this.depthTexture = null;
		}
		this.currentTextureView = null;
		for (const buffer of this.uniformBuffers) buffer.destroy();
		this.uniformBuffers.length = 0;
		this.uniformBindGroups.length = 0;
	}
};
/** Create a WebGPU renderer (async) */
async function createWebGPURenderer(options) {
	return WebGPURenderer.create(options);
}

//#endregion
export { createWebGPURenderer };
//# sourceMappingURL=WebGPURenderer.js.map