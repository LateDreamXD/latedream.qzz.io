import { quatFromEuler } from "../../core/math/quat.js";
import { degToRad } from "../../core/math/utils.js";
import "../../core/math/index.js";
import { BoneIndex } from "../../model/types.js";
import { easeInOutSine } from "../easing.js";

//#region src/animation/presets/utils.ts
/**
* Animation preset utilities
*
* Helper functions for creating common animation patterns.
*/
/**
* Create a simple oscillating swing track (for arms/legs)
* Creates keyframes: start -> opposite -> start
*/
function createSwingTrack(boneIndex, params, invertPhase = false, easing = easeInOutSine) {
	const amp = params.amplitude;
	const z = params.zRotation ?? 0;
	const start = invertPhase ? -amp : amp;
	return {
		boneIndex,
		keyframes: [
			{
				time: 0,
				rotation: quatFromEuler(degToRad(start), 0, degToRad(z))
			},
			{
				time: .5,
				rotation: quatFromEuler(degToRad(-start), 0, degToRad(z)),
				easing
			},
			{
				time: 1,
				rotation: quatFromEuler(degToRad(start), 0, degToRad(z)),
				easing
			}
		]
	};
}
/**
* Create arm swing tracks for walking/running
* Arms swing opposite to legs
*/
function createArmSwingTracks(amplitude) {
	return [createSwingTrack(BoneIndex.RightArm, { amplitude }, false), createSwingTrack(BoneIndex.LeftArm, { amplitude }, true)];
}
/**
* Create leg swing tracks for walking/running
* Legs swing opposite to each other
*/
function createLegSwingTracks(amplitude) {
	return [createSwingTrack(BoneIndex.RightLeg, { amplitude }, true), createSwingTrack(BoneIndex.LeftLeg, { amplitude }, false)];
}
/**
* Create elytra wing tracks (closed position with optional sway)
*
* @param baseConfig - Base wing configuration
* @param swayConfig - Optional sway configuration (deltaX, deltaY, deltaZ)
*/
function createClosedWingTracks(baseConfig, swayConfig, easing = easeInOutSine) {
	const { x, y, z } = baseConfig;
	if (swayConfig) {
		const { dx, dy, dz } = swayConfig;
		return [{
			boneIndex: BoneIndex.LeftWing,
			keyframes: [
				{
					time: 0,
					rotation: quatFromEuler(degToRad(x), degToRad(y), degToRad(z))
				},
				{
					time: .5,
					rotation: quatFromEuler(degToRad(x + dx), degToRad(y + dy), degToRad(z + dz)),
					easing
				},
				{
					time: 1,
					rotation: quatFromEuler(degToRad(x), degToRad(y), degToRad(z)),
					easing
				}
			]
		}, {
			boneIndex: BoneIndex.RightWing,
			keyframes: [
				{
					time: 0,
					rotation: quatFromEuler(degToRad(x), degToRad(-y), degToRad(-z))
				},
				{
					time: .5,
					rotation: quatFromEuler(degToRad(x + dx), degToRad(-y - dy), degToRad(-z - dz)),
					easing
				},
				{
					time: 1,
					rotation: quatFromEuler(degToRad(x), degToRad(-y), degToRad(-z)),
					easing
				}
			]
		}];
	}
	const leftRot = quatFromEuler(degToRad(x), degToRad(y), degToRad(z));
	const rightRot = quatFromEuler(degToRad(x), degToRad(-y), degToRad(-z));
	return [{
		boneIndex: BoneIndex.LeftWing,
		keyframes: [{
			time: 0,
			rotation: leftRot
		}, {
			time: 1,
			rotation: leftRot
		}]
	}, {
		boneIndex: BoneIndex.RightWing,
		keyframes: [{
			time: 0,
			rotation: rightRot
		}, {
			time: 1,
			rotation: rightRot
		}]
	}];
}
/**
* Create spread wing tracks for flying
*/
function createSpreadWingTracks(tilt, spread) {
	return createClosedWingTracks({
		x: tilt,
		y: 0,
		z: spread
	});
}
/**
* Create a head bob track with given amplitude
*/
function createHeadBobTrack(amplitude, bobsPerCycle = 2, easing = easeInOutSine) {
	const keyframes = [{
		time: 0,
		rotation: quatFromEuler(degToRad(-amplitude), 0, 0)
	}];
	const step = 1 / (bobsPerCycle * 2);
	for (let i = 1; i <= bobsPerCycle * 2; i++) {
		const isUp = i % 2 === 1;
		keyframes.push({
			time: i * step,
			rotation: quatFromEuler(degToRad(isUp ? amplitude : -amplitude), 0, 0),
			easing
		});
	}
	return {
		boneIndex: BoneIndex.Head,
		keyframes
	};
}
/**
* Create a rotation keyframe helper
*/
function rot(x, y = 0, z = 0) {
	return quatFromEuler(degToRad(x), degToRad(y), degToRad(z));
}

//#endregion
export { createArmSwingTracks, createClosedWingTracks, createHeadBobTrack, createLegSwingTracks, createSpreadWingTracks, createSwingTrack, rot };
//# sourceMappingURL=utils.js.map