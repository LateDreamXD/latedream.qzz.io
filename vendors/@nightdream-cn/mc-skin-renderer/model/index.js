import { BoneIndex, PART_NAMES, VERTEX_STRIDE, createDefaultVisibility } from "./types.js";
import { BONE_OVERLAY_SCALE, CAPE_TEXTURE_HEIGHT, CAPE_TEXTURE_WIDTH, SKIN_TEXTURE_HEIGHT, SKIN_TEXTURE_WIDTH, UV_EDGE_INSET } from "./constants.js";
import { createPlayerSkeleton, resetSkeleton, setBonePositionOffset, setBoneRotation } from "./PlayerModel.js";
import { createBoxUV } from "./uv/common.js";
import { convertOldSkinFormat, getClassicSkinUV, getSkinUV, getSlimSkinUV, isOldSkinFormat } from "./uv/SkinUV.js";
import { createBoxGeometry, createCapeBoxGeometry, mergeGeometries } from "./geometry/BoxGeometry.js";
import { getCapeUV, getElytraUV } from "./uv/CapeUV.js";
import "./geometry/index.js";
