import { parseSkin } from "../skin-parser.js";
import { drawFaceWithOverlay, getPixelatedContext } from "./utils.js";

//#region src/canvas2d/renderers/avatar.ts
const DEFAULT_SCALE = 8;
/**
* Render the player's head (front face) onto the given canvas.
* Canvas is resized to 8 * scale × 8 * scale pixels (plus padding if inflated).
*/
async function renderAvatar(canvas, options) {
	const scale = options.scale ?? DEFAULT_SCALE;
	const showOverlay = options.showOverlay ?? true;
	const inflated = options.overlayInflated ?? false;
	const skin = await parseSkin(options.skin, options.slim);
	const pad = showOverlay && inflated ? scale * .5 : 0;
	const w = 8 * scale + 2 * pad;
	const h = 8 * scale + 2 * pad;
	canvas.width = w;
	canvas.height = h;
	const ctx = getPixelatedContext(canvas);
	ctx.clearRect(0, 0, w, h);
	drawFaceWithOverlay(ctx, skin.head.inner.front, showOverlay ? skin.head.outer.front : null, pad, pad, scale, inflated, skin.textureScale);
}

//#endregion
export { renderAvatar };
//# sourceMappingURL=avatar.js.map