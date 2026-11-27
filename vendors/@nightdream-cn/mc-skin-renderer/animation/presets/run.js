import { quatFromEuler } from "../../core/math/quat.js";
import { degToRad } from "../../core/math/utils.js";
import "../../core/math/index.js";
import { BoneIndex } from "../../model/types.js";
import { easeInOutSine } from "../easing.js";
import { registerAnimation } from "../types.js";
import { createArmSwingTracks, createClosedWingTracks, createHeadBobTrack, createLegSwingTracks } from "./utils.js";

//#region src/animation/presets/run.ts
/**
* Run animation preset
*/
/** Create run animation */
function createRunAnimation() {
	const armSwing = 70;
	const legSwing = 60;
	const bobHeight = 1;
	const [rightArm, leftArm] = createArmSwingTracks(armSwing);
	const [rightLeg, leftLeg] = createLegSwingTracks(legSwing);
	const [leftWing, rightWing] = createClosedWingTracks({
		x: 25,
		y: .5,
		z: 15
	}, {
		dx: 5,
		dy: 3,
		dz: 3
	});
	return {
		name: "run",
		duration: .5,
		loop: true,
		tracks: [
			{
				boneIndex: BoneIndex.Root,
				keyframes: [
					{
						time: 0,
						position: [
							0,
							0,
							0
						]
					},
					{
						time: .25,
						position: [
							0,
							bobHeight,
							0
						],
						easing: easeInOutSine
					},
					{
						time: .5,
						position: [
							0,
							0,
							0
						],
						easing: easeInOutSine
					},
					{
						time: .75,
						position: [
							0,
							bobHeight,
							0
						],
						easing: easeInOutSine
					},
					{
						time: 1,
						position: [
							0,
							0,
							0
						],
						easing: easeInOutSine
					}
				]
			},
			createHeadBobTrack(3, 2),
			rightArm,
			leftArm,
			rightLeg,
			leftLeg,
			{
				boneIndex: BoneIndex.Cape,
				keyframes: [
					{
						time: 0,
						rotation: quatFromEuler(degToRad(55), degToRad(2), 0)
					},
					{
						time: .25,
						rotation: quatFromEuler(degToRad(50), 0, 0),
						easing: easeInOutSine
					},
					{
						time: .5,
						rotation: quatFromEuler(degToRad(55), degToRad(-2), 0),
						easing: easeInOutSine
					},
					{
						time: .75,
						rotation: quatFromEuler(degToRad(50), 0, 0),
						easing: easeInOutSine
					},
					{
						time: 1,
						rotation: quatFromEuler(degToRad(55), degToRad(2), 0),
						easing: easeInOutSine
					}
				]
			},
			leftWing,
			rightWing
		]
	};
}
registerAnimation(createRunAnimation());

//#endregion
export { createRunAnimation };
//# sourceMappingURL=run.js.map