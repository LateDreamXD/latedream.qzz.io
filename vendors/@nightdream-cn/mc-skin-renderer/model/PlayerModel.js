import { quatFromEuler, quatIdentity } from "../core/math/quat.js";
import { degToRad } from "../core/math/utils.js";
import "../core/math/index.js";
import { BoneIndex } from "./types.js";
import { BONE_OVERLAY_SCALE } from "./constants.js";

//#region src/model/PlayerModel.ts
/**
* Player model skeleton definition
* Based on Minecraft's player model structure
*/
/**
* Minecraft player dimensions (in pixels, 1 pixel = 1 unit)
* Head: 8x8x8
* Body: 8x12x4
* Arms: 4x12x4 (classic) or 3x12x4 (slim)
* Legs: 4x12x4
*/
/** Create a bone definition */
function createBone(index, name, parentIndex, position, pivot, size) {
	return {
		index,
		name,
		parentIndex,
		position,
		pivot,
		rotation: quatIdentity(),
		positionOffset: [
			0,
			0,
			0
		],
		size
	};
}
/** Create an overlay bone that follows a parent bone with inflated size */
function createOverlayBone(index, name, parentIndex, parentSize, scale = BONE_OVERLAY_SCALE) {
	return createBone(index, name, parentIndex, [
		0,
		0,
		0
	], [
		0,
		0,
		0
	], [
		parentSize[0] + scale * 2,
		parentSize[1] + scale * 2,
		parentSize[2] + scale * 2
	]);
}
/** Create the player skeleton */
function createPlayerSkeleton(variant = "classic") {
	const armWidth = variant === "slim" ? 3 : 4;
	const bones = /* @__PURE__ */ new Map();
	bones.set(BoneIndex.Root, createBone(BoneIndex.Root, "root", null, [
		0,
		0,
		0
	], [
		0,
		0,
		0
	], [
		0,
		0,
		0
	]));
	bones.set(BoneIndex.Body, createBone(BoneIndex.Body, "body", BoneIndex.Root, [
		0,
		24,
		0
	], [
		0,
		0,
		0
	], [
		8,
		12,
		4
	]));
	bones.set(BoneIndex.Head, createBone(BoneIndex.Head, "head", BoneIndex.Body, [
		0,
		0,
		0
	], [
		0,
		0,
		0
	], [
		8,
		8,
		8
	]));
	bones.set(BoneIndex.RightArm, createBone(BoneIndex.RightArm, "rightArm", BoneIndex.Body, [
		-(4 + armWidth / 2),
		0,
		0
	], [
		0,
		0,
		0
	], [
		armWidth,
		12,
		4
	]));
	bones.set(BoneIndex.LeftArm, createBone(BoneIndex.LeftArm, "leftArm", BoneIndex.Body, [
		4 + armWidth / 2,
		0,
		0
	], [
		0,
		0,
		0
	], [
		armWidth,
		12,
		4
	]));
	bones.set(BoneIndex.RightLeg, createBone(BoneIndex.RightLeg, "rightLeg", BoneIndex.Body, [
		-2,
		-12,
		0
	], [
		0,
		0,
		0
	], [
		4,
		12,
		4
	]));
	bones.set(BoneIndex.LeftLeg, createBone(BoneIndex.LeftLeg, "leftLeg", BoneIndex.Body, [
		2,
		-12,
		0
	], [
		0,
		0,
		0
	], [
		4,
		12,
		4
	]));
	bones.set(BoneIndex.HeadOverlay, createOverlayBone(BoneIndex.HeadOverlay, "headOverlay", BoneIndex.Head, [
		8,
		8,
		8
	]));
	bones.set(BoneIndex.BodyOverlay, createOverlayBone(BoneIndex.BodyOverlay, "bodyOverlay", BoneIndex.Body, [
		8,
		12,
		4
	]));
	bones.set(BoneIndex.RightArmOverlay, createOverlayBone(BoneIndex.RightArmOverlay, "rightArmOverlay", BoneIndex.RightArm, [
		armWidth,
		12,
		4
	]));
	bones.set(BoneIndex.LeftArmOverlay, createOverlayBone(BoneIndex.LeftArmOverlay, "leftArmOverlay", BoneIndex.LeftArm, [
		armWidth,
		12,
		4
	]));
	bones.set(BoneIndex.RightLegOverlay, createOverlayBone(BoneIndex.RightLegOverlay, "rightLegOverlay", BoneIndex.RightLeg, [
		4,
		12,
		4
	]));
	bones.set(BoneIndex.LeftLegOverlay, createOverlayBone(BoneIndex.LeftLegOverlay, "leftLegOverlay", BoneIndex.LeftLeg, [
		4,
		12,
		4
	]));
	bones.set(BoneIndex.Cape, createBone(BoneIndex.Cape, "cape", BoneIndex.Body, [
		0,
		0,
		-2
	], [
		0,
		0,
		0
	], [
		10,
		16,
		1
	]));
	bones.set(BoneIndex.LeftWing, createBone(BoneIndex.LeftWing, "leftWing", BoneIndex.Body, [
		5,
		-1,
		-2
	], [
		0,
		0,
		0
	], [
		10,
		20,
		2
	]));
	bones.set(BoneIndex.RightWing, createBone(BoneIndex.RightWing, "rightWing", BoneIndex.Body, [
		-5,
		-1,
		-2
	], [
		0,
		0,
		0
	], [
		10,
		20,
		2
	]));
	const leftWing = bones.get(BoneIndex.LeftWing);
	const rightWing = bones.get(BoneIndex.RightWing);
	leftWing.rotation = quatFromEuler(degToRad(15), degToRad(.5), degToRad(15));
	rightWing.rotation = quatFromEuler(degToRad(15), degToRad(-.5), degToRad(-15));
	return {
		variant,
		bones
	};
}
/** Set bone rotation */
function setBoneRotation(skeleton, boneIndex, rotation) {
	const bone = skeleton.bones.get(boneIndex);
	if (bone) bone.rotation = rotation;
}
/** Set bone position offset (for animation) */
function setBonePositionOffset(skeleton, boneIndex, offset) {
	const bone = skeleton.bones.get(boneIndex);
	if (bone) bone.positionOffset = offset;
}
/** Reset all bone rotations and position offsets */
function resetSkeleton(skeleton) {
	for (const bone of skeleton.bones.values()) {
		bone.rotation = quatIdentity();
		bone.positionOffset = [
			0,
			0,
			0
		];
	}
	const leftWing = skeleton.bones.get(BoneIndex.LeftWing);
	const rightWing = skeleton.bones.get(BoneIndex.RightWing);
	if (leftWing) leftWing.rotation = quatFromEuler(degToRad(15), degToRad(.5), degToRad(15));
	if (rightWing) rightWing.rotation = quatFromEuler(degToRad(15), degToRad(-.5), degToRad(-15));
}

//#endregion
export { createPlayerSkeleton, resetSkeleton, setBonePositionOffset, setBoneRotation };
//# sourceMappingURL=PlayerModel.js.map