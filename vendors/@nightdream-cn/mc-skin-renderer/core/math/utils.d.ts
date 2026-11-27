//#region src/core/math/utils.d.ts
/**
 * Math utility functions
 */
/** Convert degrees to radians */
declare function degToRad(degrees: number): number;
/** Convert radians to degrees */
declare function radToDeg(radians: number): number;
/** Clamp a value between min and max */
declare function clamp(value: number, min: number, max: number): number;
/** Linear interpolation */
declare function lerp(a: number, b: number, t: number): number;
/** Smooth step interpolation */
declare function smoothstep(edge0: number, edge1: number, x: number): number;
/** Check if a number is approximately zero */
declare function isZero(value: number, epsilon?: number): boolean;
/** Check if two numbers are approximately equal */
declare function approxEquals(a: number, b: number, epsilon?: number): boolean;
/** Map a value from one range to another */
declare function mapRange(value: number, inMin: number, inMax: number, outMin: number, outMax: number): number;
/** Wrap a value to stay within a range (like modulo but handles negatives) */
declare function wrap(value: number, min: number, max: number): number;
/** Check if a value is a power of two */
declare function isPowerOfTwo(value: number): boolean;
/** Get the next power of two >= value */
declare function nextPowerOfTwo(value: number): number;
/** Sign of a number (-1, 0, or 1) */
declare function sign(value: number): number;
/** Fractional part of a number */
declare function fract(value: number): number;
/** Generate a pseudo-random number using a seed */
declare function seededRandom(seed: number): () => number;
/** PI constant */
declare const PI: number;
/** Two PI (full circle) */
declare const TWO_PI: number;
/** Half PI (quarter circle) */
declare const HALF_PI: number;
/** Small number for floating point comparisons */
declare const EPSILON = 0.000001;
//#endregion
export { EPSILON, HALF_PI, PI, TWO_PI, approxEquals, clamp, degToRad, fract, isPowerOfTwo, isZero, lerp, mapRange, nextPowerOfTwo, radToDeg, seededRandom, sign, smoothstep, wrap };
//# sourceMappingURL=utils.d.ts.map