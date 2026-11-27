//#region src/core/math/quat.ts
/** Create an identity quaternion */
function quatIdentity() {
	return [
		0,
		0,
		0,
		1
	];
}
/** Create a quaternion from components */
function quat(x, y, z, w) {
	return [
		x,
		y,
		z,
		w
	];
}
/** Clone a quaternion */
function quatClone(q) {
	return [
		q[0],
		q[1],
		q[2],
		q[3]
	];
}
/** Create quaternion from axis and angle */
function quatFromAxisAngle(axis, rad) {
	const halfAngle = rad / 2;
	const s = Math.sin(halfAngle);
	return [
		axis[0] * s,
		axis[1] * s,
		axis[2] * s,
		Math.cos(halfAngle)
	];
}
/** Create quaternion from Euler angles (XYZ order) */
function quatFromEuler(x, y, z) {
	const halfX = x / 2;
	const halfY = y / 2;
	const halfZ = z / 2;
	const sx = Math.sin(halfX);
	const cx = Math.cos(halfX);
	const sy = Math.sin(halfY);
	const cy = Math.cos(halfY);
	const sz = Math.sin(halfZ);
	const cz = Math.cos(halfZ);
	return [
		sx * cy * cz + cx * sy * sz,
		cx * sy * cz - sx * cy * sz,
		cx * cy * sz + sx * sy * cz,
		cx * cy * cz - sx * sy * sz
	];
}
/** Multiply two quaternions */
function quatMultiply(a, b) {
	return quatMultiplyMut([
		0,
		0,
		0,
		0
	], a, b);
}
/** Rotate quaternion around X axis */
function quatRotateX(q, rad) {
	const h = rad / 2;
	return quatMultiply(q, [
		Math.sin(h),
		0,
		0,
		Math.cos(h)
	]);
}
/** Rotate quaternion around Y axis */
function quatRotateY(q, rad) {
	const h = rad / 2;
	return quatMultiply(q, [
		0,
		Math.sin(h),
		0,
		Math.cos(h)
	]);
}
/** Rotate quaternion around Z axis */
function quatRotateZ(q, rad) {
	const h = rad / 2;
	return quatMultiply(q, [
		0,
		0,
		Math.sin(h),
		Math.cos(h)
	]);
}
/** Normalize a quaternion */
function quatNormalize(q) {
	return quatNormalizeMut([
		0,
		0,
		0,
		0
	], q);
}
/** Invert (conjugate) a quaternion */
function quatInvert(q) {
	const dot = quatDot(q, q);
	if (dot === 0) return [
		0,
		0,
		0,
		0
	];
	const invDot = 1 / dot;
	return [
		-q[0] * invDot,
		-q[1] * invDot,
		-q[2] * invDot,
		q[3] * invDot
	];
}
/** Spherical linear interpolation between two quaternions */
function quatSlerp(a, b, t) {
	return quatSlerpMut([
		0,
		0,
		0,
		0
	], a, b, t);
}
/** Convert quaternion to 4x4 rotation matrix */
function quatToMat4(q) {
	return quatToMat4Mut(new Float32Array(16), q);
}
/** Rotate a vector by a quaternion */
function quatRotateVec3(q, v) {
	const qx = q[0], qy = q[1], qz = q[2], qw = q[3];
	const x = v[0], y = v[1], z = v[2];
	const ix = qw * x + qy * z - qz * y;
	const iy = qw * y + qz * x - qx * z;
	const iz = qw * z + qx * y - qy * x;
	const iw = -qx * x - qy * y - qz * z;
	return [
		ix * qw + iw * -qx + iy * -qz - iz * -qy,
		iy * qw + iw * -qy + iz * -qx - ix * -qz,
		iz * qw + iw * -qz + ix * -qy - iy * -qx
	];
}
/** Get axis and angle from quaternion */
function quatGetAxisAngle(q) {
	const rad = Math.acos(q[3]) * 2;
	const s = Math.sin(rad / 2);
	if (s > 1e-6) return {
		axis: [
			q[0] / s,
			q[1] / s,
			q[2] / s
		],
		angle: rad
	};
	return {
		axis: [
			1,
			0,
			0
		],
		angle: rad
	};
}
/** Check if two quaternions are equal (within epsilon) */
function quatEquals(a, b, epsilon = 1e-6) {
	return Math.abs(a[0] - b[0]) < epsilon && Math.abs(a[1] - b[1]) < epsilon && Math.abs(a[2] - b[2]) < epsilon && Math.abs(a[3] - b[3]) < epsilon;
}
/** Dot product of two quaternions */
function quatDot(a, b) {
	return a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
}
/** Length (magnitude) of a quaternion */
function quatLength(q) {
	return Math.sqrt(quatDot(q, q));
}
/** Convert quaternion to Float32Array */
function quatToFloat32Array(q) {
	return new Float32Array(q);
}
/** Copy quaternion (mutable) */
function quatCopyMut(out, q) {
	out[0] = q[0];
	out[1] = q[1];
	out[2] = q[2];
	out[3] = q[3];
	return out;
}
/** Set quaternion to identity (mutable) */
function quatIdentityMut(out) {
	out[0] = 0;
	out[1] = 0;
	out[2] = 0;
	out[3] = 1;
	return out;
}
/** Multiply two quaternions (mutable) */
function quatMultiplyMut(out, a, b) {
	const ax = a[0], ay = a[1], az = a[2], aw = a[3];
	const bx = b[0], by = b[1], bz = b[2], bw = b[3];
	out[0] = ax * bw + aw * bx + ay * bz - az * by;
	out[1] = ay * bw + aw * by + az * bx - ax * bz;
	out[2] = az * bw + aw * bz + ax * by - ay * bx;
	out[3] = aw * bw - ax * bx - ay * by - az * bz;
	return out;
}
/** Normalize a quaternion (mutable) */
function quatNormalizeMut(out, q) {
	const len = quatLength(q);
	if (len === 0) return quatIdentityMut(out);
	const invLen = 1 / len;
	out[0] = q[0] * invLen;
	out[1] = q[1] * invLen;
	out[2] = q[2] * invLen;
	out[3] = q[3] * invLen;
	return out;
}
/** Spherical linear interpolation between two quaternions (mutable) */
function quatSlerpMut(out, a, b, t) {
	const ax = a[0], ay = a[1], az = a[2], aw = a[3];
	let bx = b[0], by = b[1], bz = b[2], bw = b[3];
	let cosom = ax * bx + ay * by + az * bz + aw * bw;
	if (cosom < 0) {
		cosom = -cosom;
		bx = -bx;
		by = -by;
		bz = -bz;
		bw = -bw;
	}
	let scale0;
	let scale1;
	if (1 - cosom > 1e-6) {
		const omega = Math.acos(cosom);
		const sinom = Math.sin(omega);
		scale0 = Math.sin((1 - t) * omega) / sinom;
		scale1 = Math.sin(t * omega) / sinom;
	} else {
		scale0 = 1 - t;
		scale1 = t;
	}
	out[0] = scale0 * ax + scale1 * bx;
	out[1] = scale0 * ay + scale1 * by;
	out[2] = scale0 * az + scale1 * bz;
	out[3] = scale0 * aw + scale1 * bw;
	return out;
}
/** Convert quaternion to 4x4 rotation matrix (mutable) */
function quatToMat4Mut(out, q) {
	const x = q[0], y = q[1], z = q[2], w = q[3];
	const x2 = x + x, y2 = y + y, z2 = z + z;
	const xx = x * x2, yx = y * x2, yy = y * y2;
	const zx = z * x2, zy = z * y2, zz = z * z2;
	const wx = w * x2, wy = w * y2, wz = w * z2;
	out.fill(0);
	out[0] = 1 - yy - zz;
	out[1] = yx + wz;
	out[2] = zx - wy;
	out[4] = yx - wz;
	out[5] = 1 - xx - zz;
	out[6] = zy + wx;
	out[8] = zx + wy;
	out[9] = zy - wx;
	out[10] = 1 - xx - yy;
	out[15] = 1;
	return out;
}

//#endregion
export { quat, quatClone, quatCopyMut, quatDot, quatEquals, quatFromAxisAngle, quatFromEuler, quatGetAxisAngle, quatIdentity, quatIdentityMut, quatInvert, quatLength, quatMultiply, quatMultiplyMut, quatNormalize, quatNormalizeMut, quatRotateVec3, quatRotateX, quatRotateY, quatRotateZ, quatSlerp, quatSlerpMut, quatToFloat32Array, quatToMat4, quatToMat4Mut };
//# sourceMappingURL=quat.js.map