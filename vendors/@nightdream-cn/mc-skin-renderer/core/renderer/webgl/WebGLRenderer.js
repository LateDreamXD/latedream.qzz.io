import { WebGLBuffer } from "./WebGLBuffer.js";
import { WebGLPipeline } from "./WebGLPipeline.js";
import { WebGLTextureImpl } from "./WebGLTexture.js";

//#region src/core/renderer/webgl/WebGLRenderer.ts
var WebGLRenderer = class {
	backend = "webgl";
	canvas;
	pixelRatio;
	gl;
	disposed = false;
	_width;
	_height;
	lastPipelineId = -1;
	lastVAO = null;
	vaoCache = /* @__PURE__ */ new Map();
	vaoBufferIds = /* @__PURE__ */ new Map();
	constructor(options) {
		this.canvas = options.canvas;
		this.pixelRatio = options.pixelRatio ?? globalThis.devicePixelRatio ?? 1;
		const contextOptions = {
			antialias: options.antialias ?? true,
			alpha: true,
			depth: true,
			stencil: false,
			premultipliedAlpha: false,
			preserveDrawingBuffer: options.preserveDrawingBuffer ?? false,
			powerPreference: "high-performance"
		};
		const gl = this.canvas.getContext("webgl2", contextOptions);
		if (!gl) throw new Error("WebGL2 is not supported");
		this.gl = gl;
		this._width = this.canvas.width;
		this._height = this.canvas.height;
		this.setupGL();
	}
	get width() {
		return this._width;
	}
	get height() {
		return this._height;
	}
	/** Initial WebGL setup */
	setupGL() {
		const gl = this.gl;
		gl.enable(gl.DEPTH_TEST);
		gl.depthFunc(gl.LESS);
		gl.enable(gl.CULL_FACE);
		gl.cullFace(gl.BACK);
		gl.viewport(0, 0, this._width, this._height);
	}
	/** Create a buffer */
	createBuffer(usage, data) {
		return new WebGLBuffer(this.gl, usage, data, (id) => this.deleteVAOsUsingBuffer(id));
	}
	/** Create a texture */
	async createTexture(source, options) {
		return new WebGLTextureImpl(this.gl, source, options);
	}
	/** Create a pipeline (shader program) */
	createPipeline(config) {
		return new WebGLPipeline(this.gl, config);
	}
	/** Begin a new frame */
	beginFrame() {
		this.lastPipelineId = -1;
		this.lastVAO = null;
	}
	/** Clear the framebuffer */
	clear(r, g, b, a) {
		const gl = this.gl;
		gl.clearColor(r, g, b, a);
		gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
	}
	/** Draw with the given parameters */
	draw(params) {
		const gl = this.gl;
		const pipeline = params.pipeline;
		const program = pipeline.getNativeProgram();
		if (!program) return;
		if (this.lastPipelineId !== pipeline.id) {
			gl.useProgram(program);
			pipeline.applyState();
			this.lastPipelineId = pipeline.id;
		}
		const vao = this.getOrCreateVAO(pipeline, params);
		if (this.lastVAO !== vao) {
			gl.bindVertexArray(vao);
			this.lastVAO = vao;
		}
		let textureUnit = 0;
		const { uniforms, textures } = params.bindGroup;
		for (const [name, value] of Object.entries(uniforms)) pipeline.setUniform(name, value);
		for (const [name, texture] of Object.entries(textures)) {
			const tex = texture;
			gl.activeTexture(gl.TEXTURE0 + textureUnit);
			gl.bindTexture(gl.TEXTURE_2D, tex.getNativeTexture());
			pipeline.setUniformInt(name, textureUnit);
			textureUnit++;
		}
		const primitive = pipeline.getGLPrimitive();
		if (params.indexBuffer && params.indexCount) gl.drawElements(primitive, params.indexCount, gl.UNSIGNED_SHORT, 0);
		else if (params.vertexCount) gl.drawArrays(primitive, 0, params.vertexCount);
	}
	/** End the current frame */
	endFrame() {}
	/** Resize the renderer */
	resize(width, height) {
		this._width = Math.floor(width * this.pixelRatio);
		this._height = Math.floor(height * this.pixelRatio);
		this.canvas.width = this._width;
		this.canvas.height = this._height;
		this.gl.viewport(0, 0, this._width, this._height);
	}
	getOrCreateVAO(pipeline, params) {
		const vertexIds = params.vertexBuffers.map((buffer) => buffer.id).join(",");
		const indexId = params.indexBuffer?.id ?? "none";
		const key = `${pipeline.id}|${vertexIds}|${indexId}`;
		const cached = this.vaoCache.get(key);
		if (cached) return cached;
		const gl = this.gl;
		const vao = gl.createVertexArray();
		if (!vao) return null;
		gl.bindVertexArray(vao);
		const layout = pipeline.vertexLayout;
		for (const vertexBuffer of params.vertexBuffers) {
			const buffer = vertexBuffer;
			gl.bindBuffer(gl.ARRAY_BUFFER, buffer.getNativeBuffer());
			for (const attr of layout.attributes) {
				gl.enableVertexAttribArray(attr.location);
				gl.vertexAttribPointer(attr.location, WebGLPipeline.getFormatSize(attr.format), WebGLPipeline.getFormatType(gl, attr.format), WebGLPipeline.isFormatNormalized(attr.format), layout.stride, attr.offset);
			}
		}
		if (params.indexBuffer) {
			const indexBuffer = params.indexBuffer;
			gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer.getNativeBuffer());
		}
		this.vaoCache.set(key, vao);
		this.vaoBufferIds.set(key, new Set([...params.vertexBuffers.map((buffer) => buffer.id), ...params.indexBuffer ? [params.indexBuffer.id] : []]));
		return vao;
	}
	deleteVAOsUsingBuffer(bufferId) {
		for (const [key, vao] of this.vaoCache) if (this.vaoBufferIds.get(key)?.has(bufferId)) {
			this.gl.deleteVertexArray(vao);
			this.vaoCache.delete(key);
			this.vaoBufferIds.delete(key);
			if (this.lastVAO === vao) this.lastVAO = null;
		}
	}
	/** Dispose the renderer */
	dispose() {
		if (this.disposed) return;
		this.disposed = true;
		for (const vao of this.vaoCache.values()) this.gl.deleteVertexArray(vao);
		this.vaoCache.clear();
		this.vaoBufferIds.clear();
		this.lastVAO = null;
		const loseContext = this.gl.getExtension("WEBGL_lose_context");
		if (loseContext) loseContext.loseContext();
	}
};
/** Create a WebGL renderer */
function createWebGLRenderer(options) {
	return new WebGLRenderer(options);
}

//#endregion
export { createWebGLRenderer };
//# sourceMappingURL=WebGLRenderer.js.map