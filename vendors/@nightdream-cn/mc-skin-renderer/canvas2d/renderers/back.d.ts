import { ICanvas } from "../canvas-env.js";
import { SkinViewOptions } from "../types.js";

//#region src/canvas2d/renderers/back.d.ts
/**
 * Render the player's full body back view onto the given canvas.
 * Mirror of front view: left/right arms and legs swap positions.
 */
declare function renderSkinBack(canvas: ICanvas, options: SkinViewOptions): Promise<void>;
//#endregion
export { renderSkinBack };
//# sourceMappingURL=back.d.ts.map