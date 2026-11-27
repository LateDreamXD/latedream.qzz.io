import "./bone-utils.js";

//#region src/model/types.ts
/** Bone index constants */
let BoneIndex = /* @__PURE__ */ function(BoneIndex) {
	BoneIndex[BoneIndex["Root"] = 0] = "Root";
	BoneIndex[BoneIndex["Head"] = 1] = "Head";
	BoneIndex[BoneIndex["Body"] = 2] = "Body";
	BoneIndex[BoneIndex["LeftArm"] = 3] = "LeftArm";
	BoneIndex[BoneIndex["RightArm"] = 4] = "RightArm";
	BoneIndex[BoneIndex["LeftLeg"] = 5] = "LeftLeg";
	BoneIndex[BoneIndex["RightLeg"] = 6] = "RightLeg";
	BoneIndex[BoneIndex["HeadOverlay"] = 7] = "HeadOverlay";
	BoneIndex[BoneIndex["BodyOverlay"] = 8] = "BodyOverlay";
	BoneIndex[BoneIndex["LeftArmOverlay"] = 9] = "LeftArmOverlay";
	BoneIndex[BoneIndex["RightArmOverlay"] = 10] = "RightArmOverlay";
	BoneIndex[BoneIndex["LeftLegOverlay"] = 11] = "LeftLegOverlay";
	BoneIndex[BoneIndex["RightLegOverlay"] = 12] = "RightLegOverlay";
	BoneIndex[BoneIndex["Cape"] = 13] = "Cape";
	BoneIndex[BoneIndex["LeftWing"] = 14] = "LeftWing";
	BoneIndex[BoneIndex["RightWing"] = 15] = "RightWing";
	return BoneIndex;
}({});
/** All part names */
const PART_NAMES = [
	"head",
	"body",
	"leftArm",
	"rightArm",
	"leftLeg",
	"rightLeg"
];
/** Create default visibility (all visible) */
function createDefaultVisibility() {
	return {
		head: {
			inner: true,
			outer: true
		},
		body: {
			inner: true,
			outer: true
		},
		leftArm: {
			inner: true,
			outer: true
		},
		rightArm: {
			inner: true,
			outer: true
		},
		leftLeg: {
			inner: true,
			outer: true
		},
		rightLeg: {
			inner: true,
			outer: true
		}
	};
}
/** Vertex data stride (floats per vertex) */
const VERTEX_STRIDE = 10;

//#endregion
export { BoneIndex, PART_NAMES, VERTEX_STRIDE, createDefaultVisibility };
//# sourceMappingURL=types.js.map