import { quatFromEuler } from "../../core/math/quat.js";
import { degToRad } from "../../core/math/utils.js";
import "../../core/math/index.js";
import { BoneIndex } from "../../model/types.js";
import { easeInOutSine } from "../easing.js";
import { registerAnimation } from "../types.js";
import { createClosedWingTracks, rot } from "./utils.js";

//#region src/animation/presets/idle.ts
/**
* Idle animation preset
* Subtle breathing motion
*/
/** Create idle animation */
function createIdleAnimation() {
	const [leftWing, rightWing] = createClosedWingTracks({
		x: 15,
		y: .5,
		z: 15
	}, {
		dx: 2,
		dy: 0,
		dz: 1
	});
	return {
		name: "idle",
		duration: 3,
		loop: true,
		tracks: [
			{
				boneIndex: BoneIndex.Head,
				keyframes: [
					{
						time: 0,
						rotation: rot(0)
					},
					{
						time: .5,
						rotation: rot(2),
						easing: easeInOutSine
					},
					{
						time: 1,
						rotation: rot(0)
					}
				]
			},
			{
				boneIndex: BoneIndex.RightArm,
				keyframes: [
					{
						time: 0,
						rotation: rot(2)
					},
					{
						time: .5,
						rotation: rot(-2),
						easing: easeInOutSine
					},
					{
						time: 1,
						rotation: rot(2),
						easing: easeInOutSine
					}
				]
			},
			{
				boneIndex: BoneIndex.LeftArm,
				keyframes: [
					{
						time: 0,
						rotation: rot(-2)
					},
					{
						time: .5,
						rotation: rot(2),
						easing: easeInOutSine
					},
					{
						time: 1,
						rotation: rot(-2),
						easing: easeInOutSine
					}
				]
			},
			{
				boneIndex: BoneIndex.Cape,
				keyframes: [
					{
						time: 0,
						rotation: rot(10)
					},
					{
						time: .5,
						rotation: quatFromEuler(degToRad(12), degToRad(2), 0),
						easing: easeInOutSine
					},
					{
						time: 1,
						rotation: rot(10),
						easing: easeInOutSine
					}
				]
			},
			leftWing,
			rightWing
		]
	};
}
registerAnimation(createIdleAnimation());

//#endregion
export { createIdleAnimation };
//# sourceMappingURL=idle.js.map