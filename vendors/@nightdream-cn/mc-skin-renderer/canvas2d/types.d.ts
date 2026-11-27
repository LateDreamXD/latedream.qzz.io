import { IImageData } from "./canvas-env.js";

//#region src/canvas2d/types.d.ts
/**
 * A drawable image-like object with width/height dimensions.
 *
 * Any object implementing this interface can be drawn onto a canvas via
 * `ctx.drawImage()`. This covers browser types (HTMLImageElement, ImageBitmap)
 * as well as Node.js canvas libraries (@napi-rs/canvas Image, node-canvas Image, etc.)
 */
interface IImage {
  readonly width: number;
  readonly height: number;
}
/**
 * Texture source types for canvas2d renderers.
 *
 * - `IImageData` — universal, works in all environments
 * - `IImage` — any drawable image object (browser or Node.js canvas libraries)
 * - `string` — URL (browser only)
 * - `Blob` — binary data (browser only)
 */
type TextureSource = IImageData | IImage | string | Blob;
/** Model variant (arm width) */
type ModelVariant = "classic" | "slim";
/** Base render options shared by all renderers */
interface BaseRenderOptions {
  /** Skin texture source (IImageData, drawable image, URL string, or Blob) */
  skin: TextureSource;
  /** Whether to use slim (3-pixel) arm model, default false */
  slim?: boolean;
  /** Whether to show the outer overlay layer, default true */
  showOverlay?: boolean;
  /** Pixel scale factor (1 MC pixel = scale screen pixels), default 8 */
  scale?: number;
  /** Whether the overlay layer should be rendered slightly larger (like in 3D), default false */
  overlayInflated?: boolean;
}
/** Avatar render options */
interface AvatarOptions extends BaseRenderOptions {}
/** Full body view render options (front/back/side) */
interface SkinViewOptions extends BaseRenderOptions {}
/** Isometric (2.5D) view render options */
interface IsometricOptions extends BaseRenderOptions {}
/** Half body render options */
interface HalfBodyOptions extends BaseRenderOptions {}
/** Big head (Q-version) render options */
interface BigHeadOptions extends BaseRenderOptions {
  /** Border width around each body part in virtual pixels, default 2 */
  border?: number;
  /** Border color, default 'black' */
  borderColor?: string;
}
//#endregion
export { AvatarOptions, BaseRenderOptions, BigHeadOptions, HalfBodyOptions, IImage, IsometricOptions, ModelVariant, SkinViewOptions, TextureSource };
//# sourceMappingURL=types.d.ts.map