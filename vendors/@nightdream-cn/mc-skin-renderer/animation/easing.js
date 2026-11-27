//#region src/animation/easing.ts
/** Linear interpolation (no easing) */
const linear = (t) => t;
/** Ease in quadratic */
const easeInQuad = (t) => t * t;
/** Ease out quadratic */
const easeOutQuad = (t) => t * (2 - t);
/** Ease in-out quadratic */
const easeInOutQuad = (t) => t < .5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
/** Ease in cubic */
const easeInCubic = (t) => t * t * t;
/** Ease out cubic */
const easeOutCubic = (t) => {
	const t1 = t - 1;
	return t1 * t1 * t1 + 1;
};
/** Ease in-out cubic */
const easeInOutCubic = (t) => t < .5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
/** Ease in sine */
const easeInSine = (t) => 1 - Math.cos(t * Math.PI / 2);
/** Ease out sine */
const easeOutSine = (t) => Math.sin(t * Math.PI / 2);
/** Ease in-out sine */
const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;
/** Smooth sine wave (for looping animations) */
const sineWave = (t) => Math.sin(t * Math.PI * 2);
/** Half sine wave (0 to 1 to 0) */
const halfSine = (t) => Math.sin(t * Math.PI);
/** Bounce effect */
const bounce = (t) => {
	if (t < 1 / 2.75) return 7.5625 * t * t;
	else if (t < 2 / 2.75) {
		const t2 = t - 1.5 / 2.75;
		return 7.5625 * t2 * t2 + .75;
	} else if (t < 2.5 / 2.75) {
		const t2 = t - 2.25 / 2.75;
		return 7.5625 * t2 * t2 + .9375;
	} else {
		const t2 = t - 2.625 / 2.75;
		return 7.5625 * t2 * t2 + .984375;
	}
};
/** Elastic bounce */
const elastic = (t) => {
	if (t === 0 || t === 1) return t;
	const p = .3;
	const s = p / 4;
	return Math.pow(2, -10 * t) * Math.sin((t - s) * (2 * Math.PI) / p) + 1;
};

//#endregion
export { bounce, easeInCubic, easeInOutCubic, easeInOutQuad, easeInOutSine, easeInQuad, easeInSine, easeOutCubic, easeOutQuad, easeOutSine, elastic, halfSine, linear, sineWave };
//# sourceMappingURL=easing.js.map