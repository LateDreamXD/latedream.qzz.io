import { EasingFunction } from "./types.js";

//#region src/animation/easing.d.ts
/** Linear interpolation (no easing) */
declare const linear: EasingFunction;
/** Ease in quadratic */
declare const easeInQuad: EasingFunction;
/** Ease out quadratic */
declare const easeOutQuad: EasingFunction;
/** Ease in-out quadratic */
declare const easeInOutQuad: EasingFunction;
/** Ease in cubic */
declare const easeInCubic: EasingFunction;
/** Ease out cubic */
declare const easeOutCubic: EasingFunction;
/** Ease in-out cubic */
declare const easeInOutCubic: EasingFunction;
/** Ease in sine */
declare const easeInSine: EasingFunction;
/** Ease out sine */
declare const easeOutSine: EasingFunction;
/** Ease in-out sine */
declare const easeInOutSine: EasingFunction;
/** Smooth sine wave (for looping animations) */
declare const sineWave: EasingFunction;
/** Half sine wave (0 to 1 to 0) */
declare const halfSine: EasingFunction;
/** Bounce effect */
declare const bounce: EasingFunction;
/** Elastic bounce */
declare const elastic: EasingFunction;
//#endregion
export { bounce, easeInCubic, easeInOutCubic, easeInOutQuad, easeInOutSine, easeInQuad, easeInSine, easeOutCubic, easeOutQuad, easeOutSine, elastic, halfSine, linear, sineWave };
//# sourceMappingURL=easing.d.ts.map