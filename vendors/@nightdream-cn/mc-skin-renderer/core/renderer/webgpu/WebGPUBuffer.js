import { BufferUsage } from "../types.js";
import { bufferId } from "../utils.js";

//#region src/core/renderer/webgpu/WebGPUBuffer.ts
/**
* WebGPU Buffer implementation
*/
var WebGPUBuffer = class {
	id;
	size;
	usage;
	device;
	buffer;
	disposed = false;
	constructor(device, usage, data) {
		this.id = bufferId();
		this.device = device;
		this.usage = usage;
		this.size = data.byteLength;
		let gpuUsage = GPUBufferUsage.COPY_DST;
		if (usage & BufferUsage.Vertex) gpuUsage |= GPUBufferUsage.VERTEX;
		if (usage & BufferUsage.Index) gpuUsage |= GPUBufferUsage.INDEX;
		if (usage & BufferUsage.Uniform) gpuUsage |= GPUBufferUsage.UNIFORM;
		this.buffer = device.createBuffer({
			size: this.size,
			usage: gpuUsage,
			mappedAtCreation: true
		});
		const mappedRange = this.buffer.getMappedRange();
		new Uint8Array(mappedRange).set(new Uint8Array(data.buffer, data.byteOffset, data.byteLength));
		this.buffer.unmap();
	}
	/** Get the native WebGPU buffer */
	getNativeBuffer() {
		return this.buffer;
	}
	/** Update buffer data */
	update(data, offset = 0) {
		if (this.disposed) return;
		this.device.queue.writeBuffer(this.buffer, offset, data.buffer, data.byteOffset, data.byteLength);
	}
	/** Dispose the buffer */
	dispose() {
		if (this.disposed) return;
		this.disposed = true;
		this.buffer.destroy();
	}
};

//#endregion
export { WebGPUBuffer };
//# sourceMappingURL=WebGPUBuffer.js.map