import { convertOldSkinFormat, isOldSkinFormat } from "../model/uv/SkinUV.js";

//#region src/texture/TextureLoader.ts
/**
* Texture loading utilities
*/
function isImageElement(obj) {
	return typeof obj === "object" && obj !== null && "width" in obj && "height" in obj && "complete" in obj;
}
/**
* Load an image from various sources
*/
async function loadImage(source) {
	if (isImageElement(source)) {
		if (source.complete) return source;
		return new Promise((resolve, reject) => {
			source.addEventListener("load", () => resolve(source));
			source.addEventListener("error", reject);
		});
	}
	if (source instanceof ImageBitmap) {
		const canvas = document.createElement("canvas");
		canvas.width = source.width;
		canvas.height = source.height;
		canvas.getContext("2d").drawImage(source, 0, 0);
		return loadImage(canvas.toDataURL());
	}
	const url = source instanceof Blob ? URL.createObjectURL(source) : source;
	const image = new Image();
	if (typeof source === "string" && !source.startsWith("data:")) image.crossOrigin = "anonymous";
	return new Promise((resolve, reject) => {
		image.addEventListener("load", () => {
			if (source instanceof Blob) URL.revokeObjectURL(url);
			resolve(image);
		});
		image.addEventListener("error", (e) => {
			if (source instanceof Blob) URL.revokeObjectURL(url);
			reject(/* @__PURE__ */ new Error(`Failed to load image: ${e.type}`));
		});
		image.src = url;
	});
}
/**
* Load an image and return as ImageBitmap
*/
async function loadImageBitmap(source) {
	if (source instanceof ImageBitmap) return source;
	if (source instanceof Blob) return createImageBitmap(source);
	const image = await loadImage(source);
	return createImageBitmap(image);
}
/**
* Generic texture loader (alias for loadImageBitmap)
*/
const loadTexture = loadImageBitmap;
/**
* Get image data from an image source
*/
function getImageData(source) {
	const canvas = document.createElement("canvas");
	const width = source.width;
	const height = source.height;
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	ctx.drawImage(source, 0, 0);
	return ctx.getImageData(0, 0, width, height);
}
/**
* Load and process a skin texture
* Handles old 64x32 format conversion
*/
async function loadSkinTexture(source) {
	const image = await loadImage(source);
	const width = image.width;
	const height = image.height;
	if (isOldSkinFormat(width, height)) {
		const convertedData = convertOldSkinFormat(getImageData(image));
		const canvas = document.createElement("canvas");
		canvas.width = width;
		canvas.height = width;
		canvas.getContext("2d").putImageData(convertedData, 0, 0);
		return createImageBitmap(canvas);
	}
	return createImageBitmap(image);
}
/**
* Load a cape texture
*/
async function loadCapeTexture(source) {
	return loadImageBitmap(source);
}
/**
* Load an elytra texture (uses cape texture format)
*/
async function loadElytraTexture(source) {
	return loadImageBitmap(source);
}
/**
* Create a placeholder texture (magenta/black checkerboard)
*/
async function createPlaceholderTexture(width = 64, height = 64) {
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	const size = 8;
	for (let y = 0; y < height; y += size) for (let x = 0; x < width; x += size) {
		ctx.fillStyle = (x / size + y / size) % 2 === 0 ? "#ff00ff" : "#000000";
		ctx.fillRect(x, y, size, size);
	}
	return createImageBitmap(canvas);
}

//#endregion
export { createPlaceholderTexture, loadCapeTexture, loadElytraTexture, loadImage, loadSkinTexture, loadTexture };
//# sourceMappingURL=TextureLoader.js.map