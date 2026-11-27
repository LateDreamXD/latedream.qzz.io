import { mat4Identity, mat4LookAtMut, mat4MultiplyMut, mat4PerspectiveMut } from "../math/mat4.js";
import "../math/index.js";

//#region src/core/camera/Camera.ts
/**
* Camera system for 3D rendering
*/
/** Default camera options */
const DEFAULT_OPTIONS = {
	fov: 70,
	near: .1,
	far: 1e3,
	position: [
		0,
		16,
		50
	],
	target: [
		0,
		16,
		0
	],
	up: [
		0,
		1,
		0
	]
};
/**
* Create a camera
*/
function createCamera(aspect, options = {}) {
	const opts = {
		...DEFAULT_OPTIONS,
		...options
	};
	const camera = {
		fov: opts.fov,
		near: opts.near,
		far: opts.far,
		aspect,
		position: [...opts.position],
		target: [...opts.target],
		up: [...opts.up],
		projectionMatrix: mat4Identity(),
		viewMatrix: mat4Identity(),
		viewProjectionMatrix: mat4Identity()
	};
	updateCameraMatrices(camera);
	return camera;
}
/**
* Update camera matrices after changing parameters
*/
function updateCameraMatrices(camera) {
	const fovRad = camera.fov * Math.PI / 180;
	mat4PerspectiveMut(camera.projectionMatrix, fovRad, camera.aspect, camera.near, camera.far);
	mat4LookAtMut(camera.viewMatrix, camera.position, camera.target, camera.up);
	mat4MultiplyMut(camera.viewProjectionMatrix, camera.projectionMatrix, camera.viewMatrix);
}
/**
* Set camera aspect ratio
*/
function setCameraAspect(camera, aspect) {
	camera.aspect = aspect;
	updateCameraMatrices(camera);
}
/**
* Set camera position
*/
function setCameraPosition(camera, position) {
	camera.position = [...position];
	updateCameraMatrices(camera);
}

//#endregion
export { createCamera, setCameraAspect, setCameraPosition };
//# sourceMappingURL=Camera.js.map