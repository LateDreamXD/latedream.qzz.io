import { quatClone, quatEquals, quatFromEuler, quatMultiply } from "../core/math/quat.js";
import { clamp, degToRad } from "../core/math/utils.js";
import "../core/math/index.js";
import { BoneIndex } from "../model/types.js";

//#region src/viewer/GazeController.ts
/**
* Gaze controller
*
* Makes the rendered player follow the mouse cursor:
* - The head turns towards the pointer within anatomical limits.
* - Once the required head yaw exceeds those limits, the whole body (root bone)
*   rotates by the remaining angle, keeping the posture natural.
*
* The controller is deliberately split into a pure math part
* ({@link computeGazePose}) and a stateful, DOM-aware part
* ({@link createGazeController}) so the pose maths can be tested in isolation.
*/
/** Default gaze options */
const DEFAULT_GAZE_OPTIONS = {
	maxHeadYaw: 55,
	maxHeadPitch: 30,
	maxBodyYaw: 75,
	yawRange: 100,
	pitchRange: 32,
	smoothing: .12,
	scope: "window"
};
/** Head centre in model space (model units, Y up) */
const HEAD_CENTRE = [
	0,
	28,
	0
];
/**
* Project the head centre to normalized device coordinates.
*
* The pointer offsets are measured from this point so pointing at the head
* gives a neutral gaze instead of tilting it towards the screen centre.
*
* @param camera - Camera used for the frame
* @returns Normalized screen position of the head, `-1` to `1` on both axes
*/
function computeHeadNdc(camera) {
	const m = camera.viewProjectionMatrix;
	const [x, y, z] = HEAD_CENTRE;
	const clipX = m[0] * x + m[4] * y + m[8] * z + m[12];
	const clipY = m[1] * x + m[5] * y + m[9] * z + m[13];
	const clipW = m[3] * x + m[7] * y + m[11] * z + m[15];
	if (Math.abs(clipW) < 1e-6) return {
		x: 0,
		y: 0
	};
	return {
		x: clipX / clipW,
		y: clipY / clipW
	};
}
/**
* Compute the target gaze pose for a pointer position.
*
* @param pointerX - Horizontal pointer offset from the canvas centre, `-1` (left) to `1` (right)
* @param pointerY - Vertical pointer offset from the canvas centre, `-1` (bottom) to `1` (top)
* @param cameraYaw - Orbit controls horizontal angle (radians)
* @param cameraPolar - Orbit controls vertical angle (radians, `PI / 2` = level)
* @param options - Resolved gaze options
* @returns Target gaze pose, split between body and head
*/
function computeGazePose(pointerX, pointerY, cameraYaw, cameraPolar, options = DEFAULT_GAZE_OPTIONS) {
	const nx = clamp(pointerX, -1, 1);
	const ny = clamp(pointerY, -1, 1);
	const sinPolar = Math.sin(cameraPolar);
	const cosPolar = Math.cos(cameraPolar);
	const sinYaw = Math.sin(cameraYaw);
	const cosYaw = Math.cos(cameraYaw);
	const fx = -sinPolar * sinYaw;
	const fy = -cosPolar;
	const fz = -sinPolar * cosYaw;
	const rx = cosYaw;
	const rz = -sinYaw;
	const ux = -sinYaw * cosPolar;
	const uy = sinPolar;
	const uz = -cosYaw * cosPolar;
	const yawOffset = nx * degToRad(options.yawRange);
	const pitchOffset = ny * degToRad(options.pitchRange);
	const cosYawOffset = Math.cos(yawOffset);
	const sinYawOffset = Math.sin(yawOffset);
	const cosPitch = Math.cos(pitchOffset);
	const sinPitch = Math.sin(pitchOffset);
	const dx = (-fx * cosYawOffset + rx * sinYawOffset) * cosPitch + ux * sinPitch;
	const dy = -fy * cosYawOffset * cosPitch + uy * sinPitch;
	const dz = (-fz * cosYawOffset + rz * sinYawOffset) * cosPitch + uz * sinPitch;
	const targetYaw = Math.atan2(dx, dz);
	const targetPitch = -Math.asin(clamp(dy, -1, 1));
	const headLimit = degToRad(options.maxHeadYaw);
	const bodyLimit = degToRad(options.maxBodyYaw);
	const bodyYaw = clamp(targetYaw - clamp(targetYaw, -headLimit, headLimit), -bodyLimit, bodyLimit);
	const headYaw = clamp(targetYaw - bodyYaw, -headLimit, headLimit);
	const pitchLimit = degToRad(options.maxHeadPitch);
	return {
		bodyYaw,
		headYaw,
		headPitch: clamp(targetPitch, -pitchLimit, pitchLimit)
	};
}
/** Smooth a value towards a target. */
function approach(current, target, t) {
	const next = current + (target - current) * t;
	return Math.abs(target - next) < 1e-5 ? target : next;
}
/** Whether a rotation around Y (and optionally X) is close enough to identity. */
function isNeutralAngle(yaw, pitch = 0) {
	return Math.abs(yaw) < 1e-6 && Math.abs(pitch) < 1e-6;
}
/**
* Create a gaze controller driven by pointer events.
*
* @param canvas - Canvas used to map pointer coordinates to the rendered area
* @param options - Initial tuning options
*/
function createGazeController(canvas, options = {}) {
	const state = {
		enabled: false,
		options: {
			...DEFAULT_GAZE_OPTIONS,
			...options
		},
		pointerX: 0,
		pointerY: 0,
		pointerActive: false,
		bodyYaw: 0,
		headYaw: 0,
		headPitch: 0,
		applied: false,
		skeleton: null,
		headBase: null,
		headApplied: null,
		rootBase: null,
		rootApplied: null,
		detach: null
	};
	const view = canvas.ownerDocument?.defaultView ?? null;
	const onPointerMove = (event) => {
		if (!state.enabled) return;
		if (event.pointerType && event.pointerType !== "mouse") return;
		const rect = canvas.getBoundingClientRect();
		if (rect.width <= 0 || rect.height <= 0) return;
		state.pointerX = clamp((event.clientX - rect.left) / rect.width * 2 - 1, -1, 1);
		state.pointerY = clamp(1 - (event.clientY - rect.top) / rect.height * 2, -1, 1);
		state.pointerActive = true;
	};
	const onPointerLeave = () => {
		state.pointerActive = false;
	};
	const attach = () => {
		if (state.detach || !view) return;
		if (state.options.scope === "canvas") {
			canvas.addEventListener("pointermove", onPointerMove, { passive: true });
			canvas.addEventListener("pointerleave", onPointerLeave);
			state.detach = () => {
				canvas.removeEventListener("pointermove", onPointerMove);
				canvas.removeEventListener("pointerleave", onPointerLeave);
			};
			return;
		}
		view.addEventListener("pointermove", onPointerMove, { passive: true });
		view.addEventListener("blur", onPointerLeave);
		view.document.addEventListener("mouseleave", onPointerLeave);
		state.detach = () => {
			view.removeEventListener("pointermove", onPointerMove);
			view.removeEventListener("blur", onPointerLeave);
			view.document.removeEventListener("mouseleave", onPointerLeave);
		};
	};
	const detach = () => {
		state.detach?.();
		state.detach = null;
	};
	/** Recover the pose that existed before the controller touched the bone. */
	const resolveBase = (bone, applied, base) => {
		if (state.applied && applied && quatEquals(bone.rotation, applied)) return quatClone(base ?? bone.rotation);
		return quatClone(bone.rotation);
	};
	const restore = () => {
		const skeleton = state.skeleton;
		if (state.applied && skeleton) {
			const head = skeleton.bones.get(BoneIndex.Head);
			if (head && state.headApplied && state.headBase && quatEquals(head.rotation, state.headApplied)) head.rotation = state.headBase;
			const root = skeleton.bones.get(BoneIndex.Root);
			if (root && state.rootApplied && state.rootBase && quatEquals(root.rotation, state.rootApplied)) root.rotation = state.rootBase;
		}
		state.applied = false;
		state.skeleton = null;
		state.headBase = null;
		state.headApplied = null;
		state.rootBase = null;
		state.rootApplied = null;
		state.pointerX = 0;
		state.pointerY = 0;
		state.pointerActive = false;
		state.bodyYaw = 0;
		state.headYaw = 0;
		state.headPitch = 0;
	};
	return {
		get enabled() {
			return state.enabled;
		},
		setEnabled(enabled) {
			if (enabled === state.enabled) return;
			if (enabled) {
				state.enabled = true;
				attach();
			} else {
				restore();
				detach();
				state.enabled = false;
			}
		},
		setOptions(options) {
			const previousScope = state.options.scope;
			state.options = {
				...state.options,
				...options
			};
			if (state.enabled && previousScope !== state.options.scope) {
				detach();
				attach();
			}
		},
		update(skeleton, deltaTime, camera) {
			if (!state.enabled) return false;
			state.skeleton = skeleton;
			const relX = camera.position[0] - camera.target[0];
			const relY = camera.position[1] - camera.target[1];
			const relZ = camera.position[2] - camera.target[2];
			const distance = Math.hypot(relX, relY, relZ);
			const cameraYaw = Math.atan2(relX, relZ);
			const cameraPolar = distance > 0 ? Math.acos(clamp(relY / distance, -1, 1)) : Math.PI / 2;
			const headNdc = computeHeadNdc(camera);
			const target = computeGazePose(state.pointerActive ? state.pointerX - headNdc.x : 0, state.pointerActive ? state.pointerY - headNdc.y : 0, cameraYaw, cameraPolar, state.options);
			const tau = state.options.smoothing;
			const t = tau > 0 ? 1 - Math.exp(-Math.max(deltaTime, 0) / tau) : 1;
			state.bodyYaw = approach(state.bodyYaw, target.bodyYaw, t);
			state.headYaw = approach(state.headYaw, target.headYaw, t);
			state.headPitch = approach(state.headPitch, target.headPitch, t);
			const head = skeleton.bones.get(BoneIndex.Head);
			const root = skeleton.bones.get(BoneIndex.Root);
			if (!head || !root) return false;
			const headBase = resolveBase(head, state.headApplied, state.headBase);
			const rootBase = resolveBase(root, state.rootApplied, state.rootBase);
			const headOut = isNeutralAngle(state.headYaw, state.headPitch) ? headBase : quatMultiply(quatFromEuler(state.headPitch, state.headYaw, 0), headBase);
			const rootOut = isNeutralAngle(state.bodyYaw) ? rootBase : quatMultiply(quatFromEuler(0, state.bodyYaw, 0), rootBase);
			const changed = !quatEquals(head.rotation, headOut) || !quatEquals(root.rotation, rootOut);
			head.rotation = headOut;
			root.rotation = rootOut;
			state.applied = true;
			state.headBase = headBase;
			state.headApplied = headOut;
			state.rootBase = rootBase;
			state.rootApplied = rootOut;
			return changed;
		},
		forget() {
			state.applied = false;
			state.skeleton = null;
			state.headBase = null;
			state.headApplied = null;
			state.rootBase = null;
			state.rootApplied = null;
		},
		dispose() {
			restore();
			detach();
			state.enabled = false;
		}
	};
}

//#endregion
export { DEFAULT_GAZE_OPTIONS, computeGazePose, computeHeadNdc, createGazeController };
//# sourceMappingURL=GazeController.js.map