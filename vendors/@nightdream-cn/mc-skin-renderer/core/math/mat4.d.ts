import { Vec3 } from "./vec3.js";

//#region src/core/math/mat4.d.ts
type Mat4 = Float32Array;
/** Create an identity matrix */
declare function mat4Identity(): Mat4;
/** Create a zero matrix */
declare function mat4Zero(): Mat4;
/** Clone a matrix */
declare function mat4Clone(m: Mat4): Mat4;
/** Copy matrix a to matrix out */
declare function mat4Copy(out: Mat4, a: Mat4): Mat4;
/** Multiply two matrices: out = a * b */
declare function mat4Multiply(a: Mat4, b: Mat4): Mat4;
/** Create a translation matrix */
declare function mat4FromTranslation(v: Vec3): Mat4;
/** Create a scaling matrix */
declare function mat4FromScaling(v: Vec3): Mat4;
/** Create a rotation matrix around X axis */
declare function mat4FromRotationX(rad: number): Mat4;
/** Create a rotation matrix around Y axis */
declare function mat4FromRotationY(rad: number): Mat4;
/** Create a rotation matrix around Z axis */
declare function mat4FromRotationZ(rad: number): Mat4;
/** Translate a matrix by vector */
declare function mat4Translate(m: Mat4, v: Vec3): Mat4;
/** Scale a matrix by vector */
declare function mat4Scale(m: Mat4, v: Vec3): Mat4;
/** Rotate a matrix around X axis */
declare function mat4RotateX(m: Mat4, rad: number): Mat4;
/** Rotate a matrix around Y axis */
declare function mat4RotateY(m: Mat4, rad: number): Mat4;
/** Rotate a matrix around Z axis */
declare function mat4RotateZ(m: Mat4, rad: number): Mat4;
/** Create a perspective projection matrix */
declare function mat4Perspective(fovY: number, aspect: number, near: number, far: number): Mat4;
/** Create an orthographic projection matrix */
declare function mat4Ortho(left: number, right: number, bottom: number, top: number, near: number, far: number): Mat4;
/** Create a look-at view matrix */
declare function mat4LookAt(eye: Vec3, center: Vec3, up: Vec3): Mat4;
/** Invert a matrix */
declare function mat4Invert(m: Mat4): Mat4 | null;
/** Transpose a matrix */
declare function mat4Transpose(m: Mat4): Mat4;
/** Get the translation component of a matrix */
declare function mat4GetTranslation(m: Mat4): Vec3;
/** Get the scaling component of a matrix */
declare function mat4GetScaling(m: Mat4): Vec3;
/** Set matrix to identity (mutable) */
declare function mat4IdentityMut(out: Mat4): Mat4;
/** Multiply two matrices (mutable): out = a * b */
declare function mat4MultiplyMut(out: Mat4, a: Mat4, b: Mat4): Mat4;
/** Translate a matrix by vector (mutable) */
declare function mat4TranslateMut(out: Mat4, m: Mat4, v: Vec3): Mat4;
/** Scale a matrix by vector (mutable) */
declare function mat4ScaleMut(out: Mat4, m: Mat4, v: Vec3): Mat4;
/** Create a translation matrix (mutable) */
declare function mat4FromTranslationMut(out: Mat4, v: Vec3): Mat4;
/** Create a perspective projection matrix (mutable) */
declare function mat4PerspectiveMut(out: Mat4, fovY: number, aspect: number, near: number, far: number): Mat4;
/** Create a look-at view matrix (mutable) */
declare function mat4LookAtMut(out: Mat4, eye: Vec3, center: Vec3, up: Vec3): Mat4;
//#endregion
export { Mat4, mat4Clone, mat4Copy, mat4FromRotationX, mat4FromRotationY, mat4FromRotationZ, mat4FromScaling, mat4FromTranslation, mat4FromTranslationMut, mat4GetScaling, mat4GetTranslation, mat4Identity, mat4IdentityMut, mat4Invert, mat4LookAt, mat4LookAtMut, mat4Multiply, mat4MultiplyMut, mat4Ortho, mat4Perspective, mat4PerspectiveMut, mat4RotateX, mat4RotateY, mat4RotateZ, mat4Scale, mat4ScaleMut, mat4Translate, mat4TranslateMut, mat4Transpose, mat4Zero };
//# sourceMappingURL=mat4.d.ts.map