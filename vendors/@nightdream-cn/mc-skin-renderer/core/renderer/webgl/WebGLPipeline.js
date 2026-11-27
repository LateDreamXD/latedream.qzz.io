import { BlendMode, CullMode, DepthCompare, PrimitiveTopology, VertexFormat } from "../types.js";
import { pipelineId } from "../utils.js";

//#region src/core/renderer/webgl/WebGLPipeline.ts
/**
* WebGL Pipeline (Shader Program) implementation
*/
/** Lookup table for vertex format properties */
const FORMAT_INFO = {
	[VertexFormat.Float32]: {
		size: 1,
		type: WebGL2RenderingContext.FLOAT,
		normalized: false
	},
	[VertexFormat.Float32x2]: {
		size: 2,
		type: WebGL2RenderingContext.FLOAT,
		normalized: false
	},
	[VertexFormat.Float32x3]: {
		size: 3,
		type: WebGL2RenderingContext.FLOAT,
		normalized: false
	},
	[VertexFormat.Float32x4]: {
		size: 4,
		type: WebGL2RenderingContext.FLOAT,
		normalized: false
	},
	[VertexFormat.Uint8x4]: {
		size: 4,
		type: WebGL2RenderingContext.UNSIGNED_BYTE,
		normalized: true
	},
	[VertexFormat.Uint32]: {
		size: 1,
		type: WebGL2RenderingContext.UNSIGNED_INT,
		normalized: false
	}
};
var WebGLPipeline = class {
	id;
	gl;
	program;
	vertexShader;
	fragmentShader;
	uniformCache = /* @__PURE__ */ new Map();
	disposed = false;
	cullMode;
	blendMode;
	depthWrite;
	depthCompare;
	primitive;
	vertexLayout;
	constructor(gl, config) {
		this.id = pipelineId();
		this.gl = gl;
		this.cullMode = config.cullMode ?? CullMode.Back;
		this.blendMode = config.blendMode ?? BlendMode.None;
		this.depthWrite = config.depthWrite ?? true;
		this.depthCompare = config.depthCompare ?? DepthCompare.Less;
		this.primitive = config.primitive ?? PrimitiveTopology.TriangleList;
		this.vertexLayout = config.vertexLayout;
		this.vertexShader = this.compileShader(gl.VERTEX_SHADER, config.vertexShader);
		this.fragmentShader = this.compileShader(gl.FRAGMENT_SHADER, config.fragmentShader);
		this.program = gl.createProgram();
		if (!this.program) throw new Error("Failed to create WebGL program");
		gl.attachShader(this.program, this.vertexShader);
		gl.attachShader(this.program, this.fragmentShader);
		gl.linkProgram(this.program);
		if (!gl.getProgramParameter(this.program, gl.LINK_STATUS)) {
			const info = gl.getProgramInfoLog(this.program);
			throw new Error(`Failed to link shader program: ${info}`);
		}
	}
	/** Compile a shader */
	compileShader(type, source) {
		const gl = this.gl;
		const shader = gl.createShader(type);
		if (!shader) throw new Error("Failed to create shader");
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
			const info = gl.getShaderInfoLog(shader);
			gl.deleteShader(shader);
			throw new Error(`Failed to compile ${type === gl.VERTEX_SHADER ? "vertex" : "fragment"} shader: ${info}`);
		}
		return shader;
	}
	/** Get native WebGL program */
	getNativeProgram() {
		return this.program;
	}
	/** Get uniform location (cached) */
	getUniformLocation(name) {
		if (!this.program) return null;
		if (this.uniformCache.has(name)) return this.uniformCache.get(name);
		const location = this.gl.getUniformLocation(this.program, name);
		if (!location) {
			this.uniformCache.set(name, null);
			return null;
		}
		const numUniforms = this.gl.getProgramParameter(this.program, this.gl.ACTIVE_UNIFORMS);
		let type = this.gl.FLOAT;
		for (let i = 0; i < numUniforms; i++) {
			const uniformInfo = this.gl.getActiveUniform(this.program, i);
			if (uniformInfo && uniformInfo.name === name) {
				type = uniformInfo.type;
				break;
			}
		}
		const info = {
			location,
			type
		};
		this.uniformCache.set(name, info);
		return info;
	}
	/** Set a uniform value */
	setUniform(name, value) {
		if (!this.program) return;
		const gl = this.gl;
		const info = this.getUniformLocation(name);
		if (!info) return;
		const location = info.location;
		if (typeof value === "number") if (Number.isInteger(value) && value >= 0 && value < 32) gl.uniform1f(location, value);
		else gl.uniform1f(location, value);
		else if (value instanceof Float32Array) {
			const len = value.length;
			if (len === 2) gl.uniform2fv(location, value);
			else if (len === 3) gl.uniform3fv(location, value);
			else if (len === 4) gl.uniform4fv(location, value);
			else if (len === 16) gl.uniformMatrix4fv(location, false, value);
			else if (len % 16 === 0) gl.uniformMatrix4fv(location, false, value);
			else gl.uniform1fv(location, value);
		} else if (Array.isArray(value)) {
			const len = value.length;
			if (len === 2) gl.uniform2f(location, value[0], value[1]);
			else if (len === 3) gl.uniform3f(location, value[0], value[1], value[2]);
			else if (len === 4) gl.uniform4f(location, value[0], value[1], value[2], value[3]);
		}
	}
	/** Set an integer uniform (for samplers) */
	setUniformInt(name, value) {
		if (!this.program) return;
		const gl = this.gl;
		const info = this.getUniformLocation(name);
		if (!info) return;
		gl.uniform1i(info.location, value);
	}
	/** Get GL primitive mode */
	getGLPrimitive() {
		const gl = this.gl;
		switch (this.primitive) {
			case PrimitiveTopology.TriangleStrip: return gl.TRIANGLE_STRIP;
			case PrimitiveTopology.LineList: return gl.LINES;
			case PrimitiveTopology.LineStrip: return gl.LINE_STRIP;
			case PrimitiveTopology.PointList: return gl.POINTS;
			default: return gl.TRIANGLES;
		}
	}
	/** Get format info (size, type, normalized) */
	static getFormatInfo(format) {
		return FORMAT_INFO[format];
	}
	/** Get vertex attribute size from format */
	static getFormatSize(format) {
		return FORMAT_INFO[format].size;
	}
	/** Get GL type from format */
	static getFormatType(_gl, format) {
		return FORMAT_INFO[format].type;
	}
	/** Check if format should be normalized */
	static isFormatNormalized(format) {
		return FORMAT_INFO[format].normalized;
	}
	/** Apply pipeline state */
	applyState() {
		const gl = this.gl;
		if (this.cullMode === CullMode.None) gl.disable(gl.CULL_FACE);
		else {
			gl.enable(gl.CULL_FACE);
			gl.cullFace(this.cullMode === CullMode.Front ? gl.FRONT : gl.BACK);
		}
		if (this.blendMode === BlendMode.None) gl.disable(gl.BLEND);
		else {
			gl.enable(gl.BLEND);
			switch (this.blendMode) {
				case BlendMode.Alpha:
					gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
					break;
				case BlendMode.Additive:
					gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
					break;
				case BlendMode.Multiply:
					gl.blendFunc(gl.DST_COLOR, gl.ZERO);
					break;
			}
		}
		gl.depthMask(this.depthWrite);
		switch (this.depthCompare) {
			case DepthCompare.Never:
				gl.depthFunc(gl.NEVER);
				break;
			case DepthCompare.Less:
				gl.depthFunc(gl.LESS);
				break;
			case DepthCompare.Equal:
				gl.depthFunc(gl.EQUAL);
				break;
			case DepthCompare.LessEqual:
				gl.depthFunc(gl.LEQUAL);
				break;
			case DepthCompare.Greater:
				gl.depthFunc(gl.GREATER);
				break;
			case DepthCompare.NotEqual:
				gl.depthFunc(gl.NOTEQUAL);
				break;
			case DepthCompare.GreaterEqual:
				gl.depthFunc(gl.GEQUAL);
				break;
			case DepthCompare.Always:
				gl.depthFunc(gl.ALWAYS);
				break;
		}
	}
	/** Dispose the pipeline */
	dispose() {
		if (this.disposed) return;
		this.disposed = true;
		const gl = this.gl;
		if (this.program) {
			gl.deleteProgram(this.program);
			this.program = null;
		}
		if (this.vertexShader) {
			gl.deleteShader(this.vertexShader);
			this.vertexShader = null;
		}
		if (this.fragmentShader) {
			gl.deleteShader(this.fragmentShader);
			this.fragmentShader = null;
		}
		this.uniformCache.clear();
	}
};

//#endregion
export { WebGLPipeline };
//# sourceMappingURL=WebGLPipeline.js.map