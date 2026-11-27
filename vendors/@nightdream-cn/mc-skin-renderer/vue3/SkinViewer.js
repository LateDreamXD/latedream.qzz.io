import { useSkinViewer } from "./useSkinViewer.js";
import { defineComponent, h, watch } from "vue";

//#region src/vue3/SkinViewer.ts
/**
* Props-driven 3D skin viewer component.
*
* Renders a container div that hosts the WebGL/WebGPU canvas.
* All viewer options are controlled via props and synced reactively.
*
* @example
* ```ts
* import { SkinViewer } from '@daidr/minecraft-skin-renderer/vue3'
*
* // In template: <SkinViewer :skin="skinUrl" :slim="true" animation="walk" />
* ```
*/
const SkinViewer = defineComponent({
	name: "SkinViewer",
	props: {
		plugins: {
			type: Array,
			default: void 0
		},
		skin: {
			type: [String, Object],
			default: void 0
		},
		cape: {
			type: [
				String,
				Object,
				null
			],
			default: void 0
		},
		slim: {
			type: Boolean,
			default: false
		},
		backEquipment: {
			type: String,
			default: "none"
		},
		preferredBackend: {
			type: String,
			default: "auto"
		},
		ambientLight: {
			type: Number,
			default: void 0
		},
		directLight: {
			type: Number,
			default: void 0
		},
		zoom: {
			type: Number,
			default: void 0
		},
		rotation: {
			type: Object,
			default: void 0
		},
		autoRotate: {
			type: Boolean,
			default: false
		},
		autoRotateSpeed: {
			type: Number,
			default: void 0
		},
		enableRotate: {
			type: Boolean,
			default: true
		},
		enableZoom: {
			type: Boolean,
			default: true
		},
		animation: {
			type: String,
			default: void 0
		},
		animationSpeed: {
			type: Number,
			default: 1
		},
		animationAmplitude: {
			type: Number,
			default: 1
		},
		partsVisibility: {
			type: Object,
			default: void 0
		},
		paused: {
			type: Boolean,
			default: false
		},
		panorama: {
			type: [
				String,
				Object,
				null
			],
			default: void 0
		},
		gaze: {
			type: [Boolean, Object],
			default: void 0
		},
		pixelRatio: {
			type: Number,
			default: void 0
		},
		antialias: {
			type: Boolean,
			default: true
		},
		preserveDrawingBuffer: {
			type: Boolean,
			default: false
		},
		fov: {
			type: Number,
			default: void 0
		}
	},
	emits: [
		"ready",
		"error",
		"update:zoom",
		"update:rotation",
		"update:paused"
	],
	setup(props, { emit, expose }) {
		const { containerRef, viewer, backend, isReady, error, screenshot, recreate, pauseAnimation, resumeAnimation, stopAnimation, playAnimation, resetCamera } = useSkinViewer(() => ({
			plugins: props.plugins,
			skin: props.skin,
			cape: props.cape,
			slim: props.slim,
			backEquipment: props.backEquipment,
			preferredBackend: props.preferredBackend,
			ambientLight: props.ambientLight,
			directLight: props.directLight,
			zoom: props.zoom,
			rotation: props.rotation,
			autoRotate: props.autoRotate,
			autoRotateSpeed: props.autoRotateSpeed,
			enableRotate: props.enableRotate,
			enableZoom: props.enableZoom,
			animation: props.animation,
			animationSpeed: props.animationSpeed,
			animationAmplitude: props.animationAmplitude,
			paused: props.paused,
			partsVisibility: props.partsVisibility,
			panorama: props.panorama,
			gaze: props.gaze,
			pixelRatio: props.pixelRatio,
			antialias: props.antialias,
			preserveDrawingBuffer: props.preserveDrawingBuffer,
			fov: props.fov
		}));
		let pendingCreationRecreate = false;
		watch(() => [
			props.preferredBackend,
			props.antialias,
			props.preserveDrawingBuffer,
			props.pixelRatio,
			props.fov
		], () => {
			if (!isReady.value) {
				pendingCreationRecreate = true;
				return;
			}
			pendingCreationRecreate = false;
			recreate();
		});
		watch(isReady, (ready) => {
			if (ready && viewer.value) {
				if (pendingCreationRecreate) {
					pendingCreationRecreate = false;
					recreate();
					return;
				}
				emit("ready", viewer.value);
				viewer.value.onZoomChange = (zoom) => {
					emit("update:zoom", zoom);
				};
				viewer.value.onRotationChange = (theta, phi) => {
					emit("update:rotation", {
						theta,
						phi
					});
				};
			}
		});
		watch(error, (err) => {
			if (err) emit("error", err);
		});
		const wrappedPauseAnimation = () => {
			pauseAnimation();
			emit("update:paused", true);
		};
		const wrappedResumeAnimation = () => {
			resumeAnimation();
			emit("update:paused", false);
		};
		const wrappedStopAnimation = () => {
			stopAnimation();
			emit("update:paused", false);
		};
		const wrappedPlayAnimation = (...args) => {
			playAnimation(...args);
			emit("update:paused", false);
		};
		expose({
			viewer,
			backend,
			screenshot,
			recreate,
			pauseAnimation: wrappedPauseAnimation,
			resumeAnimation: wrappedResumeAnimation,
			stopAnimation: wrappedStopAnimation,
			playAnimation: wrappedPlayAnimation,
			resetCamera
		});
		return () => h("div", {
			ref: containerRef,
			style: {
				width: "100%",
				height: "100%",
				position: "relative"
			}
		});
	}
});

//#endregion
export { SkinViewer };
//# sourceMappingURL=SkinViewer.js.map