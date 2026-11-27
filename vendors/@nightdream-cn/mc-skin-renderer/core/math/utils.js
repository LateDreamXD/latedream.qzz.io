//#region src/core/math/utils.ts
/**
* Math utility functions
*/
/** Convert degrees to radians */
function degToRad(degrees) {
	return degrees * (Math.PI / 180);
}
/** Convert radians to degrees */
function radToDeg(radians) {
	return radians * (180 / Math.PI);
}
/** Clamp a value between min and max */
function clamp(value, min, max) {
	return Math.max(min, Math.min(max, value));
}
/** Linear interpolation */
function lerp(a, b, t) {
	return a + (b - a) * t;
}
/** Smooth step interpolation */
function smoothstep(edge0, edge1, x) {
	const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
	return t * t * (3 - 2 * t);
}
/** Check if a number is approximately zero */
function isZero(value, epsilon = 1e-6) {
	return Math.abs(value) < epsilon;
}
/** Check if two numbers are approximately equal */
function approxEquals(a, b, epsilon = 1e-6) {
	return isZero(a - b, epsilon);
}
/** Map a value from one range to another */
function mapRange(value, inMin, inMax, outMin, outMax) {
	return (value - inMin) * (outMax - outMin) / (inMax - inMin) + outMin;
}
/** Wrap a value to stay within a range (like modulo but handles negatives) */
function wrap(value, min, max) {
	const range = max - min;
	return ((value - min) % range + range) % range + min;
}
/** Check if a value is a power of two */
function isPowerOfTwo(value) {
	return value > 0 && (value & value - 1) === 0;
}
/** Get the next power of two >= value */
function nextPowerOfTwo(value) {
	return value <= 1 ? 1 : 1 << 32 - Math.clz32(value - 1);
}
/** Sign of a number (-1, 0, or 1) */
function sign(value) {
	return value > 0 ? 1 : value < 0 ? -1 : 0;
}
/** Fractional part of a number */
function fract(value) {
	return value - Math.floor(value);
}
/** Generate a pseudo-random number using a seed */
function seededRandom(seed) {
	let s = seed;
	return () => {
		s = (s * 9301 + 49297) % 233280;
		return s / 233280;
	};
}
/** PI constant */
const PI = Math.PI;
/** Two PI (full circle) */
const TWO_PI = Math.PI * 2;
/** Half PI (quarter circle) */
const HALF_PI = Math.PI / 2;
/** Small number for floating point comparisons */
const EPSILON = 1e-6;

//#endregion
export { EPSILON, HALF_PI, PI, TWO_PI, approxEquals, clamp, degToRad, fract, isPowerOfTwo, isZero, lerp, mapRange, nextPowerOfTwo, radToDeg, seededRandom, sign, smoothstep, wrap };
//# sourceMappingURL=utils.js.map