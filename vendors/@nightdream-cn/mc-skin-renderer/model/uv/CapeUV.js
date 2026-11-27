import { CAPE_TEXTURE_HEIGHT, CAPE_TEXTURE_WIDTH } from "../constants.js";
import { createBoxUV } from "./common.js";

//#region src/model/uv/CapeUV.ts
/**
* Get UV mapping for cape
* Cape geometry: 10 wide, 16 tall, 1 deep
* UV starts at (0, 0) in the 64x32 texture
*/
function getCapeUV() {
	return createBoxUV(0, 0, 10, 16, 1, "cape");
}
/**
* Get UV mapping for elytra wing
* UV dimensions: 10 wide, 20 tall, 2 deep (texture layout)
* UV starts at (22, 0) in the 64x32 texture
* Both wings use the same UV (right wing is mirrored via geometry)
*/
function getElytraUV() {
	return createBoxUV(22, 0, 10, 20, 2, "elytra");
}

//#endregion
export { getCapeUV, getElytraUV };
//# sourceMappingURL=CapeUV.js.map