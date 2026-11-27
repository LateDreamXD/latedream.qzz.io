//#region src/viewer/GazeController.d.ts
/** Tuning options for mouse gaze tracking */
interface GazeOptions {
  /** Maximum head yaw relative to the body, in degrees. Default: `55` */
  maxHeadYaw?: number;
  /** Maximum head pitch (up/down), in degrees. Default: `30` */
  maxHeadPitch?: number;
  /** Maximum body yaw relative to the default pose, in degrees. Default: `75` */
  maxBodyYaw?: number;
  /** Gaze yaw when the pointer is at the maximum horizontal offset from the head, in degrees. Default: `100` */
  yawRange?: number;
  /** Gaze pitch when the pointer is at the maximum vertical offset from the head, in degrees. Default: `32` */
  pitchRange?: number;
  /** Exponential smoothing time constant in seconds. Set to `0` to disable smoothing. Default: `0.12` */
  smoothing?: number;
  /**
   * Element that receives pointer events.
   * - `"window"`: the pointer is tracked anywhere on the page (default)
   * - `"canvas"`: tracking is limited to the canvas area
   */
  scope?: "window" | "canvas";
}
/** Gaze pose in radians */
interface GazePose {
  /** Body (root bone) yaw relative to the default pose */
  bodyYaw: number;
  /** Head yaw relative to the body */
  headYaw: number;
  /** Head pitch around the local X axis (negative = looking up) */
  headPitch: number;
}
//#endregion
export { GazeOptions, GazePose };
//# sourceMappingURL=GazeController.d.ts.map