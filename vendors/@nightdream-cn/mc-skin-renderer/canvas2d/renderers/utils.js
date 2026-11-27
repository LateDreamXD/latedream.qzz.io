import { createCanvas } from "../canvas-env.js";

//#region src/canvas2d/renderers/utils.ts
/**
* Shared Canvas 2D rendering utilities
*/
let faceCanvas = null;
let faceContext = null;
/**
* Get a 2D context with nearest-neighbor (pixelated) rendering
*/
function getPixelatedContext(canvas) {
	const ctx = canvas.getContext("2d");
	ctx.imageSmoothingEnabled = false;
	return ctx;
}
/**
* Draw an IImageData onto a canvas context at a specified position and scale.
* Uses nearest-neighbor interpolation via an intermediate canvas.
*/
function drawScaledFace(ctx, face, x, y, scale) {
	const tmp = putFaceOnTempCanvas(face);
	ctx.drawImage(tmp, 0, 0, face.width, face.height, x, y, face.width * scale, face.height * scale);
}
/**
* Draw a face with overlay support.
* When inflated=true, the overlay is rendered 0.5 MC pixels larger on each side.
* textureScale accounts for HD skins (1 for 64x64, 2 for 128x128, etc.)
*/
function drawFaceWithOverlay(ctx, inner, outer, x, y, scale, inflated = false, textureScale = 1) {
	const renderScale = scale / textureScale;
	drawScaledFace(ctx, inner, x, y, renderScale);
	if (outer) if (inflated) {
		const inflate = scale * .5;
		const tmp = putFaceOnTempCanvas(outer);
		const dw = (outer.width + textureScale) * renderScale;
		const dh = (outer.height + textureScale) * renderScale;
		ctx.drawImage(tmp, 0, 0, outer.width, outer.height, x - inflate, y - inflate, dw, dh);
	} else drawScaledFace(ctx, outer, x, y, renderScale);
}
function putFaceOnTempCanvas(face) {
	if (!faceCanvas || !faceContext || faceCanvas.width !== face.width || faceCanvas.height !== face.height) {
		faceCanvas = createCanvas(face.width, face.height);
		faceContext = faceCanvas.getContext("2d");
	} else faceContext.clearRect(0, 0, face.width, face.height);
	faceContext.putImageData(face, 0, 0);
	return faceCanvas;
}
/**
* Draw a flat body view (front, back, or half-body) using a part list.
*
* Parts are drawn in the given order (back-to-front for proper layering).
*/
function drawFlatBodyParts(ctx, skin, parts, showOverlay, scale, inflated, pad, textureScale) {
	for (const p of parts) {
		const partFaces = skin[p.partName];
		drawFaceWithOverlay(ctx, partFaces.inner[p.face], showOverlay ? partFaces.outer[p.face] : null, pad + p.x * scale, pad + p.y * scale, scale, inflated, textureScale);
	}
}

//#endregion
export { drawFaceWithOverlay, drawFlatBodyParts, getPixelatedContext };
//# sourceMappingURL=utils.js.map