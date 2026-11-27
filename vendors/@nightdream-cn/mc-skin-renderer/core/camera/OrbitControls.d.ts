import { Vec3 } from "../math/vec3.js";
import { Camera } from "./Camera.js";

//#region src/core/camera/OrbitControls.d.ts
/** Orbit controls configuration */
interface OrbitControlsOptions {
  enableRotate?: boolean;
  enableZoom?: boolean;
  enablePan?: boolean;
  rotateSpeed?: number;
  zoomSpeed?: number;
  minDistance?: number;
  maxDistance?: number;
  minPolarAngle?: number;
  maxPolarAngle?: number;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
}
/** Orbit controls state */
interface OrbitControls {
  enabled: boolean;
  enableRotate: boolean;
  enableZoom: boolean;
  enablePan: boolean;
  rotateSpeed: number;
  zoomSpeed: number;
  minDistance: number;
  maxDistance: number;
  minPolarAngle: number;
  maxPolarAngle: number;
  autoRotate: boolean;
  autoRotateSpeed: number;
  theta: number;
  phi: number;
  distance: number;
  target: Vec3;
  isDragging: boolean;
  lastX: number;
  lastY: number;
  onDistanceChange: ((distance: number) => void) | null;
  onRotationChange: ((theta: number, phi: number) => void) | null;
  camera: Camera;
  element: HTMLElement;
  dispose: () => void;
}
/**
 * Create orbit controls
 */
declare function createOrbitControls(camera: Camera, element: HTMLElement, options?: OrbitControlsOptions): OrbitControls;
//#endregion
export { OrbitControls, createOrbitControls };
//# sourceMappingURL=OrbitControls.d.ts.map