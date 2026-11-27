import { Vec3 } from "../core/math/vec3.js";
import { Quat } from "../core/math/quat.js";

//#region src/model/types.d.ts
/** Model variant (arm width) */
type ModelVariant = "classic" | "slim";
/** Bone index constants */
declare enum BoneIndex {
  Root = 0,
  Head = 1,
  Body = 2,
  LeftArm = 3,
  RightArm = 4,
  LeftLeg = 5,
  RightLeg = 6,
  HeadOverlay = 7,
  BodyOverlay = 8,
  LeftArmOverlay = 9,
  RightArmOverlay = 10,
  LeftLegOverlay = 11,
  RightLegOverlay = 12,
  Cape = 13,
  LeftWing = 14,
  RightWing = 15
}
/** Bone definition */
interface Bone {
  index: BoneIndex;
  name: string;
  parentIndex: BoneIndex | null;
  position: Vec3;
  pivot: Vec3;
  rotation: Quat;
  positionOffset: Vec3;
  size: Vec3;
}
/** Player skeleton with all bones */
interface PlayerSkeleton {
  variant: ModelVariant;
  bones: Map<BoneIndex, Bone>;
}
/** Part name type */
type PartName = "head" | "body" | "leftArm" | "rightArm" | "leftLeg" | "rightLeg";
/** Layer visibility for a single part */
interface LayerVisibility {
  inner: boolean;
  outer: boolean;
}
/** Visibility settings for all skin parts */
interface PartsVisibility {
  head: LayerVisibility;
  body: LayerVisibility;
  leftArm: LayerVisibility;
  rightArm: LayerVisibility;
  leftLeg: LayerVisibility;
  rightLeg: LayerVisibility;
}
/** All part names */
declare const PART_NAMES: PartName[];
/** Create default visibility (all visible) */
declare function createDefaultVisibility(): PartsVisibility;
//#endregion
export { BoneIndex, LayerVisibility, ModelVariant, PART_NAMES, PartName, PartsVisibility, PlayerSkeleton, createDefaultVisibility };
//# sourceMappingURL=types.d.ts.map