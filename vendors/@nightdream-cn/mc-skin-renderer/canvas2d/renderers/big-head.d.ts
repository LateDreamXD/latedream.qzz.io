import { ICanvas } from "../canvas-env.js";
import { BigHeadOptions } from "../types.js";

//#region src/canvas2d/renderers/big-head.d.ts
/**
 * Render a big head (Q-version) character.
 *
 * Output size = (character size + border) * scale.
 */
declare function renderBigHead(canvas: ICanvas, options: BigHeadOptions): Promise<void>;
//#endregion
export { renderBigHead };
//# sourceMappingURL=big-head.d.ts.map