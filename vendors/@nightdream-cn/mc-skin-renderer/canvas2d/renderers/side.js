import { parseSkin } from "../skin-parser.js";
import { drawFlatBodyParts, getPixelatedContext } from "./utils.js";

//#region src/canvas2d/renderers/side.ts
const DEFAULT_SCALE = 8;
/**
* Render the player's right side view onto the given canvas.
*
* Layout (8x32 MC pixels):
*   Head:     (0, 0)   8x8  (head depth = 8)
*   Body:     (2, 8)   4x12 (body depth = 4, centered in head width)
*   RightArm: (2, 8)   4x12 (overlapping body, drawn on top)
*   RightLeg: (2, 20)  4x12
*/
async function renderSkinRightSide(canvas, options) {
	const scale = options.scale ?? DEFAULT_SCALE;
	const showOverlay = options.showOverlay ?? true;
	const inflated = options.overlayInflated ?? false;
	const skin = await parseSkin(options.skin, options.slim);
	const totalWidth = 8;
	const totalHeight = 32;
	const pad = showOverlay && inflated ? scale * .5 : 0;
	const w = totalWidth * scale + 2 * pad;
	const h = totalHeight * scale + 2 * pad;
	canvas.width = w;
	canvas.height = h;
	const ctx = getPixelatedContext(canvas);
	ctx.clearRect(0, 0, w, h);
	const bodyOffsetX = 2;
	drawFlatBodyParts(ctx, skin, [
		{
			partName: "rightLeg",
			face: "right",
			x: bodyOffsetX,
			y: 20
		},
		{
			partName: "body",
			face: "right",
			x: bodyOffsetX,
			y: 8
		},
		{
			partName: "rightArm",
			face: "right",
			x: bodyOffsetX,
			y: 8
		},
		{
			partName: "head",
			face: "right",
			x: 0,
			y: 0
		}
	], showOverlay, scale, inflated, pad, skin.textureScale);
}
/**
* Render the player's left side view onto the given canvas.
*
* Layout (8x32 MC pixels):
*   Head:     (0, 0)   8x8  (head depth = 8)
*   Body:     (2, 8)   4x12 (body depth = 4, centered in head width)
*   LeftArm:  (2, 8)   4x12 (overlapping body, drawn on top)
*   LeftLeg:  (2, 20)  4x12
*/
async function renderSkinLeftSide(canvas, options) {
	const scale = options.scale ?? DEFAULT_SCALE;
	const showOverlay = options.showOverlay ?? true;
	const inflated = options.overlayInflated ?? false;
	const skin = await parseSkin(options.skin, options.slim);
	const totalWidth = 8;
	const totalHeight = 32;
	const pad = showOverlay && inflated ? scale * .5 : 0;
	const w = totalWidth * scale + 2 * pad;
	const h = totalHeight * scale + 2 * pad;
	canvas.width = w;
	canvas.height = h;
	const ctx = getPixelatedContext(canvas);
	ctx.clearRect(0, 0, w, h);
	const bodyOffsetX = 2;
	drawFlatBodyParts(ctx, skin, [
		{
			partName: "leftLeg",
			face: "left",
			x: bodyOffsetX,
			y: 20
		},
		{
			partName: "body",
			face: "left",
			x: bodyOffsetX,
			y: 8
		},
		{
			partName: "leftArm",
			face: "left",
			x: bodyOffsetX,
			y: 8
		},
		{
			partName: "head",
			face: "left",
			x: 0,
			y: 0
		}
	], showOverlay, scale, inflated, pad, skin.textureScale);
}

//#endregion
export { renderSkinLeftSide, renderSkinRightSide };
//# sourceMappingURL=side.js.map