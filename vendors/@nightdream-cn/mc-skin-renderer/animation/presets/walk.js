import { quatFromEuler } from "../../core/math/quat.js";
import { degToRad } from "../../core/math/utils.js";
import "../../core/math/index.js";
import { BoneIndex } from "../../model/types.js";
import { easeInOutSine } from "../easing.js";
import { registerAnimation } from "../types.js";
import { createArmSwingTracks, createClosedWingTracks, createHeadBobTrack, createLegSwingTracks } from "./utils.js";

//#region src/animation/presets/walk.ts
/**
* Walk animation preset
*/
/** Create walk animation */
function createWalkAnimation() {
	const armSwing = 24;
	const legSwing = 40;
	const [rightArm, leftArm] = createArmSwingTracks(armSwing);
	const [rightLeg, leftLeg] = createLegSwingTracks(legSwing);
	const [leftWing, rightWing] = createClosedWingTracks({
		x: 20,
		y: .5,
		z: 15
	}, {
		dx: 3,
		dy: 1,
		dz: 2
	});
	return {
		name: "walk",
		duration: 1.2,
		loop: true,
		tracks: [
			createHeadBobTrack(2, 2),
			rightArm,
			leftArm,
			rightLeg,
			leftLeg,
			{
				boneIndex: BoneIndex.Cape,
				keyframes: [
					{
						time: 0,
						rotation: quatFromEuler(degToRad(22), degToRad(2), 0)
					},
					{
						time: .25,
						rotation: quatFromEuler(degToRad(18), 0, 0),
						easing: easeInOutSine
					},
					{
						time: .5,
						rotation: quatFromEuler(degToRad(22), degToRad(-2), 0),
						easing: easeInOutSine
					},
					{
						time: .75,
						rotation: quatFromEuler(degToRad(18), 0, 0),
						easing: easeInOutSine
					},
					{
						time: 1,
						rotation: quatFromEuler(degToRad(22), degToRad(2), 0),
						easing: easeInOutSine
					}
				]
			},
			leftWing,
			rightWing
		]
	};
}
registerAnimation(createWalkAnimation());

//#endregion
export { createWalkAnimation };
//# sourceMappingURL=walk.js.map