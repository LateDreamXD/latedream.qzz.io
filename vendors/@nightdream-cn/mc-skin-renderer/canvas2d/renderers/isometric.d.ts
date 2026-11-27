import { ICanvas } from "../canvas-env.js";
import { IsometricOptions } from "../types.js";

//#region src/canvas2d/renderers/isometric.d.ts
/**
 * Render the player in isometric (2.5D) projection.
 *
 * The view shows the front and left side of the character simultaneously,
 * with the depth extending to the upper right.
 */
declare function renderSkinIsometric(canvas: ICanvas, options: IsometricOptions): Promise<void>;
//#endregion
export { renderSkinIsometric };
//# sourceMappingURL=isometric.d.ts.map