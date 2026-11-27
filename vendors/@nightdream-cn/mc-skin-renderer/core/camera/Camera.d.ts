import { Vec3 } from "../math/vec3.js";
import { Mat4 } from "../math/mat4.js";

//#region src/core/camera/Camera.d.ts
/** Camera configuration */
interface CameraOptions {
  fov?: number;
  near?: number;
  far?: number;
  position?: Vec3;
  target?: Vec3;
  up?: Vec3;
}
/** Camera state */
interface Camera {
  fov: number;
  near: number;
  far: number;
  aspect: number;
  position: Vec3;
  target: Vec3;
  up: Vec3;
  projectionMatrix: Mat4;
  viewMatrix: Mat4;
  viewProjectionMatrix: Mat4;
}
/**
 * Create a camera
 */
declare function createCamera(aspect: number, options?: CameraOptions): Camera;
//#endregion
export { Camera, createCamera };
//# sourceMappingURL=Camera.d.ts.map