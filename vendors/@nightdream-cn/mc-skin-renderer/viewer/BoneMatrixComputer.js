import { mat4IdentityMut, mat4MultiplyMut, mat4TranslateMut } from "../core/math/mat4.js";
import { quatToMat4Mut } from "../core/math/quat.js";
import "../core/math/index.js";
import { BoneIndex } from "../model/types.js";

//#region src/viewer/BoneMatrixComputer.ts
/**
* Bone Matrix Computer
*
* Computes world matrices for all bones in the skeleton hierarchy.
* Separated from SkinViewer for better modularity and testability.
*/
/** Bone processing order (parent-first) */
const BONE_ORDER = [
	BoneIndex.Root,
	BoneIndex.Body,
	BoneIndex.Head,
	BoneIndex.RightArm,
	BoneIndex.LeftArm,
	BoneIndex.RightLeg,
	BoneIndex.LeftLeg,
	BoneIndex.HeadOverlay,
	BoneIndex.BodyOverlay,
	BoneIndex.RightArmOverlay,
	BoneIndex.LeftArmOverlay,
	BoneIndex.RightLegOverlay,
	BoneIndex.LeftLegOverlay,
	BoneIndex.Cape,
	BoneIndex.LeftWing,
	BoneIndex.RightWing
];
/** Number of bones in the skeleton */
const BONE_COUNT = 24;
/** Size of bone matrix data in floats */
const BONE_MATRICES_SIZE = BONE_COUNT * 16;
const _localMatrix = new Float32Array(16);
const _rotMatrix = new Float32Array(16);
const _tempMatrix = new Float32Array(16);
const _identityMatrix = new Float32Array(16);
mat4IdentityMut(_identityMatrix);
const _worldMatrices = BONE_ORDER.map(() => new Float32Array(16));
const _worldMatrixIndex = /* @__PURE__ */ new Map();
for (let i = 0; i < BONE_ORDER.length; i++) _worldMatrixIndex.set(BONE_ORDER[i], i);
const _translateVec = [
	0,
	0,
	0
];
/**
* Compute bone matrices for the skeleton, writing directly into the output buffer.
*
* This computes the world-space transformation matrix for each bone,
* taking into account the bone hierarchy (parent transforms propagate to children).
*
* @param skeleton - The player skeleton with bone transforms
* @param out - Pre-allocated Float32Array to write results into (24 bones * 16 floats)
*/
function computeBoneMatrices(skeleton, out) {
	out.fill(0);
	for (let i = 0; i < BONE_COUNT; i++) {
		const offset = i * 16;
		out[offset] = out[offset + 5] = out[offset + 10] = out[offset + 15] = 1;
	}
	for (let bi = 0; bi < BONE_ORDER.length; bi++) {
		const boneIndex = BONE_ORDER[bi];
		const bone = skeleton.bones.get(boneIndex);
		if (!bone) continue;
		let parentMatrix = _identityMatrix;
		if (bone.parentIndex !== null) {
			const parentIdx = _worldMatrixIndex.get(bone.parentIndex);
			if (parentIdx !== void 0) parentMatrix = _worldMatrices[parentIdx];
		}
		const pos = bone.position;
		const offset = bone.positionOffset;
		const pivot = bone.pivot;
		mat4IdentityMut(_localMatrix);
		_translateVec[0] = pos[0] + offset[0];
		_translateVec[1] = pos[1] + offset[1];
		_translateVec[2] = pos[2] + offset[2];
		mat4TranslateMut(_localMatrix, _localMatrix, _translateVec);
		mat4TranslateMut(_localMatrix, _localMatrix, pivot);
		quatToMat4Mut(_rotMatrix, bone.rotation);
		mat4MultiplyMut(_tempMatrix, _localMatrix, _rotMatrix);
		_translateVec[0] = -pivot[0];
		_translateVec[1] = -pivot[1];
		_translateVec[2] = -pivot[2];
		mat4TranslateMut(_localMatrix, _tempMatrix, _translateVec);
		const worldMatrix = _worldMatrices[bi];
		mat4MultiplyMut(worldMatrix, parentMatrix, _localMatrix);
		out.set(worldMatrix, boneIndex * 16);
	}
}

//#endregion
export { BONE_COUNT, BONE_MATRICES_SIZE, computeBoneMatrices };
//# sourceMappingURL=BoneMatrixComputer.js.map