import { createBoxUV } from "./common.js";

//#region src/model/uv/SkinUV.ts
/**
* Get UV mapping for classic (4-pixel wide arms) model
*/
function getClassicSkinUV() {
	return {
		head: {
			inner: createBoxUV(0, 0, 8, 8, 8),
			outer: createBoxUV(32, 0, 8, 8, 8)
		},
		body: {
			inner: createBoxUV(16, 16, 8, 12, 4),
			outer: createBoxUV(16, 32, 8, 12, 4)
		},
		rightArm: {
			inner: createBoxUV(40, 16, 4, 12, 4),
			outer: createBoxUV(40, 32, 4, 12, 4)
		},
		leftArm: {
			inner: createBoxUV(32, 48, 4, 12, 4),
			outer: createBoxUV(48, 48, 4, 12, 4)
		},
		rightLeg: {
			inner: createBoxUV(0, 16, 4, 12, 4),
			outer: createBoxUV(0, 32, 4, 12, 4)
		},
		leftLeg: {
			inner: createBoxUV(16, 48, 4, 12, 4),
			outer: createBoxUV(0, 48, 4, 12, 4)
		}
	};
}
/**
* Get UV mapping for slim (3-pixel wide arms) model
*/
function getSlimSkinUV() {
	const classic = getClassicSkinUV();
	return {
		head: classic.head,
		body: classic.body,
		rightLeg: classic.rightLeg,
		leftLeg: classic.leftLeg,
		rightArm: {
			inner: createBoxUV(40, 16, 3, 12, 4),
			outer: createBoxUV(40, 32, 3, 12, 4)
		},
		leftArm: {
			inner: createBoxUV(32, 48, 3, 12, 4),
			outer: createBoxUV(48, 48, 3, 12, 4)
		}
	};
}
/**
* Get UV mapping based on model variant
*/
function getSkinUV(variant) {
	return variant === "slim" ? getSlimSkinUV() : getClassicSkinUV();
}
/**
* Check if skin is old format (2:1 ratio, e.g. 64x32, 128x64)
*/
function isOldSkinFormat(width, height) {
	return width === height * 2;
}
/**
* Convert old format skin (2:1 ratio) to square format.
* Supports any resolution (64x32, 128x64, 256x128, etc.)
* The old format only has right arm/leg textures, which are mirrored for left.
*/
function convertOldSkinFormat(imageData) {
	const width = imageData.width;
	const height = imageData.height;
	if (width === height) return imageData;
	const scale = width / 64;
	const newData = new ImageData(width, width);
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
	copyAndMirror(src, dst, width, Math.round(0), Math.round(16 * s), Math.round(16 * s), Math.round(48 * s), Math.round(16 * s), Math.round(16 * s));
	return newData;
}
/**
* Copy and horizontally mirror a region
*/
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

//#endregion
export { convertOldSkinFormat, getClassicSkinUV, getSkinUV, getSlimSkinUV, isOldSkinFormat };
//# sourceMappingURL=SkinUV.js.map