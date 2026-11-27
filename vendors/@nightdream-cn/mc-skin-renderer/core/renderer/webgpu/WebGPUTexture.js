import { TextureFilter, TextureWrap } from "../types.js";
import { textureId } from "../utils.js";

//#region src/core/renderer/webgpu/WebGPUTexture.ts
/**
* WebGPU Texture implementation
*/
var WebGPUTextureImpl = class WebGPUTextureImpl {
	id;
	width;
	height;
	device;
	texture;
	textureView;
	sampler;
	disposed = false;
	/** Version counter for cancelling pending updates */
	updateVersion = 0;
	/** Callback invoked on dispose to clean up external caches */
	onDisposeCallback = null;
	constructor(device, texture, sampler, width, height) {
		this.id = textureId();
		this.device = device;
		this.texture = texture;
		this.textureView = texture.createView();
		this.sampler = sampler;
		this.width = width;
		this.height = height;
	}
	/**
	* Create a WebGPU texture from an image source
	*/
	static async create(device, source, options = {}) {
		let width;
		let height;
		if (source instanceof HTMLVideoElement) {
			width = source.videoWidth;
			height = source.videoHeight;
		} else if (source instanceof VideoFrame) {
			width = source.displayWidth;
			height = source.displayHeight;
		} else {
			width = source.width;
			height = source.height;
		}
		const texture = device.createTexture({
			size: {
				width,
				height
			},
			format: "rgba8unorm",
			usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
		});
		let bitmap = null;
		let ownsBitmap = false;
		try {
			if (source instanceof ImageBitmap) bitmap = source;
			else {
				bitmap = await createImageBitmap(source);
				ownsBitmap = true;
			}
			device.queue.copyExternalImageToTexture({ source: bitmap }, { texture }, {
				width,
				height
			});
		} catch (error) {
			texture.destroy();
			throw error;
		} finally {
			if (ownsBitmap) bitmap?.close();
		}
		return new WebGPUTextureImpl(device, texture, device.createSampler({
			minFilter: WebGPUTextureImpl.convertFilter(options.minFilter ?? TextureFilter.Nearest),
			magFilter: WebGPUTextureImpl.convertFilter(options.magFilter ?? TextureFilter.Nearest),
			addressModeU: WebGPUTextureImpl.convertWrap(options.wrapU ?? TextureWrap.ClampToEdge),
			addressModeV: WebGPUTextureImpl.convertWrap(options.wrapV ?? TextureWrap.ClampToEdge)
		}), width, height);
	}
	/** Set a callback to be invoked when this texture is disposed */
	setOnDispose(callback) {
		this.onDisposeCallback = callback;
	}
	/** Convert filter enum to GPU filter mode */
	static convertFilter(filter) {
		switch (filter) {
			case TextureFilter.Linear: return "linear";
			default: return "nearest";
		}
	}
	/** Convert wrap enum to GPU address mode */
	static convertWrap(wrap) {
		switch (wrap) {
			case TextureWrap.Repeat: return "repeat";
			case TextureWrap.MirrorRepeat: return "mirror-repeat";
			default: return "clamp-to-edge";
		}
	}
	/** Get the native WebGPU texture */
	getNativeTexture() {
		return this.texture;
	}
	/** Get the texture view */
	getTextureView() {
		return this.textureView;
	}
	/** Get the sampler */
	getSampler() {
		return this.sampler;
	}
	/** Update texture data */
	update(source) {
		if (this.disposed) return;
		this.updateVersion++;
		this.updateAsync(source, this.updateVersion).catch((error) => {
			console.warn("WebGPU texture update failed:", error);
		});
	}
	/**
	* Async update implementation with version checking.
	* If the version changes during the async operation, the update is cancelled.
	*/
	async updateAsync(source, version) {
		let bitmap = null;
		let ownsBitmap = false;
		try {
			if (source instanceof ImageBitmap) bitmap = source;
			else {
				bitmap = await createImageBitmap(source);
				ownsBitmap = true;
			}
			if (this.disposed || this.updateVersion !== version) return;
			this.device.queue.copyExternalImageToTexture({ source: bitmap }, { texture: this.texture }, {
				width: this.width,
				height: this.height
			});
		} finally {
			if (ownsBitmap) bitmap?.close();
		}
	}
	/** Dispose the texture */
	dispose() {
		if (this.disposed) return;
		this.disposed = true;
		this.onDisposeCallback?.(this.id);
		this.onDisposeCallback = null;
		this.texture.destroy();
	}
};

//#endregion
export { WebGPUTextureImpl };
//# sourceMappingURL=WebGPUTexture.js.map