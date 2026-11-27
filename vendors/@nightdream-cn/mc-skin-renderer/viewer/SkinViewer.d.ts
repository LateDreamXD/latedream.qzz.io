import { BackendType } from "../core/renderer/types.js";
import { TextureSource } from "../texture/TextureLoader.js";
import { PartName, PartsVisibility } from "../model/types.js";
import { GazeOptions } from "./GazeController.js";
import { AnimationConfig } from "../animation/types.js";

//#region src/viewer/SkinViewer.d.ts
/** Back equipment type (cape, elytra, or none) */
type BackEquipment = "cape" | "elytra" | "none";
/** SkinViewer options */
interface SkinViewerOptions {
  canvas: HTMLCanvasElement;
  preferredBackend?: BackendType | "auto";
  antialias?: boolean;
  pixelRatio?: number;
  /**
   * Preserve the drawing buffer after presenting a frame.
   * Leave disabled for better realtime rendering performance.
   */
  preserveDrawingBuffer?: boolean;
  skin?: TextureSource;
  /** Cape texture (64x32 format). Used for both cape and elytra if elytra texture is not provided. */
  cape?: TextureSource;
  /** Back equipment to display: 'cape', 'elytra', or 'none'. Default: 'none' unless cape is provided. */
  backEquipment?: BackEquipment;
  slim?: boolean;
  /** Ambient light intensity (0.0~1.0). Default: 0.6 */
  ambientLight?: number;
  /** Direct light intensity (0.0~1.0). Default: 0.4 */
  directLight?: number;
  fov?: number;
  zoom?: number;
  enableRotate?: boolean;
  enableZoom?: boolean;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
  /**
   * Panorama background. Requires PanoramaPlugin to be registered.
   * Provide a URL or TextureSource for an equirectangular panorama image.
   */
  panorama?: TextureSource;
  /**
   * Make the model follow the mouse pointer.
   *
   * The head turns towards the cursor; when the required head rotation exceeds
   * its limits, the body rotates by the remaining angle so the pose stays natural.
   * Pass `true` to enable with defaults, an object to tune the behaviour, or
   * `false` to disable it.
   *
   * @default false
   */
  gaze?: boolean | GazeOptions;
}
/** SkinViewer interface */
interface SkinViewer {
  setSkin(source: TextureSource | null): Promise<void>;
  /**
   * Set the cape texture (64x32 format).
   * This texture is used for both cape and elytra display.
   */
  setCape(source: TextureSource | null): Promise<void>;
  setSlim(slim: boolean): void;
  /**
   * Set which back equipment to display.
   * @param equipment - 'cape' for cape, 'elytra' for elytra wings, 'none' to hide
   */
  setBackEquipment(equipment: BackEquipment): void;
  /** Get the current back equipment setting */
  readonly backEquipment: BackEquipment;
  /**
   * Get the current parts visibility settings
   */
  getPartsVisibility(): PartsVisibility;
  /**
   * Set visibility for all parts at once
   */
  setPartsVisibility(visibility: PartsVisibility): void;
  /**
   * Set visibility for a specific part
   * @param part - The part name (head, body, leftArm, rightArm, leftLeg, rightLeg)
   * @param layer - The layer to modify ('inner', 'outer', or 'both')
   * @param visible - Whether the layer should be visible
   */
  setPartVisibility(part: PartName, layer: "inner" | "outer" | "both", visible: boolean): void;
  /** Set ambient light intensity (0.0~1.0) */
  setAmbientLight(intensity: number): void;
  /** Get ambient light intensity */
  getAmbientLight(): number;
  /** Set direct light intensity (0.0~1.0) */
  setDirectLight(intensity: number): void;
  /** Get direct light intensity */
  getDirectLight(): number;
  playAnimation(name: string, config?: AnimationConfig): void;
  pauseAnimation(): void;
  resumeAnimation(): void;
  stopAnimation(): void;
  setAnimationSpeed(speed: number): void;
  setAnimationAmplitude(amplitude: number): void;
  readonly isPaused: boolean;
  setRotation(theta: number, phi: number): void;
  getRotation(): {
    theta: number;
    phi: number;
  };
  setZoom(zoom: number): void;
  getZoom(): number;
  setAutoRotate(enabled: boolean): void;
  setAutoRotateSpeed(speed: number): void;
  setEnableRotate(enabled: boolean): void;
  setEnableZoom(enabled: boolean): void;
  resetCamera(): void;
  /**
   * Enable or disable mouse gaze tracking.
   * When disabled, the pose modified by the controller is restored.
   */
  setGaze(enabled: boolean): void;
  /** Update gaze tuning options. Takes effect immediately. */
  setGazeOptions(options: GazeOptions): void;
  /** Whether mouse gaze tracking is enabled */
  readonly gazeEnabled: boolean;
  render(): void;
  startRenderLoop(): void;
  stopRenderLoop(): void;
  resize(width: number, height: number): void;
  screenshot(type?: "png" | "jpeg", quality?: number): string;
  /**
   * Set panorama background. Requires PanoramaPlugin to be registered.
   * @param source - Panorama texture source, or null to clear
   */
  setPanorama(source: TextureSource | null): Promise<void>;
  /** Callback fired when zoom changes via user interaction (wheel or pinch) */
  onZoomChange: ((zoom: number) => void) | null;
  /** Callback fired when rotation changes via user interaction (drag) or auto-rotate */
  onRotationChange: ((theta: number, phi: number) => void) | null;
  readonly isPlaying: boolean;
  readonly currentAnimation: string | null;
  readonly backend: BackendType;
  dispose(): void;
}
/**
 * Create a SkinViewer
 */
declare function createSkinViewer(options: SkinViewerOptions): Promise<SkinViewer>;
//#endregion
export { BackEquipment, SkinViewer, SkinViewerOptions, createSkinViewer };
//# sourceMappingURL=SkinViewer.d.ts.map