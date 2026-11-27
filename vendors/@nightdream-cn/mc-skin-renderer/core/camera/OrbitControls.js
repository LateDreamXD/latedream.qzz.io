import { vec3 } from "../math/vec3.js";
import { clamp, degToRad } from "../math/utils.js";
import "../math/index.js";
import { setCameraPosition } from "./Camera.js";

//#region src/core/camera/OrbitControls.ts
/**
* Orbit controls for camera rotation around a target
*/
/** Default options */
const DEFAULT_OPTIONS = {
	enableRotate: true,
	enableZoom: true,
	enablePan: false,
	rotateSpeed: 1,
	zoomSpeed: 1,
	minDistance: 20,
	maxDistance: 200,
	minPolarAngle: degToRad(10),
	maxPolarAngle: degToRad(170),
	autoRotate: false,
	autoRotateSpeed: 30
};
/**
* Create orbit controls
*/
function createOrbitControls(camera, element, options = {}) {
	const opts = {
		...DEFAULT_OPTIONS,
		...options
	};
	const dx = camera.position[0] - camera.target[0];
	const dy = camera.position[1] - camera.target[1];
	const dz = camera.position[2] - camera.target[2];
	const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
	const theta = Math.atan2(dx, dz);
	const phi = Math.acos(clamp(dy / distance, -1, 1));
	const controls = {
		enabled: true,
		enableRotate: opts.enableRotate,
		enableZoom: opts.enableZoom,
		enablePan: opts.enablePan,
		rotateSpeed: opts.rotateSpeed,
		zoomSpeed: opts.zoomSpeed,
		minDistance: opts.minDistance,
		maxDistance: opts.maxDistance,
		minPolarAngle: opts.minPolarAngle,
		maxPolarAngle: opts.maxPolarAngle,
		autoRotate: opts.autoRotate,
		autoRotateSpeed: opts.autoRotateSpeed,
		theta,
		phi,
		distance,
		target: [...camera.target],
		isDragging: false,
		lastX: 0,
		lastY: 0,
		onDistanceChange: null,
		onRotationChange: null,
		camera,
		element,
		dispose: () => {}
	};
	const activePointers = /* @__PURE__ */ new Map();
	let isPinching = false;
	let lastPinchDistance = 0;
	/** Apply zoom and notify */
	function applyZoom(newDistance) {
		controls.distance = clamp(newDistance, controls.minDistance, controls.maxDistance);
		updateOrbitCamera(controls);
		controls.onDistanceChange?.(controls.distance);
	}
	const onPointerDown = (e) => {
		if (!controls.enabled) return;
		activePointers.set(e.pointerId, {
			x: e.clientX,
			y: e.clientY
		});
		element.setPointerCapture(e.pointerId);
		if (activePointers.size === 1 && controls.enableRotate) {
			controls.isDragging = true;
			controls.lastX = e.clientX;
			controls.lastY = e.clientY;
		} else if (activePointers.size === 2 && controls.enableZoom) {
			controls.isDragging = false;
			isPinching = true;
			const pts = Array.from(activePointers.values());
			lastPinchDistance = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
		}
	};
	const onPointerMove = (e) => {
		if (!controls.enabled || !activePointers.has(e.pointerId)) return;
		activePointers.set(e.pointerId, {
			x: e.clientX,
			y: e.clientY
		});
		if (isPinching && activePointers.size === 2) {
			const pts = Array.from(activePointers.values());
			const newDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
			if (lastPinchDistance > 0) {
				const scale = lastPinchDistance / newDist;
				applyZoom(controls.distance * scale);
			}
			lastPinchDistance = newDist;
		} else if (controls.isDragging && activePointers.size === 1) {
			const deltaX = e.clientX - controls.lastX;
			const deltaY = e.clientY - controls.lastY;
			controls.lastX = e.clientX;
			controls.lastY = e.clientY;
			const rotateScale = .005 * controls.rotateSpeed;
			controls.theta -= deltaX * rotateScale;
			controls.phi -= deltaY * rotateScale;
			controls.phi = clamp(controls.phi, controls.minPolarAngle, controls.maxPolarAngle);
			updateOrbitCamera(controls);
			controls.onRotationChange?.(controls.theta, controls.phi);
		}
	};
	const onPointerUp = (e) => {
		activePointers.delete(e.pointerId);
		element.releasePointerCapture(e.pointerId);
		if (activePointers.size < 2) {
			isPinching = false;
			lastPinchDistance = 0;
		}
		if (activePointers.size === 0) controls.isDragging = false;
	};
	const onWheel = (e) => {
		if (!controls.enabled || !controls.enableZoom) return;
		e.preventDefault();
		const delta = e.deltaY > 0 ? 1.1 : .9;
		applyZoom(controls.distance * delta ** controls.zoomSpeed);
	};
	const previousTouchAction = element.style.touchAction;
	element.style.touchAction = "none";
	element.addEventListener("pointerdown", onPointerDown);
	element.addEventListener("pointermove", onPointerMove);
	element.addEventListener("pointerup", onPointerUp);
	element.addEventListener("pointercancel", onPointerUp);
	element.addEventListener("wheel", onWheel, { passive: false });
	controls.dispose = () => {
		element.style.touchAction = previousTouchAction;
		element.removeEventListener("pointerdown", onPointerDown);
		element.removeEventListener("pointermove", onPointerMove);
		element.removeEventListener("pointerup", onPointerUp);
		element.removeEventListener("pointercancel", onPointerUp);
		element.removeEventListener("wheel", onWheel);
	};
	return controls;
}
/**
* Update camera position from orbit controls
*/
function updateOrbitCamera(controls) {
	const { theta, phi, distance, target, camera } = controls;
	const sinPhi = Math.sin(phi);
	const cosPhi = Math.cos(phi);
	const sinTheta = Math.sin(theta);
	const cosTheta = Math.cos(theta);
	setCameraPosition(camera, vec3(target[0] + distance * sinPhi * sinTheta, target[1] + distance * cosPhi, target[2] + distance * sinPhi * cosTheta));
}
/**
* Update orbit controls (call in animation loop for auto-rotate)
*/
function updateOrbitControls(controls, deltaTime) {
	if (!controls.enabled) return;
	if (controls.autoRotate && !controls.isDragging) {
		controls.theta += degToRad(controls.autoRotateSpeed) * deltaTime;
		updateOrbitCamera(controls);
		controls.onRotationChange?.(controls.theta, controls.phi);
	}
}
/**
* Set orbit rotation
*/
function setOrbitRotation(controls, theta, phi) {
	controls.theta = theta;
	controls.phi = clamp(phi, controls.minPolarAngle, controls.maxPolarAngle);
	updateOrbitCamera(controls);
}
/**
* Get current orbit rotation
*/
function getOrbitRotation(controls) {
	return {
		theta: controls.theta,
		phi: controls.phi
	};
}
/**
* Set orbit distance (zoom)
*/
function setOrbitDistance(controls, distance) {
	controls.distance = clamp(distance, controls.minDistance, controls.maxDistance);
	updateOrbitCamera(controls);
}
/**
* Get current orbit distance
*/
function getOrbitDistance(controls) {
	return controls.distance;
}
/**
* Reset orbit controls to default position
*/
function resetOrbitControls(controls) {
	controls.theta = 0;
	controls.phi = Math.PI / 2;
	controls.distance = 50;
	updateOrbitCamera(controls);
}

//#endregion
export { createOrbitControls, getOrbitDistance, getOrbitRotation, resetOrbitControls, setOrbitDistance, setOrbitRotation, updateOrbitControls };
//# sourceMappingURL=OrbitControls.js.map