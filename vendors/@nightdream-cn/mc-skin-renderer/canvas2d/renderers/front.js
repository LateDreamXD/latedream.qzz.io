import { parseSkin } from "../skin-parser.js";
import { drawFlatBodyParts, getPixelatedContext } from "./utils.js";

//#region src/canvas2d/renderers/front.ts
const DEFAULT_SCALE = 8;
/**
* Render the player's full body front view onto the given canvas.
*
* Classic layout (16x32 MC pixels):
*   Head:     (4, 0)   8x8
*   Body:     (4, 8)   8x12
*   LeftArm:  (0, 8)   4x12
*   RightArm: (12, 8)  4x12
*   LeftLeg:  (4, 20)  4x12
*   RightLeg: (8, 20)  4x12
*
* Slim layout (14x32 MC pixels):
*   Head:     (3, 0)   8x8
*   Body:     (3, 8)   8x12
*   LeftArm:  (0, 8)   3x12
*   RightArm: (11, 8)  3x12
*   LeftLeg:  (3, 20)  4x12
*   RightLeg: (7, 20)  4x12
*/
async function renderSkinFront(canvas, options) {
	const scale = options.scale ?? DEFAULT_SCALE;
	const showOverlay = options.showOverlay ?? true;
	const inflated = options.overlayInflated ?? false;
	const skin = await parseSkin(options.skin, options.slim);
	const armWidth = skin.variant === "slim" ? 3 : 4;
	const totalWidth = armWidth * 2 + 8;
	const totalHeight = 32;
	const pad = showOverlay && inflated ? scale * .5 : 0;
	const w = totalWidth * scale + 2 * pad;
	const h = totalHeight * scale + 2 * pad;
	canvas.width = w;
	canvas.height = h;
	const ctx = getPixelatedContext(canvas);
	ctx.clearRect(0, 0, w, h);
	const bodyX = armWidth;
	drawFlatBodyParts(ctx, skin, [
		{
			partName: "leftLeg",
			face: "front",
			x: bodyX + 4,
			y: 20
		},
		{
			partName: "rightLeg",
			face: "front",
			x: bodyX,
			y: 20
		},
		{
			partName: "body",
			face: "front",
			x: bodyX,
			y: 8
		},
		{
			partName: "rightArm",
			face: "front",
			x: 0,
			y: 8
		},
		{
			partName: "leftArm",
			face: "front",
			x: bodyX + 8,
			y: 8
		},
		{
			partName: "head",
			face: "front",
			x: bodyX,
			y: 0
		}
	], showOverlay, scale, inflated, pad, skin.textureScale);
}

//#endregion
export { renderSkinFront };
//# sourceMappingURL=front.js.map