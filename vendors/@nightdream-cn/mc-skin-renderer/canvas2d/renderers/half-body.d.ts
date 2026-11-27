import { ICanvas } from "../canvas-env.js";
import { HalfBodyOptions } from "../types.js";

//#region src/canvas2d/renderers/half-body.d.ts
/**
 * Render the player's upper half (head + body + arms) front view onto the given canvas.
 *
 * Classic layout (16x20 MC pixels):
 *   Head:     (4, 0)   8x8
 *   Body:     (4, 8)   8x12
 *   LeftArm:  (0, 8)   4x12
 *   RightArm: (12, 8)  4x12
 *
 * Slim layout (14x20 MC pixels):
 *   Head:     (3, 0)   8x8
 *   Body:     (3, 8)   8x12
 *   LeftArm:  (0, 8)   3x12
 *   RightArm: (11, 8)  3x12
 */
declare function renderHalfBody(canvas: ICanvas, options: HalfBodyOptions): Promise<void>;
//#endregion
export { renderHalfBody };
//# sourceMappingURL=half-body.d.ts.map