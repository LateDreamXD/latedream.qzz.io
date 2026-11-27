import { Vec3 } from "./vec3.js";
import { Mat4 } from "./mat4.js";

//#region src/core/math/quat.d.ts
type Quat = [number, number, number, number];
/** Create an identity quaternion */
declare function quatIdentity(): Quat;
/** Create a quaternion from components */
declare function quat(x: number, y: number, z: number, w: number): Quat;
/** Clone a quaternion */
declare function quatClone(q: Quat): Quat;
/** Create quaternion from axis and angle */
declare function quatFromAxisAngle(axis: Vec3, rad: number): Quat;
/** Create quaternion from Euler angles (XYZ order) */
declare function quatFromEuler(x: number, y: number, z: number): Quat;
/** Multiply two quaternions */
declare function quatMultiply(a: Quat, b: Quat): Quat;
/** Rotate quaternion around X axis */
declare function quatRotateX(q: Quat, rad: number): Quat;
/** Rotate quaternion around Y axis */
declare function quatRotateY(q: Quat, rad: number): Quat;
/** Rotate quaternion around Z axis */
declare function quatRotateZ(q: Quat, rad: number): Quat;
/** Normalize a quaternion */
declare function quatNormalize(q: Quat): Quat;
/** Invert (conjugate) a quaternion */
declare function quatInvert(q: Quat): Quat;
/** Spherical linear interpolation between two quaternions */
declare function quatSlerp(a: Quat, b: Quat, t: number): Quat;
/** Convert quaternion to 4x4 rotation matrix */
declare function quatToMat4(q: Quat): Mat4;
/** Rotate a vector by a quaternion */
declare function quatRotateVec3(q: Quat, v: Vec3): Vec3;
/** Get axis and angle from quaternion */
declare function quatGetAxisAngle(q: Quat): {
  axis: Vec3;
  angle: number;
};
/** Check if two quaternions are equal (within epsilon) */
declare function quatEquals(a: Quat, b: Quat, epsilon?: number): boolean;
/** Dot product of two quaternions */
declare function quatDot(a: Quat, b: Quat): number;
/** Length (magnitude) of a quaternion */
declare function quatLength(q: Quat): number;
/** Convert quaternion to Float32Array */
declare function quatToFloat32Array(q: Quat): Float32Array;
/** Copy quaternion (mutable) */
declare function quatCopyMut(out: Quat, q: Quat): Quat;
/** Set quaternion to identity (mutable) */
declare function quatIdentityMut(out: Quat): Quat;
/** Multiply two quaternions (mutable) */
declare function quatMultiplyMut(out: Quat, a: Quat, b: Quat): Quat;
/** Normalize a quaternion (mutable) */
declare function quatNormalizeMut(out: Quat, q: Quat): Quat;
/** Spherical linear interpolation between two quaternions (mutable) */
declare function quatSlerpMut(out: Quat, a: Quat, b: Quat, t: number): Quat;
/** Convert quaternion to 4x4 rotation matrix (mutable) */
declare function quatToMat4Mut(out: Mat4, q: Quat): Mat4;
//#endregion
export { Quat, quat, quatClone, quatCopyMut, quatDot, quatEquals, quatFromAxisAngle, quatFromEuler, quatGetAxisAngle, quatIdentity, quatIdentityMut, quatInvert, quatLength, quatMultiply, quatMultiplyMut, quatNormalize, quatNormalizeMut, quatRotateVec3, quatRotateX, quatRotateY, quatRotateZ, quatSlerp, quatSlerpMut, quatToFloat32Array, quatToMat4, quatToMat4Mut };
//# sourceMappingURL=quat.d.ts.map