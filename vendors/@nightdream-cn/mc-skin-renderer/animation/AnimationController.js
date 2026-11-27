import { vec3Lerp, vec3Zero } from "../core/math/vec3.js";
import { quatIdentity, quatSlerp } from "../core/math/quat.js";
import "../core/math/index.js";
import { resetSkeleton, setBonePositionOffset, setBoneRotation } from "../model/PlayerModel.js";
import { linear } from "./easing.js";
import { AnimationPlayState, getAnimation } from "./types.js";
import "./presets/index.js";

//#region src/animation/AnimationController.ts
/**
* Animation controller implementation
*/
const controllerStates = /* @__PURE__ */ new WeakMap();
/**
* Binary search for keyframe index
* Returns the index of the last keyframe with time <= target time
*/
function binarySearchKeyframe(keyframes, time) {
	let low = 0;
	let high = keyframes.length - 1;
	if (time <= keyframes[0].time) return 0;
	if (time >= keyframes[high].time) return high;
	while (low < high) {
		const mid = low + high + 1 >> 1;
		if (keyframes[mid].time <= time) low = mid;
		else high = mid - 1;
	}
	return low;
}
/**
* Interpolate between keyframes using binary search
*/
function interpolateKeyframes(keyframes, normalizedTime, amplitude) {
	if (keyframes.length === 0) return {};
	if (keyframes.length === 1) {
		const kf = keyframes[0];
		const result = {};
		if (kf.rotation) result.rotation = amplitude !== 1 ? quatSlerp(quatIdentity(), kf.rotation, amplitude) : kf.rotation;
		if (kf.position) result.position = amplitude !== 1 ? vec3Lerp(vec3Zero(), kf.position, amplitude) : kf.position;
		return result;
	}
	const prevIndex = binarySearchKeyframe(keyframes, normalizedTime);
	const prevKeyframe = keyframes[prevIndex];
	if (prevIndex >= keyframes.length - 1) {
		const result = {};
		if (prevKeyframe.rotation) result.rotation = amplitude !== 1 ? quatSlerp(quatIdentity(), prevKeyframe.rotation, amplitude) : prevKeyframe.rotation;
		if (prevKeyframe.position) result.position = amplitude !== 1 ? vec3Lerp(vec3Zero(), prevKeyframe.position, amplitude) : prevKeyframe.position;
		return result;
	}
	const nextKeyframe = keyframes[prevIndex + 1];
	const segmentDuration = nextKeyframe.time - prevKeyframe.time;
	const localT = segmentDuration > 0 ? (normalizedTime - prevKeyframe.time) / segmentDuration : 0;
	const easedT = (nextKeyframe.easing ?? linear)(localT);
	const result = {};
	if (prevKeyframe.rotation && nextKeyframe.rotation) {
		let rotation = quatSlerp(prevKeyframe.rotation, nextKeyframe.rotation, easedT);
		if (amplitude !== 1) rotation = quatSlerp(quatIdentity(), rotation, amplitude);
		result.rotation = rotation;
	}
	if (prevKeyframe.position && nextKeyframe.position) {
		let position = vec3Lerp(prevKeyframe.position, nextKeyframe.position, easedT);
		if (amplitude !== 1) position = vec3Lerp(vec3Zero(), position, amplitude);
		result.position = position;
	}
	return result;
}
/**
* Create animation controller
*/
function createAnimationController(skeleton) {
	const state = {
		skeleton,
		current: null
	};
	const controller = {
		get isPlaying() {
			return state.current?.playState === AnimationPlayState.Playing;
		},
		get isPaused() {
			return state.current?.playState === AnimationPlayState.Paused;
		},
		get isFinished() {
			return state.current?.playState === AnimationPlayState.Stopped;
		},
		get currentAnimation() {
			return state.current?.animation.name ?? null;
		},
		get progress() {
			if (!state.current) return 0;
			return state.current.time % state.current.animation.duration / state.current.animation.duration;
		},
		skeleton,
		play(name, config) {
			const animation = getAnimation(name);
			if (!animation) {
				console.warn(`Animation "${name}" not found`);
				return;
			}
			resetSkeleton(skeleton);
			state.current = {
				animation,
				config: {
					speed: config?.speed ?? 1,
					amplitude: config?.amplitude ?? 1
				},
				time: 0,
				playState: AnimationPlayState.Playing
			};
		},
		pause() {
			if (state.current && state.current.playState === AnimationPlayState.Playing) state.current.playState = AnimationPlayState.Paused;
		},
		resume() {
			if (state.current && state.current.playState === AnimationPlayState.Paused) state.current.playState = AnimationPlayState.Playing;
		},
		stop() {
			state.current = null;
			resetSkeleton(skeleton);
		},
		setSpeed(speed) {
			if (state.current) state.current.config.speed = speed;
		},
		setAmplitude(amplitude) {
			if (state.current) state.current.config.amplitude = amplitude;
		}
	};
	controllerStates.set(controller, state);
	return controller;
}
/**
* Update animation controller
*/
function updateAnimationController(controller, deltaTime) {
	const state = controllerStates.get(controller);
	if (!state || !state.current) return;
	if (state.current.playState !== AnimationPlayState.Playing) return;
	const { animation, config } = state.current;
	state.current.time += deltaTime * (config.speed ?? 1);
	if (animation.loop) state.current.time %= animation.duration;
	else if (state.current.time >= animation.duration) {
		state.current.time = animation.duration;
		state.current.playState = AnimationPlayState.Stopped;
	}
	const normalizedTime = state.current.time / animation.duration;
	const amplitude = config.amplitude ?? 1;
	for (const track of animation.tracks) {
		const result = interpolateKeyframes(track.keyframes, normalizedTime, amplitude);
		if (result.rotation) setBoneRotation(controller.skeleton, track.boneIndex, result.rotation);
		if (result.position) setBonePositionOffset(controller.skeleton, track.boneIndex, result.position);
	}
}

//#endregion
export { createAnimationController, updateAnimationController };
//# sourceMappingURL=AnimationController.js.map