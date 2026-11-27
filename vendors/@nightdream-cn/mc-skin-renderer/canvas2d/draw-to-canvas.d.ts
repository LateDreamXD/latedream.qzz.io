import { IImageData } from "./canvas-env.js";

//#region src/canvas2d/draw-to-canvas.d.ts
/**
 * Browser convenience helper to draw ImageData onto an HTMLCanvasElement.
 * Resizes the canvas to match the ImageData dimensions.
 */
declare function drawToCanvas(canvas: HTMLCanvasElement, data: IImageData): void;
//#endregion
export { drawToCanvas };
//# sourceMappingURL=draw-to-canvas.d.ts.map