//#region src/model/constants.ts
/**
* Model constants
*
* Centralized constants for texture dimensions, UV processing, and geometry generation.
*/
/** Skin texture dimensions (64x64 format) */
const SKIN_TEXTURE_WIDTH = 64;
const SKIN_TEXTURE_HEIGHT = 64;
/** Cape texture dimensions (64x32 format) */
const CAPE_TEXTURE_WIDTH = 64;
const CAPE_TEXTURE_HEIGHT = 32;
/** UV inset to prevent texture edge bleeding */
const UV_EDGE_INSET = .001;
/** Bone overlay scale factor */
const BONE_OVERLAY_SCALE = .5;

//#endregion
export { BONE_OVERLAY_SCALE, CAPE_TEXTURE_HEIGHT, CAPE_TEXTURE_WIDTH, SKIN_TEXTURE_HEIGHT, SKIN_TEXTURE_WIDTH, UV_EDGE_INSET };
//# sourceMappingURL=constants.js.map