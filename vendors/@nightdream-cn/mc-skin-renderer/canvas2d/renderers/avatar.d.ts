import { ICanvas } from "../canvas-env.js";
import { AvatarOptions } from "../types.js";

//#region src/canvas2d/renderers/avatar.d.ts
/**
 * Render the player's head (front face) onto the given canvas.
 * Canvas is resized to 8 * scale × 8 * scale pixels (plus padding if inflated).
 */
declare function renderAvatar(canvas: ICanvas, options: AvatarOptions): Promise<void>;
//#endregion
export { renderAvatar };
//# sourceMappingURL=avatar.d.ts.map