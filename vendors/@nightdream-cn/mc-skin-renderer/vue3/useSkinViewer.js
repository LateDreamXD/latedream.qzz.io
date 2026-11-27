import { use } from "../core/renderer/registry.js";
import { PART_NAMES } from "../model/types.js";
import { createSkinViewer } from "../viewer/SkinViewer.js";
import "../index.js";
import { computed, onMounted, onUnmounted, ref, shallowRef, toValue, watch } from "vue";

//#region src/vue3/useSkinViewer.ts
/**
* Low-level composable for creating and managing a SkinViewer instance.
*
* Returns a `containerRef` that should be bound to a container element in your template.
* The composable creates a canvas inside the container and initializes the viewer on mount.
*
* Dynamic options (skin, cape, slim, zoom, rotation, animation, paused, enableRotate, enableZoom,
* autoRotateSpeed, animationSpeed, animationAmplitude, etc.) are watched and synced
* to the viewer automatically. Creation-time options (preferredBackend, antialias,
* preserveDrawingBuffer, fov, pixelRatio) are only applied at initialization.
* Call `recreate()` to re-initialize with updated creation-time options.
*
* @example
* ```ts
* const { containerRef, viewer, isReady } = useSkinViewer(() => ({
*   skin: skinUrl.value,
*   slim: isSlim.value,
*   animation: 'walk',
* }))
* ```
*/
function useSkinViewer(options) {
	const containerRef = ref(null);
	const viewer = shallowRef(null);
	const isReady = ref(false);
	const error = shallowRef(null);
	const backend = computed(() => viewer.value?.backend ?? null);
	let resizeObserver = null;
	let canvas = null;
	let initId = 0;
	let isUnmounted = false;
	async function init() {
		const container = containerRef.value;
		if (!container || isUnmounted) return;
		dispose();
		const currentInitId = ++initId;
		const opts = toValue(options) ?? {};
		if (opts.plugins) for (const plugin of opts.plugins) use(plugin);
		canvas = document.createElement("canvas");
		canvas.style.width = "100%";
		canvas.style.height = "100%";
		container.innerHTML = "";
		container.appendChild(canvas);
		const rect = container.getBoundingClientRect();
		canvas.width = rect.width * (opts.pixelRatio ?? devicePixelRatio);
		canvas.height = rect.height * (opts.pixelRatio ?? devicePixelRatio);
		try {
			const v = await createSkinViewer({
				canvas,
				skin: opts.skin,
				cape: opts.cape === null ? void 0 : opts.cape,
				preferredBackend: opts.preferredBackend ?? "auto",
				antialias: opts.antialias ?? true,
				preserveDrawingBuffer: opts.preserveDrawingBuffer,
				pixelRatio: opts.pixelRatio,
				fov: opts.fov,
				slim: opts.slim,
				zoom: opts.zoom,
				enableRotate: opts.enableRotate ?? true,
				enableZoom: opts.enableZoom ?? true,
				autoRotate: opts.autoRotate,
				autoRotateSpeed: opts.autoRotateSpeed,
				panorama: opts.panorama ?? void 0,
				ambientLight: opts.ambientLight,
				directLight: opts.directLight,
				gaze: opts.gaze
			});
			if (isUnmounted || currentInitId !== initId) {
				v.dispose();
				return;
			}
			viewer.value = v;
			isReady.value = true;
			error.value = null;
			if (opts.rotation) v.setRotation(opts.rotation.theta, opts.rotation.phi);
			if (opts.backEquipment) v.setBackEquipment(opts.backEquipment);
			if (opts.partsVisibility) v.setPartsVisibility(opts.partsVisibility);
			if (opts.animation) v.playAnimation(opts.animation, {
				speed: opts.animationSpeed,
				amplitude: opts.animationAmplitude
			});
			if (opts.paused) v.pauseAnimation();
			v.startRenderLoop();
		} catch (e) {
			if (!isUnmounted && currentInitId === initId) {
				error.value = e instanceof Error ? e : new Error(String(e));
				isReady.value = false;
			}
		}
	}
	function dispose() {
		initId++;
		if (viewer.value) {
			viewer.value.dispose();
			viewer.value = null;
			isReady.value = false;
		}
	}
	function screenshot(type, quality) {
		return viewer.value?.screenshot(type, quality) ?? null;
	}
	async function recreate() {
		await init();
	}
	watch(() => toValue(options)?.skin, async (newSkin) => {
		if (!viewer.value || newSkin === void 0) return;
		try {
			await viewer.value.setSkin(newSkin ?? null);
		} catch (e) {
			console.error("Failed to update skin:", e);
		}
	});
	watch(() => toValue(options)?.cape, async (newCape) => {
		if (!viewer.value || newCape === void 0) return;
		try {
			await viewer.value.setCape(newCape);
		} catch (e) {
			console.error("Failed to update cape:", e);
		}
	});
	watch(() => toValue(options)?.slim, (slim) => {
		if (viewer.value && slim !== void 0) viewer.value.setSlim(slim);
	});
	watch(() => toValue(options)?.backEquipment, (equipment) => {
		if (viewer.value && equipment !== void 0) viewer.value.setBackEquipment(equipment);
	});
	watch(() => toValue(options)?.zoom, (zoom) => {
		if (viewer.value && zoom !== void 0) viewer.value.setZoom(zoom);
	});
	watch(() => toValue(options)?.rotation, (rotation) => {
		if (viewer.value && rotation) viewer.value.setRotation(rotation.theta, rotation.phi);
	}, { deep: true });
	watch(() => toValue(options)?.autoRotate, (autoRotate) => {
		if (viewer.value && autoRotate !== void 0) viewer.value.setAutoRotate(autoRotate);
	});
	watch(() => toValue(options)?.animation, (animation) => {
		if (!viewer.value || animation === void 0) return;
		if (animation === null || animation === "") viewer.value.stopAnimation();
		else {
			const opts = toValue(options);
			viewer.value.playAnimation(animation, {
				speed: opts?.animationSpeed,
				amplitude: opts?.animationAmplitude
			});
		}
	});
	watch(() => toValue(options)?.animationSpeed, (speed) => {
		if (viewer.value && speed !== void 0) viewer.value.setAnimationSpeed(speed);
	});
	watch(() => toValue(options)?.animationAmplitude, (amplitude) => {
		if (viewer.value && amplitude !== void 0) viewer.value.setAnimationAmplitude(amplitude);
	});
	watch(() => toValue(options)?.paused, (paused) => {
		if (!viewer.value || paused === void 0) return;
		if (paused) viewer.value.pauseAnimation();
		else viewer.value.resumeAnimation();
	});
	watch(() => toValue(options)?.enableRotate, (enableRotate) => {
		if (viewer.value && enableRotate !== void 0) viewer.value.setEnableRotate(enableRotate);
	});
	watch(() => toValue(options)?.enableZoom, (enableZoom) => {
		if (viewer.value && enableZoom !== void 0) viewer.value.setEnableZoom(enableZoom);
	});
	watch(() => toValue(options)?.autoRotateSpeed, (autoRotateSpeed) => {
		if (viewer.value && autoRotateSpeed !== void 0) viewer.value.setAutoRotateSpeed(autoRotateSpeed);
	});
	watch(() => toValue(options)?.partsVisibility, (visibility) => {
		if (!viewer.value || !visibility) return;
		for (const part of PART_NAMES) {
			const v = visibility[part];
			if (v) {
				viewer.value.setPartVisibility(part, "inner", v.inner);
				viewer.value.setPartVisibility(part, "outer", v.outer);
			}
		}
	}, { deep: true });
	watch(() => toValue(options)?.ambientLight, (ambientLight) => {
		if (viewer.value && ambientLight !== void 0) viewer.value.setAmbientLight(ambientLight);
	});
	watch(() => toValue(options)?.directLight, (directLight) => {
		if (viewer.value && directLight !== void 0) viewer.value.setDirectLight(directLight);
	});
	watch(() => toValue(options)?.panorama, async (newPanorama) => {
		if (!viewer.value || newPanorama === void 0) return;
		try {
			await viewer.value.setPanorama(newPanorama);
		} catch (e) {
			console.error("Failed to update panorama:", e);
		}
	});
	watch(() => toValue(options)?.gaze, (gaze) => {
		if (!viewer.value || gaze === void 0) return;
		if (typeof gaze === "boolean") viewer.value.setGaze(gaze);
		else {
			viewer.value.setGazeOptions(gaze);
			viewer.value.setGaze(true);
		}
	}, { deep: true });
	onMounted(async () => {
		isUnmounted = false;
		await init();
		if (isUnmounted) return;
		if (containerRef.value) {
			resizeObserver = new ResizeObserver(([entry]) => {
				if (!entry) return;
				const { width, height } = entry.contentRect;
				const ratio = (toValue(options) ?? {}).pixelRatio ?? devicePixelRatio;
				if (canvas) {
					canvas.width = width * ratio;
					canvas.height = height * ratio;
				}
				viewer.value?.resize(width, height);
			});
			resizeObserver.observe(containerRef.value);
		}
	});
	onUnmounted(() => {
		isUnmounted = true;
		initId++;
		resizeObserver?.disconnect();
		resizeObserver = null;
		dispose();
	});
	function pauseAnimation() {
		viewer.value?.pauseAnimation();
	}
	function resumeAnimation() {
		viewer.value?.resumeAnimation();
	}
	function stopAnimation() {
		viewer.value?.stopAnimation();
	}
	function playAnimation(name, config) {
		viewer.value?.playAnimation(name, config);
	}
	function resetCamera() {
		viewer.value?.resetCamera();
	}
	return {
		containerRef,
		viewer,
		backend,
		isReady,
		error,
		screenshot,
		recreate,
		pauseAnimation,
		resumeAnimation,
		stopAnimation,
		playAnimation,
		resetCamera
	};
}

//#endregion
export { useSkinViewer };
//# sourceMappingURL=useSkinViewer.js.map