//#region src/core/math/vec3.d.ts
/**
 * 3D Vector operations
 * All functions are immutable and return new arrays
 */
type Vec3 = [number, number, number];
/** Create a zero vector */
declare function vec3Zero(): Vec3;
/** Create a vector from components */
declare function vec3(x: number, y: number, z: number): Vec3;
/** Clone a vector */
declare function vec3Clone(v: Vec3): Vec3;
/** Add two vectors */
declare function vec3Add(a: Vec3, b: Vec3): Vec3;
/** Subtract two vectors */
declare function vec3Sub(a: Vec3, b: Vec3): Vec3;
/** Multiply vector by scalar */
declare function vec3Scale(v: Vec3, s: number): Vec3;
/** Multiply two vectors component-wise */
declare function vec3Mul(a: Vec3, b: Vec3): Vec3;
/** Dot product of two vectors */
declare function vec3Dot(a: Vec3, b: Vec3): number;
/** Cross product of two vectors */
declare function vec3Cross(a: Vec3, b: Vec3): Vec3;
/** Length (magnitude) of a vector */
declare function vec3Length(v: Vec3): number;
/** Squared length of a vector (avoids sqrt) */
declare function vec3LengthSq(v: Vec3): number;
/** Normalize a vector */
declare function vec3Normalize(v: Vec3): Vec3;
/** Negate a vector */
declare function vec3Negate(v: Vec3): Vec3;
/** Linear interpolation between two vectors */
declare function vec3Lerp(a: Vec3, b: Vec3, t: number): Vec3;
/** Distance between two vectors */
declare function vec3Distance(a: Vec3, b: Vec3): number;
/** Check if two vectors are equal (within epsilon) */
declare function vec3Equals(a: Vec3, b: Vec3, epsilon?: number): boolean;
/** Transform a vec3 by a 4x4 matrix (assumes w=1) */
declare function vec3TransformMat4(v: Vec3, m: Float32Array): Vec3;
/** Convert Vec3 to Float32Array */
declare function vec3ToFloat32Array(v: Vec3): Float32Array;
/** Add two vectors (mutable) */
declare function vec3AddMut(out: Vec3, a: Vec3, b: Vec3): Vec3;
/** Subtract two vectors (mutable) */
declare function vec3SubMut(out: Vec3, a: Vec3, b: Vec3): Vec3;
/** Multiply vector by scalar (mutable) */
declare function vec3ScaleMut(out: Vec3, v: Vec3, s: number): Vec3;
/** Linear interpolation between two vectors (mutable) */
declare function vec3LerpMut(out: Vec3, a: Vec3, b: Vec3, t: number): Vec3;
/** Normalize a vector (mutable) */
declare function vec3NormalizeMut(out: Vec3, v: Vec3): Vec3;
/** Cross product of two vectors (mutable) */
declare function vec3CrossMut(out: Vec3, a: Vec3, b: Vec3): Vec3;
/** Copy vector (mutable) */
declare function vec3CopyMut(out: Vec3, v: Vec3): Vec3;
/** Set vector to zero (mutable) */
declare function vec3ZeroMut(out: Vec3): Vec3;
//#endregion
export { Vec3, vec3, vec3Add, vec3AddMut, vec3Clone, vec3CopyMut, vec3Cross, vec3CrossMut, vec3Distance, vec3Dot, vec3Equals, vec3Length, vec3LengthSq, vec3Lerp, vec3LerpMut, vec3Mul, vec3Negate, vec3Normalize, vec3NormalizeMut, vec3Scale, vec3ScaleMut, vec3Sub, vec3SubMut, vec3ToFloat32Array, vec3TransformMat4, vec3Zero, vec3ZeroMut };
//# sourceMappingURL=vec3.d.ts.map