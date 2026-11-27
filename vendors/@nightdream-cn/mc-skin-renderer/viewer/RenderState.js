import { mat4Identity, mat4MultiplyMut } from "../core/math/mat4.js";
import "../core/math/index.js";

//#region src/viewer/RenderState.ts
/**
* Render State Management
*
* Manages pre-allocated render objects to avoid GC pressure during rendering.
* Also handles bind group caching for efficient draw calls.
*/
/**
* Create pre-allocated render bind groups.
* These objects are reused each frame to avoid garbage collection.
*/
function createRenderBindGroups() {
	const modelMatrix = mat4Identity();
	const viewProjectionMatrix = new Float32Array(16);
	const lightDirection = new Float32Array(3);
	const uniforms = {
		u_modelMatrix: modelMatrix,
		u_viewProjectionMatrix: viewProjectionMatrix,
		"u_boneMatrices[0]": null,
		u_alphaTest: .01,
		u_ambientIntensity: .6,
		u_diffuseIntensity: .4,
		u_lightDirection: lightDirection
	};
	const skinTextures = { u_skinTexture: null };
	const capeTextures = { u_skinTexture: null };
	return {
		modelMatrix,
		viewProjectionMatrix,
		lightDirection,
		uniforms,
		skinTextures,
		capeTextures,
		skinBindGroup: {
			uniforms,
			textures: skinTextures
		},
		capeBindGroup: {
			uniforms,
			textures: capeTextures
		}
	};
}
/**
* Update render bind groups with current frame data.
*
* @param bindGroups - Pre-allocated bind groups to update
* @param viewMatrix - Current view matrix
* @param projectionMatrix - Current projection matrix
* @param boneMatrices - Current bone matrices
* @param skinTexture - Current skin texture
* @param cameraPosition - Camera position for light direction
* @param cameraTarget - Camera target for light direction
* @param capeTexture - Current cape texture (optional)
*/
function updateRenderBindGroups(bindGroups, viewMatrix, projectionMatrix, boneMatrices, skinTexture, cameraPosition, cameraTarget, capeTexture) {
	mat4MultiplyMut(bindGroups.viewProjectionMatrix, projectionMatrix, viewMatrix);
	const dx = cameraPosition[0] - cameraTarget[0];
	const dy = cameraPosition[1] - cameraTarget[1];
	const dz = cameraPosition[2] - cameraTarget[2];
	const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
	bindGroups.lightDirection[0] = dx / len;
	bindGroups.lightDirection[1] = dy / len;
	bindGroups.lightDirection[2] = dz / len;
	bindGroups.uniforms["u_boneMatrices[0]"] = boneMatrices;
	bindGroups.skinTextures.u_skinTexture = skinTexture;
	if (capeTexture) bindGroups.capeTextures.u_skinTexture = capeTexture;
}

//#endregion
export { createRenderBindGroups, updateRenderBindGroups };
//# sourceMappingURL=RenderState.js.map