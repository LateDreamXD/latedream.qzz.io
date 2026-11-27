import { TextureFilter, TextureWrap } from "../types.js";
import { textureId } from "../utils.js";

//#region src/core/renderer/webgl/WebGLTexture.ts
/**
* WebGL Texture implementation
*/
var WebGLTextureImpl = class {
	id;
	width;
	height;
	gl;
	texture;
	disposed = false;
	constructor(gl, source, options = {}) {
		this.id = textureId();
		this.gl = gl;
		if (source instanceof HTMLVideoElement) {
			this.width = source.videoWidth;
			this.height = source.videoHeight;
		} else if (source instanceof VideoFrame) {
			this.width = source.displayWidth;
			this.height = source.displayHeight;
		} else {
			this.width = source.width;
			this.height = source.height;
		}
		this.texture = gl.createTexture();
		if (!this.texture) throw new Error("Failed to create WebGL texture");
		gl.bindTexture(gl.TEXTURE_2D, this.texture);
		gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
		const minFilter = this.getGLFilter(options.minFilter ?? TextureFilter.Nearest);
		const magFilter = this.getGLFilter(options.magFilter ?? TextureFilter.Nearest);
		const wrapS = this.getGLWrap(options.wrapU ?? TextureWrap.ClampToEdge);
		const wrapT = this.getGLWrap(options.wrapV ?? TextureWrap.ClampToEdge);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, minFilter);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, magFilter);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrapS);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrapT);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
		gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
		if (options.generateMipmaps) gl.generateMipmap(gl.TEXTURE_2D);
		gl.bindTexture(gl.TEXTURE_2D, null);
	}
	/** Convert filter enum to GL constant */
	getGLFilter(filter) {
		const gl = this.gl;
		switch (filter) {
			case TextureFilter.Linear: return gl.LINEAR;
			default: return gl.NEAREST;
		}
	}
	/** Convert wrap enum to GL constant */
	getGLWrap(wrap) {
		const gl = this.gl;
		switch (wrap) {
			case TextureWrap.Repeat: return gl.REPEAT;
			case TextureWrap.MirrorRepeat: return gl.MIRRORED_REPEAT;
			default: return gl.CLAMP_TO_EDGE;
		}
	}
	/** Get the native WebGL texture */
	getNativeTexture() {
		return this.texture;
	}
	/** Update texture data */
	update(source) {
		if (this.disposed || !this.texture) return;
		const gl = this.gl;
		gl.bindTexture(gl.TEXTURE_2D, this.texture);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
		gl.bindTexture(gl.TEXTURE_2D, null);
	}
	/** Dispose the texture */
	dispose() {
		if (this.disposed) return;
		this.disposed = true;
		if (this.texture) {
			this.gl.deleteTexture(this.texture);
			this.texture = null;
		}
	}
};

//#endregion
export { WebGLTextureImpl };
//# sourceMappingURL=WebGLTexture.js.map