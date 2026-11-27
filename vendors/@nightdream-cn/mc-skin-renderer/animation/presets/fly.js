import { quatFromEuler } from "../../core/math/quat.js";
import { degToRad } from "../../core/math/utils.js";
import "../../core/math/index.js";
import { BoneIndex } from "../../model/types.js";
import { easeInOutSine } from "../easing.js";
import { registerAnimation } from "../types.js";
import { createSpreadWingTracks, rot } from "./utils.js";

//#region src/animation/presets/fly.ts
/**
* Fly animation preset (elytra flying pose)
*/
/** Create fly animation */
function createFlyAnimation() {
	const bodyPitch = 80;
	const armAngle = 10;
	const legAngle = 5;
	const [leftWing, rightWing] = createSpreadWingTracks(20, 80);
	return {
		name: "fly",
		duration: 1.5,
		loop: true,
		tracks: [
			{
				boneIndex: BoneIndex.Root,
				keyframes: [{
					time: 0,
					position: [
						0,
						-10,
						6
					]
				}]
			},
			{
				boneIndex: BoneIndex.Body,
				keyframes: [
					{
						time: 0,
						rotation: rot(bodyPitch)
					},
					{
						time: .5,
						rotation: rot(bodyPitch + 3),
						easing: easeInOutSine
					},
					{
						time: 1,
						rotation: rot(bodyPitch),
						easing: easeInOutSine
					}
				]
			},
			{
				boneIndex: BoneIndex.Head,
				keyframes: [
					{
						time: 0,
						rotation: rot(-bodyPitch + 10)
					},
					{
						time: .5,
						rotation: rot(-bodyPitch + 5),
						easing: easeInOutSine
					},
					{
						time: 1,
						rotation: rot(-bodyPitch + 10),
						easing: easeInOutSine
					}
				]
			},
			{
				boneIndex: BoneIndex.RightArm,
				keyframes: [
					{
						time: 0,
						rotation: rot(armAngle, 0, -15)
					},
					{
						time: .5,
						rotation: rot(armAngle + 5, 0, -20),
						easing: easeInOutSine
					},
					{
						time: 1,
						rotation: rot(armAngle, 0, -15),
						easing: easeInOutSine
					}
				]
			},
			{
				boneIndex: BoneIndex.LeftArm,
				keyframes: [
					{
						time: 0,
						rotation: rot(armAngle, 0, 15)
					},
					{
						time: .5,
						rotation: rot(armAngle + 5, 0, 20),
						easing: easeInOutSine
					},
					{
						time: 1,
						rotation: rot(armAngle, 0, 15),
						easing: easeInOutSine
					}
				]
			},
			{
				boneIndex: BoneIndex.RightLeg,
				keyframes: [
					{
						time: 0,
						rotation: rot(legAngle, 0, -3)
					},
					{
						time: .5,
						rotation: rot(legAngle + 5, 0, -5),
						easing: easeInOutSine
					},
					{
						time: 1,
						rotation: rot(legAngle, 0, -3),
						easing: easeInOutSine
					}
				]
			},
			{
				boneIndex: BoneIndex.LeftLeg,
				keyframes: [
					{
						time: 0,
						rotation: rot(legAngle, 0, 3)
					},
					{
						time: .5,
						rotation: rot(legAngle + 5, 0, 5),
						easing: easeInOutSine
					},
					{
						time: 1,
						rotation: rot(legAngle, 0, 3),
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
						time: .25,
						rotation: quatFromEuler(degToRad(15), degToRad(2), 0),
						easing: easeInOutSine
					},
					{
						time: .5,
						rotation: rot(5),
						easing: easeInOutSine
					},
					{
						time: .75,
						rotation: quatFromEuler(degToRad(15), degToRad(-2), 0),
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
registerAnimation(createFlyAnimation());

//#endregion
export { createFlyAnimation };
//# sourceMappingURL=fly.js.map