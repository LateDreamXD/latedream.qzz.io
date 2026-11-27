import { getSkinUV, isOldSkinFormat } from "../model/uv/SkinUV.js";
import { loadImage } from "../texture/TextureLoader.js";
import { createCanvas, createImageData } from "./canvas-env.js";

//#region src/canvas2d/skin-parser.ts
/**
* Skin texture parser - extracts face textures from Minecraft skin textures.
* Supports standard (64x64) and high-resolution skins (128x128, 256x256, etc.)
*/
function isImageData(obj) {
	return typeof obj === "object" && obj !== null && "data" in obj && "width" in obj && "height" in obj && obj.data instanceof Uint8ClampedArray;
}
function isDrawableImage(obj) {
	return typeof obj === "object" && obj !== null && typeof obj.width === "number" && typeof obj.height === "number";
}
/**
* Convert a drawable image to IImageData using the canvas factory.
* Works in both browser (HTMLImageElement, ImageBitmap) and Node.js
* (e.g., @napi-rs/canvas Image) environments.
*/
function drawableToImageData(image) {
	const ctx = createCanvas(image.width, image.height).getContext("2d");
	ctx.drawImage(image, 0, 0);
	return ctx.getImageData(0, 0, image.width, image.height);
}
/**
* Convert old format skin (2:1 ratio) to square format.
* Local version using IImageData/createImageData for Node.js compatibility.
*/
function convertOldSkinFormat(imageData) {
	const width = imageData.width;
	const height = imageData.height;
	if (width === height) return imageData;
	const scale = width / 64;
	const newData = createImageData(width, width);
	const src = imageData.data;
	const dst = newData.data;
	for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
		const idx = (y * width + x) * 4;
		dst[idx] = src[idx];
		dst[idx + 1] = src[idx + 1];
		dst[idx + 2] = src[idx + 2];
		dst[idx + 3] = src[idx + 3];
	}
	const s = scale;
	copyAndMirror(src, dst, width, Math.round(40 * s), Math.round(16 * s), Math.round(32 * s), Math.round(48 * s), Math.round(16 * s), Math.round(16 * s));
	copyAndMirror(src, dst, width, 0, Math.round(16 * s), Math.round(16 * s), Math.round(48 * s), Math.round(16 * s), Math.round(16 * s));
	return newData;
}
function copyAndMirror(src, dst, width, srcX, srcY, dstX, dstY, regionW, regionH) {
	for (let y = 0; y < regionH; y++) for (let x = 0; x < regionW; x++) {
		const srcIdx = ((srcY + y) * width + (srcX + regionW - 1 - x)) * 4;
		const dstIdx = ((dstY + y) * width + (dstX + x)) * 4;
		dst[dstIdx] = src[srcIdx];
		dst[dstIdx + 1] = src[srcIdx + 1];
		dst[dstIdx + 2] = src[srcIdx + 2];
		dst[dstIdx + 3] = src[srcIdx + 3];
	}
}
/**
* Parse a skin texture into individual face images for all body parts
*/
async function parseSkin(source, slim) {
	let imageData;
	if (isImageData(source)) imageData = source;
	else if (typeof source === "string" || source instanceof Blob) imageData = drawableToImageData(await loadImage(source));
	else if (isDrawableImage(source)) imageData = drawableToImageData(source);
	else throw new Error("Unsupported texture source type");
	if (isOldSkinFormat(imageData.width, imageData.height)) imageData = convertOldSkinFormat(imageData);
	const scale = imageData.width / 64;
	const variant = slim ? "slim" : "classic";
	const uvMap = getSkinUV(variant);
	return {
		variant,
		textureScale: scale,
		head: extractPartFaces(imageData, uvMap.head.inner, uvMap.head.outer, scale),
		body: extractPartFaces(imageData, uvMap.body.inner, uvMap.body.outer, scale),
		leftArm: extractPartFaces(imageData, uvMap.leftArm.inner, uvMap.leftArm.outer, scale),
		rightArm: extractPartFaces(imageData, uvMap.rightArm.inner, uvMap.rightArm.outer, scale),
		leftLeg: extractPartFaces(imageData, uvMap.leftLeg.inner, uvMap.leftLeg.outer, scale),
		rightLeg: extractPartFaces(imageData, uvMap.rightLeg.inner, uvMap.rightLeg.outer, scale)
	};
}
/**
* Extract inner and outer layer faces for a single body part
*/
function extractPartFaces(imageData, innerUV, outerUV, scale) {
	return {
		inner: extractSixFaces(imageData, innerUV, scale),
		outer: extractSixFaces(imageData, outerUV, scale)
	};
}
/**
* Extract all 6 faces from a BoxUV definition
*/
function extractSixFaces(imageData, uv, scale) {
	return {
		front: extractFace(imageData, uv.front, scale),
		back: extractFace(imageData, uv.back, scale),
		left: extractFace(imageData, uv.left, scale),
		right: extractFace(imageData, uv.right, scale),
		top: extractFace(imageData, uv.top, scale),
		bottom: extractFace(imageData, uv.bottom, scale)
	};
}
/**
* Extract a single face from the skin texture using UV coordinates.
* Output preserves the full resolution of the source texture.
*/
function extractFace(imageData, faceUV, scale) {
	const { u1, v1, u2, v2 } = faceUV;
	const sx = Math.round(u1 * scale);
	const sy = Math.round(v1 * scale);
	const sw = Math.round((u2 - u1) * scale);
	const sh = Math.round((v2 - v1) * scale);
	const output = createImageData(sw, sh);
	const src = imageData.data;
	const dst = output.data;
	const srcWidth = imageData.width;
	for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
		const srcIdx = ((sy + y) * srcWidth + (sx + x)) * 4;
		const dstIdx = (y * sw + x) * 4;
		dst[dstIdx] = src[srcIdx];
		dst[dstIdx + 1] = src[srcIdx + 1];
		dst[dstIdx + 2] = src[srcIdx + 2];
		dst[dstIdx + 3] = src[srcIdx + 3];
	}
	return output;
}

//#endregion
export { parseSkin };
//# sourceMappingURL=skin-parser.js.map