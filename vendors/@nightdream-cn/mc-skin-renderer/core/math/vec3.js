//#region src/core/math/vec3.ts
/** Create a zero vector */
function vec3Zero() {
	return [
		0,
		0,
		0
	];
}
/** Create a vector from components */
function vec3(x, y, z) {
	return [
		x,
		y,
		z
	];
}
/** Clone a vector */
function vec3Clone(v) {
	return [
		v[0],
		v[1],
		v[2]
	];
}
/** Add two vectors */
function vec3Add(a, b) {
	return vec3AddMut([
		0,
		0,
		0
	], a, b);
}
/** Subtract two vectors */
function vec3Sub(a, b) {
	return vec3SubMut([
		0,
		0,
		0
	], a, b);
}
/** Multiply vector by scalar */
function vec3Scale(v, s) {
	return vec3ScaleMut([
		0,
		0,
		0
	], v, s);
}
/** Multiply two vectors component-wise */
function vec3Mul(a, b) {
	return [
		a[0] * b[0],
		a[1] * b[1],
		a[2] * b[2]
	];
}
/** Dot product of two vectors */
function vec3Dot(a, b) {
	return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
/** Cross product of two vectors */
function vec3Cross(a, b) {
	return vec3CrossMut([
		0,
		0,
		0
	], a, b);
}
/** Length (magnitude) of a vector */
function vec3Length(v) {
	return Math.sqrt(vec3LengthSq(v));
}
/** Squared length of a vector (avoids sqrt) */
function vec3LengthSq(v) {
	return v[0] * v[0] + v[1] * v[1] + v[2] * v[2];
}
/** Normalize a vector */
function vec3Normalize(v) {
	return vec3NormalizeMut([
		0,
		0,
		0
	], v);
}
/** Negate a vector */
function vec3Negate(v) {
	return [
		-v[0],
		-v[1],
		-v[2]
	];
}
/** Linear interpolation between two vectors */
function vec3Lerp(a, b, t) {
	return vec3LerpMut([
		0,
		0,
		0
	], a, b, t);
}
/** Distance between two vectors */
function vec3Distance(a, b) {
	const dx = a[0] - b[0], dy = a[1] - b[1], dz = a[2] - b[2];
	return Math.sqrt(dx * dx + dy * dy + dz * dz);
}
/** Check if two vectors are equal (within epsilon) */
function vec3Equals(a, b, epsilon = 1e-6) {
	return Math.abs(a[0] - b[0]) < epsilon && Math.abs(a[1] - b[1]) < epsilon && Math.abs(a[2] - b[2]) < epsilon;
}
/** Transform a vec3 by a 4x4 matrix (assumes w=1) */
function vec3TransformMat4(v, m) {
	const x = v[0];
	const y = v[1];
	const z = v[2];
	const w = m[3] * x + m[7] * y + m[11] * z + m[15];
	return [
		(m[0] * x + m[4] * y + m[8] * z + m[12]) / w,
		(m[1] * x + m[5] * y + m[9] * z + m[13]) / w,
		(m[2] * x + m[6] * y + m[10] * z + m[14]) / w
	];
}
/** Convert Vec3 to Float32Array */
function vec3ToFloat32Array(v) {
	return new Float32Array(v);
}
/** Add two vectors (mutable) */
function vec3AddMut(out, a, b) {
	out[0] = a[0] + b[0];
	out[1] = a[1] + b[1];
	out[2] = a[2] + b[2];
	return out;
}
/** Subtract two vectors (mutable) */
function vec3SubMut(out, a, b) {
	out[0] = a[0] - b[0];
	out[1] = a[1] - b[1];
	out[2] = a[2] - b[2];
	return out;
}
/** Multiply vector by scalar (mutable) */
function vec3ScaleMut(out, v, s) {
	out[0] = v[0] * s;
	out[1] = v[1] * s;
	out[2] = v[2] * s;
	return out;
}
/** Linear interpolation between two vectors (mutable) */
function vec3LerpMut(out, a, b, t) {
	out[0] = a[0] + (b[0] - a[0]) * t;
	out[1] = a[1] + (b[1] - a[1]) * t;
	out[2] = a[2] + (b[2] - a[2]) * t;
	return out;
}
/** Normalize a vector (mutable) */
function vec3NormalizeMut(out, v) {
	const len = vec3Length(v);
	return len === 0 ? vec3ZeroMut(out) : vec3ScaleMut(out, v, 1 / len);
}
/** Cross product of two vectors (mutable) */
function vec3CrossMut(out, a, b) {
	out[0] = a[1] * b[2] - a[2] * b[1];
	out[1] = a[2] * b[0] - a[0] * b[2];
	out[2] = a[0] * b[1] - a[1] * b[0];
	return out;
}
/** Copy vector (mutable) */
function vec3CopyMut(out, v) {
	out[0] = v[0];
	out[1] = v[1];
	out[2] = v[2];
	return out;
}
/** Set vector to zero (mutable) */
function vec3ZeroMut(out) {
	out[0] = 0;
	out[1] = 0;
	out[2] = 0;
	return out;
}

//#endregion
export { vec3, vec3Add, vec3AddMut, vec3Clone, vec3CopyMut, vec3Cross, vec3CrossMut, vec3Distance, vec3Dot, vec3Equals, vec3Length, vec3LengthSq, vec3Lerp, vec3LerpMut, vec3Mul, vec3Negate, vec3Normalize, vec3NormalizeMut, vec3Scale, vec3ScaleMut, vec3Sub, vec3SubMut, vec3ToFloat32Array, vec3TransformMat4, vec3Zero, vec3ZeroMut };
//# sourceMappingURL=vec3.js.map