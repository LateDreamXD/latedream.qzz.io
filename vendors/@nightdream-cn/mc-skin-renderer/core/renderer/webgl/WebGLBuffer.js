import { BufferUsage } from "../types.js";
import { bufferId } from "../utils.js";

//#region src/core/renderer/webgl/WebGLBuffer.ts
/**
* WebGL Buffer implementation
*/
var WebGLBuffer = class {
	id;
	size;
	usage;
	gl;
	buffer;
	target;
	disposed = false;
	onDispose;
	constructor(gl, usage, data, onDispose) {
		this.id = bufferId();
		this.gl = gl;
		this.usage = usage;
		this.size = data.byteLength;
		this.onDispose = onDispose;
		if (usage & BufferUsage.Index) this.target = gl.ELEMENT_ARRAY_BUFFER;
		else this.target = gl.ARRAY_BUFFER;
		this.buffer = gl.createBuffer();
		if (!this.buffer) throw new Error("Failed to create WebGL buffer");
		gl.bindBuffer(this.target, this.buffer);
		gl.bufferData(this.target, data, gl.DYNAMIC_DRAW);
		gl.bindBuffer(this.target, null);
	}
	/** Get the native WebGL buffer */
	getNativeBuffer() {
		return this.buffer;
	}
	/** Get the buffer target (ARRAY_BUFFER or ELEMENT_ARRAY_BUFFER) */
	getTarget() {
		return this.target;
	}
	/** Update buffer data */
	update(data, offset = 0) {
		if (this.disposed || !this.buffer) return;
		this.gl.bindBuffer(this.target, this.buffer);
		this.gl.bufferSubData(this.target, offset, data);
		this.gl.bindBuffer(this.target, null);
	}
	/** Dispose the buffer */
	dispose() {
		if (this.disposed) return;
		this.disposed = true;
		if (this.buffer) {
			this.gl.deleteBuffer(this.buffer);
			this.buffer = null;
		}
		this.onDispose?.(this.id);
	}
};

//#endregion
export { WebGLBuffer };
//# sourceMappingURL=WebGLBuffer.js.map