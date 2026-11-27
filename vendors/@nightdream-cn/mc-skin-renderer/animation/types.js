//#region src/animation/types.ts
/** Animation playback state */
let AnimationPlayState = /* @__PURE__ */ function(AnimationPlayState) {
	AnimationPlayState[AnimationPlayState["Stopped"] = 0] = "Stopped";
	AnimationPlayState[AnimationPlayState["Playing"] = 1] = "Playing";
	AnimationPlayState[AnimationPlayState["Paused"] = 2] = "Paused";
	return AnimationPlayState;
}({});
/** Registered animations */
const animations = /* @__PURE__ */ new Map();
/** Register an animation */
function registerAnimation(animation) {
	animations.set(animation.name, animation);
}
/** Get animation by name */
function getAnimation(name) {
	return animations.get(name);
}
/** Get all registered animation names */
function getRegisteredAnimations() {
	return Array.from(animations.keys());
}

//#endregion
export { AnimationPlayState, getAnimation, getRegisteredAnimations, registerAnimation };
//# sourceMappingURL=types.js.map