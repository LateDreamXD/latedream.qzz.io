import { ICanvas } from "../canvas-env.js";
import { SkinViewOptions } from "../types.js";

//#region src/canvas2d/renderers/side.d.ts
/**
 * Render the player's right side view onto the given canvas.
 *
 * Layout (8x32 MC pixels):
 *   Head:     (0, 0)   8x8  (head depth = 8)
 *   Body:     (2, 8)   4x12 (body depth = 4, centered in head width)
 *   RightArm: (2, 8)   4x12 (overlapping body, drawn on top)
 *   RightLeg: (2, 20)  4x12
 */
declare function renderSkinRightSide(canvas: ICanvas, options: SkinViewOptions): Promise<void>;
/**
 * Render the player's left side view onto the given canvas.
 *
 * Layout (8x32 MC pixels):
 *   Head:     (0, 0)   8x8  (head depth = 8)
 *   Body:     (2, 8)   4x12 (body depth = 4, centered in head width)
 *   LeftArm:  (2, 8)   4x12 (overlapping body, drawn on top)
 *   LeftLeg:  (2, 20)  4x12
 */
declare function renderSkinLeftSide(canvas: ICanvas, options: SkinViewOptions): Promise<void>;
//#endregion
export { renderSkinLeftSide, renderSkinRightSide };
//# sourceMappingURL=side.d.ts.map