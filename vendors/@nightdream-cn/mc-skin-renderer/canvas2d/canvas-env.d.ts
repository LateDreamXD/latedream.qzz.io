//#region src/canvas2d/canvas-env.d.ts
/**
 * Canvas environment abstraction for Node.js / browser portability.
 */
/**
 * Minimal ImageData interface without browser-specific properties like `colorSpace`.
 * Compatible with both DOM ImageData and Node.js canvas library equivalents.
 */
interface IImageData {
  readonly width: number;
  readonly height: number;
  readonly data: Uint8ClampedArray;
}
/**
 * Minimal canvas interface that both HTMLCanvasElement and
 * Node.js canvas libraries (node-canvas, @napi-rs/canvas, skia-canvas) satisfy.
 */
interface ICanvas {
  width: number;
  height: number;
  getContext(contextId: "2d"): ICanvasRenderingContext2D | null;
}
/**
 * Minimal 2D context interface covering the subset used by canvas2d renderers.
 */
interface ICanvasRenderingContext2D {
  canvas: ICanvas;
  imageSmoothingEnabled: boolean;
  fillStyle: string | CanvasGradient | CanvasPattern;
  clearRect(x: number, y: number, w: number, h: number): void;
  fillRect(x: number, y: number, w: number, h: number): void;
  drawImage(image: any, ...args: number[]): void;
  putImageData(imageData: IImageData, dx: number, dy: number): void;
  getImageData(sx: number, sy: number, sw: number, sh: number): IImageData;
  createImageData(sw: number, sh: number): IImageData;
  save(): void;
  restore(): void;
  setTransform(a: number, b: number, c: number, d: number, e: number, f: number): void;
}
type CreateCanvasFn = (width: number, height: number) => ICanvas;
/**
 * Configure the canvas factory for non-browser environments.
 * Must be called before any render function in Node.js.
 *
 * @example
 * ```ts
 * import { createCanvas } from '@napi-rs/canvas'
 * import { setCreateCanvas } from '@daidr/minecraft-skin-renderer/canvas2d'
 * setCreateCanvas((w, h) => createCanvas(w, h) as any)
 * ```
 */
declare function setCreateCanvas(fn: CreateCanvasFn): void;
//#endregion
export { ICanvas, ICanvasRenderingContext2D, IImageData, setCreateCanvas };
//# sourceMappingURL=canvas-env.d.ts.map