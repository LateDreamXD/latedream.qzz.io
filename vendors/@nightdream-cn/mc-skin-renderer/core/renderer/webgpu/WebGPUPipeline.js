import { BlendMode, CullMode, DepthCompare, PrimitiveTopology, VertexFormat } from "../types.js";
import { pipelineId } from "../utils.js";

//#region src/core/renderer/webgpu/WebGPUPipeline.ts
/**
* WebGPU Pipeline implementation
*/
/** Convert VertexFormat to GPUVertexFormat */
function convertVertexFormat(format) {
	switch (format) {
		case VertexFormat.Float32: return "float32";
		case VertexFormat.Float32x2: return "float32x2";
		case VertexFormat.Float32x3: return "float32x3";
		case VertexFormat.Float32x4: return "float32x4";
		case VertexFormat.Uint8x4: return "uint8x4";
		case VertexFormat.Uint32: return "uint32";
		default: return "float32x3";
	}
}
/** Convert PrimitiveTopology to GPUPrimitiveTopology */
function convertTopology(topology = PrimitiveTopology.TriangleList) {
	switch (topology) {
		case PrimitiveTopology.TriangleStrip: return "triangle-strip";
		case PrimitiveTopology.LineList: return "line-list";
		case PrimitiveTopology.LineStrip: return "line-strip";
		case PrimitiveTopology.PointList: return "point-list";
		default: return "triangle-list";
	}
}
/** Convert CullMode to GPUCullMode */
function convertCullMode(mode = CullMode.Back) {
	switch (mode) {
		case CullMode.None: return "none";
		case CullMode.Front: return "front";
		case CullMode.Back: return "back";
		default: return "back";
	}
}
/** Convert DepthCompare to GPUCompareFunction */
function convertDepthCompare(compare = DepthCompare.Less) {
	switch (compare) {
		case DepthCompare.Never: return "never";
		case DepthCompare.Less: return "less";
		case DepthCompare.Equal: return "equal";
		case DepthCompare.LessEqual: return "less-equal";
		case DepthCompare.Greater: return "greater";
		case DepthCompare.NotEqual: return "not-equal";
		case DepthCompare.GreaterEqual: return "greater-equal";
		case DepthCompare.Always: return "always";
		default: return "less";
	}
}
/** Get blend state for a blend mode */
function getBlendState(mode = BlendMode.None) {
	switch (mode) {
		case BlendMode.None: return;
		case BlendMode.Alpha: return {
			color: {
				srcFactor: "src-alpha",
				dstFactor: "one-minus-src-alpha",
				operation: "add"
			},
			alpha: {
				srcFactor: "one",
				dstFactor: "one-minus-src-alpha",
				operation: "add"
			}
		};
		case BlendMode.Additive: return {
			color: {
				srcFactor: "src-alpha",
				dstFactor: "one",
				operation: "add"
			},
			alpha: {
				srcFactor: "one",
				dstFactor: "one",
				operation: "add"
			}
		};
		case BlendMode.Multiply: return {
			color: {
				srcFactor: "dst",
				dstFactor: "zero",
				operation: "add"
			},
			alpha: {
				srcFactor: "dst-alpha",
				dstFactor: "zero",
				operation: "add"
			}
		};
		default: return;
	}
}
var WebGPUPipeline = class {
	id;
	vertexLayout;
	pipeline;
	textureBindGroupLayout;
	disposed = false;
	constructor(device, config, format, uniformBindGroupLayout, sampleCount = 1) {
		this.id = pipelineId();
		this.vertexLayout = config.vertexLayout;
		const shaderModule = device.createShaderModule({ code: config.vertexShader });
		const vertexBufferLayout = {
			arrayStride: config.vertexLayout.stride,
			attributes: config.vertexLayout.attributes.map((attr) => ({
				shaderLocation: attr.location,
				offset: attr.offset,
				format: convertVertexFormat(attr.format)
			}))
		};
		this.textureBindGroupLayout = device.createBindGroupLayout({ entries: [{
			binding: 0,
			visibility: GPUShaderStage.FRAGMENT,
			sampler: { type: "filtering" }
		}, {
			binding: 1,
			visibility: GPUShaderStage.FRAGMENT,
			texture: { sampleType: "float" }
		}] });
		const pipelineLayout = device.createPipelineLayout({ bindGroupLayouts: [uniformBindGroupLayout, this.textureBindGroupLayout] });
		this.pipeline = device.createRenderPipeline({
			layout: pipelineLayout,
			vertex: {
				module: shaderModule,
				entryPoint: "vs_main",
				buffers: [vertexBufferLayout]
			},
			fragment: {
				module: shaderModule,
				entryPoint: "fs_main",
				targets: [{
					format,
					blend: getBlendState(config.blendMode)
				}]
			},
			primitive: {
				topology: convertTopology(config.primitive),
				cullMode: convertCullMode(config.cullMode)
			},
			depthStencil: {
				depthWriteEnabled: config.depthWrite ?? true,
				depthCompare: convertDepthCompare(config.depthCompare),
				format: "depth24plus"
			},
			multisample: { count: sampleCount }
		});
	}
	/** Get the native WebGPU render pipeline */
	getNativePipeline() {
		return this.pipeline;
	}
	/** Get the texture bind group layout (for creating bind groups) */
	getTextureBindGroupLayout() {
		return this.textureBindGroupLayout;
	}
	/** Dispose the pipeline */
	dispose() {
		if (this.disposed) return;
		this.disposed = true;
	}
};

//#endregion
export { WebGPUPipeline };
//# sourceMappingURL=WebGPUPipeline.js.map