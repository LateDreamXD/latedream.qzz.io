import { ICanvas } from "../canvas-env.js";
import { SkinViewOptions } from "../types.js";

//#region src/canvas2d/renderers/front.d.ts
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
declare function renderSkinFront(canvas: ICanvas, options: SkinViewOptions): Promise<void>;
//#endregion
export { renderSkinFront };
//# sourceMappingURL=front.d.ts.map