import { getBackgroundPlugin } from "../core/plugins/registry.js";
import { getRegisteredBackends, getRendererPlugin } from "../core/renderer/registry.js";
import { createCamera, setCameraAspect } from "../core/camera/Camera.js";
import { createOrbitControls, getOrbitDistance, getOrbitRotation, resetOrbitControls, setOrbitDistance, setOrbitRotation, updateOrbitControls } from "../core/camera/OrbitControls.js";
import { BufferUsage, TextureFilter, isWebGPUSupported } from "../core/renderer/types.js";
import { PART_NAMES, createDefaultVisibility } from "../model/types.js";
import { createPlayerSkeleton, resetSkeleton } from "../model/PlayerModel.js";
import { createPlaceholderTexture, loadCapeTexture, loadSkinTexture } from "../texture/TextureLoader.js";
import { createRenderLoop, startRenderLoop, stopRenderLoop } from "./RenderLoop.js";
import { createGazeController } from "./GazeController.js";
import { createAnimationController, updateAnimationController } from "../animation/AnimationController.js";
import { createAllPartBuffers, createAllPartGeometries, createCapeGeometry, createElytraGeometry, createPipelines, disposeAllPartBuffers } from "./ResourceManager.js";
import { BONE_MATRICES_SIZE, computeBoneMatrices } from "./BoneMatrixComputer.js";
import { createRenderBindGroups, updateRenderBindGroups } from "./RenderState.js";

//#region src/viewer/SkinViewer.ts
/**
* Main SkinViewer implementation
*
* This module provides the public API for the Minecraft skin viewer.
* It orchestrates the rendering subsystems while delegating specific concerns to:
* - ResourceManager: GPU resource lifecycle
* - BoneMatrixComputer: Skeleton matrix calculations
* - RenderState: Pre-allocated render objects
*/
/** Panorama plugin not registered warning */
const PANORAMA_WARN = "PanoramaPlugin is not registered. Import and use() it to enable panorama backgrounds:\n  import { PanoramaPlugin } from 'minecraft-skin-renderer/panorama'\n  use(PanoramaPlugin)";
function closeLoadedBitmap(source, bitmap) {
	if (source !== bitmap) bitmap.close();
}
/**
* Create a SkinViewer
*/
async function createSkinViewer(options) {
	const canvas = options.canvas;
	const width = canvas.clientWidth || canvas.width;
	const height = canvas.clientHeight || canvas.height;
	const variant = options.slim ? "slim" : "classic";
	const preferredBackend = options.preferredBackend ?? "auto";
	const registeredBackends = getRegisteredBackends();
	if (registeredBackends.length === 0) throw new Error("No renderer registered. Please register a renderer using use():\n  import { use } from 'minecraft-skin-renderer'\n  import { WebGLRendererPlugin } from 'minecraft-skin-renderer/webgl'\n  use(WebGLRendererPlugin)");
	const targetBackend = preferredBackend !== "auto" ? preferredBackend : getRendererPlugin("webgpu") && isWebGPUSupported() ? "webgpu" : getRendererPlugin("webgl") ? "webgl" : registeredBackends[0];
	const plugin = getRendererPlugin(targetBackend);
	if (!plugin) throw new Error(`Renderer "${targetBackend}" is not registered. Available: [${registeredBackends.join(", ")}]\nPlease register it using use():\n  import { ${targetBackend === "webgpu" ? "WebGPURendererPlugin" : "WebGLRendererPlugin"} } from 'minecraft-skin-renderer/${targetBackend}'\n  use(${targetBackend === "webgpu" ? "WebGPURendererPlugin" : "WebGLRendererPlugin"})`);
	const rendererOptions = {
		canvas,
		antialias: options.antialias ?? true,
		pixelRatio: options.pixelRatio,
		preserveDrawingBuffer: options.preserveDrawingBuffer ?? false
	};
	let renderer;
	try {
		renderer = await plugin.createRenderer(rendererOptions);
	} catch (e) {
		const fb = registeredBackends.find((b) => b !== targetBackend);
		const fbPlugin = fb && getRendererPlugin(fb);
		if (!fbPlugin) throw e;
		console.warn(`${targetBackend} initialization failed, falling back to ${fb}:`, e);
		try {
			renderer = await fbPlugin.createRenderer(rendererOptions);
		} catch (fallbackError) {
			throw new Error(`All renderers failed to initialize.\n  ${targetBackend}: ${e instanceof Error ? e.message : e}\n  ${fb}: ${fallbackError instanceof Error ? fallbackError.message : fallbackError}`);
		}
	}
	const initCleanup = [() => renderer.dispose()];
	const rollbackInit = () => {
		for (let i = initCleanup.length - 1; i >= 0; i--) try {
			initCleanup[i]();
		} catch {}
	};
	try {
		renderer.resize(width, height);
		const camera = createCamera(width / height, {
			fov: options.fov ?? 70,
			position: [
				0,
				16,
				50
			],
			target: [
				0,
				16,
				0
			]
		});
		const controls = createOrbitControls(camera, canvas, {
			enableRotate: options.enableRotate ?? true,
			enableZoom: options.enableZoom ?? true,
			autoRotate: options.autoRotate ?? false,
			autoRotateSpeed: options.autoRotateSpeed ?? 30,
			minDistance: 20,
			maxDistance: 150
		});
		initCleanup.push(() => controls.dispose());
		if (options.zoom !== void 0) setOrbitDistance(controls, options.zoom);
		const skeleton = createPlayerSkeleton(variant);
		const partGeometries = createAllPartGeometries(variant);
		const { skinPipeline, overlayPipeline, capePipeline } = createPipelines(renderer);
		initCleanup.push(() => skinPipeline.dispose());
		initCleanup.push(() => overlayPipeline.dispose());
		initCleanup.push(() => capePipeline.dispose());
		const partBuffers = createAllPartBuffers(renderer, partGeometries);
		initCleanup.push(() => disposeAllPartBuffers(partBuffers));
		const capeGeometry = createCapeGeometry();
		const capeVertexBuffer = renderer.createBuffer(BufferUsage.Vertex, capeGeometry.vertices);
		const capeIndexBuffer = renderer.createBuffer(BufferUsage.Index, capeGeometry.indices);
		initCleanup.push(() => capeVertexBuffer.dispose());
		initCleanup.push(() => capeIndexBuffer.dispose());
		const elytraGeometry = createElytraGeometry();
		const elytraVertexBuffer = renderer.createBuffer(BufferUsage.Vertex, elytraGeometry.vertices);
		const elytraIndexBuffer = renderer.createBuffer(BufferUsage.Index, elytraGeometry.indices);
		initCleanup.push(() => elytraVertexBuffer.dispose());
		initCleanup.push(() => elytraIndexBuffer.dispose());
		let skinBitmap;
		try {
			skinBitmap = options.skin ? await loadSkinTexture(options.skin) : await createPlaceholderTexture();
		} catch (error) {
			console.warn("Failed to load skin texture, using placeholder:", error);
			skinBitmap = await createPlaceholderTexture();
		}
		const texOpts = {
			magFilter: TextureFilter.Linear,
			minFilter: TextureFilter.Linear
		};
		let skinTexture;
		try {
			skinTexture = await renderer.createTexture(skinBitmap, texOpts);
		} finally {
			closeLoadedBitmap(options.skin, skinBitmap);
		}
		const initialSkinTexture = skinTexture;
		initCleanup.push(() => initialSkinTexture.dispose());
		const animationController = createAnimationController(skeleton);
		const gazeController = createGazeController(canvas, typeof options.gaze === "object" ? options.gaze : void 0);
		if (options.gaze) gazeController.setEnabled(true);
		initCleanup.push(() => gazeController.dispose());
		let capeTexture = null;
		if (options.cape) try {
			const bitmap = await loadCapeTexture(options.cape);
			try {
				capeTexture = await renderer.createTexture(bitmap, texOpts);
			} finally {
				closeLoadedBitmap(options.cape, bitmap);
			}
			const initialCapeTexture = capeTexture;
			initCleanup.push(() => initialCapeTexture.dispose());
		} catch (error) {
			console.warn("Failed to load cape texture:", error);
		}
		let initialBackEquipment = options.backEquipment ?? "none";
		if (initialBackEquipment === "none" && capeTexture) initialBackEquipment = "cape";
		const renderBindGroups = createRenderBindGroups();
		const state = {
			renderer,
			camera,
			controls,
			renderLoop: null,
			animationController,
			gazeController,
			skeleton,
			variant,
			skinPipeline,
			overlayPipeline,
			capePipeline,
			partBuffers,
			capeVertexBuffer,
			capeIndexBuffer,
			capeGeometry,
			elytraVertexBuffer,
			elytraIndexBuffer,
			elytraGeometry,
			skinTexture,
			capeTexture,
			partGeometries,
			partsVisibility: createDefaultVisibility(),
			backEquipment: initialBackEquipment,
			boneMatricesCache: new Float32Array(BONE_MATRICES_SIZE),
			boneMatricesDirty: true,
			renderBindGroups,
			ambientLight: options.ambientLight ?? .6,
			directLight: options.directLight ?? .4,
			backgroundRenderer: null,
			skinRequestId: 0,
			capeRequestId: 0,
			panoramaRequestId: 0,
			disposed: false
		};
		const doRender = () => {
			if (state.disposed) return;
			const { renderer, camera, skinPipeline, overlayPipeline, capePipeline, partBuffers, capeVertexBuffer, capeIndexBuffer, elytraVertexBuffer, elytraIndexBuffer, skinTexture, capeTexture, partsVisibility, backEquipment } = state;
			renderer.beginFrame();
			renderer.clear(0, 0, 0, 0);
			if (state.backgroundRenderer) state.backgroundRenderer.render(camera);
			if (skinTexture) {
				if (state.boneMatricesDirty) {
					computeBoneMatrices(state.skeleton, state.boneMatricesCache);
					state.boneMatricesDirty = false;
				}
				const { renderBindGroups } = state;
				renderBindGroups.uniforms.u_ambientIntensity = state.ambientLight;
				renderBindGroups.uniforms.u_diffuseIntensity = state.directLight;
				updateRenderBindGroups(renderBindGroups, camera.viewMatrix, camera.projectionMatrix, state.boneMatricesCache, skinTexture, camera.position, camera.target, capeTexture);
				const draw = (pl, vb, ib, ic, bg) => {
					renderer.draw({
						pipeline: pl,
						vertexBuffers: [vb],
						indexBuffer: ib,
						indexCount: ic,
						bindGroup: bg
					});
				};
				for (const partName of PART_NAMES) {
					const visibility = partsVisibility[partName];
					const buffers = partBuffers[partName];
					if (visibility.inner) {
						renderBindGroups.uniforms.u_alphaTest = 0;
						draw(skinPipeline, buffers.innerVertexBuffer, buffers.innerIndexBuffer, buffers.innerIndexCount, renderBindGroups.skinBindGroup);
					}
					if (visibility.outer) {
						renderBindGroups.uniforms.u_alphaTest = .01;
						draw(overlayPipeline, buffers.outerVertexBuffer, buffers.outerIndexBuffer, buffers.outerIndexCount, renderBindGroups.skinBindGroup);
					}
				}
				renderBindGroups.uniforms.u_alphaTest = .01;
				if (capeTexture && backEquipment !== "none") {
					const isCape = backEquipment === "cape";
					draw(capePipeline, isCape ? capeVertexBuffer : elytraVertexBuffer, isCape ? capeIndexBuffer : elytraIndexBuffer, (isCape ? state.capeGeometry : state.elytraGeometry).indexCount, renderBindGroups.capeBindGroup);
				}
			}
			renderer.endFrame();
		};
		const doUpdate = (deltaTime) => {
			if (state.disposed) return;
			updateOrbitControls(state.controls, deltaTime);
			updateAnimationController(state.animationController, deltaTime);
			if (state.gazeController.enabled) {
				if (state.gazeController.update(state.skeleton, deltaTime, state.camera)) state.boneMatricesDirty = true;
			}
			if (state.animationController.isPlaying) state.boneMatricesDirty = true;
		};
		state.renderLoop = createRenderLoop(doUpdate, doRender);
		const viewer = {
			get backend() {
				return state.renderer.backend;
			},
			get isPlaying() {
				return state.animationController.isPlaying;
			},
			get currentAnimation() {
				return state.animationController.currentAnimation;
			},
			get onZoomChange() {
				return state.controls.onDistanceChange;
			},
			set onZoomChange(callback) {
				state.controls.onDistanceChange = callback;
			},
			get onRotationChange() {
				return state.controls.onRotationChange;
			},
			set onRotationChange(callback) {
				state.controls.onRotationChange = callback;
			},
			async setSkin(source) {
				if (state.disposed) return;
				const requestId = ++state.skinRequestId;
				if (!source) {
					const oldTexture = state.skinTexture;
					state.skinTexture = null;
					oldTexture?.dispose();
					return;
				}
				let tex;
				try {
					const bitmap = await loadSkinTexture(source);
					if (state.disposed || requestId !== state.skinRequestId) {
						closeLoadedBitmap(source, bitmap);
						return;
					}
					try {
						tex = await state.renderer.createTexture(bitmap, texOpts);
					} finally {
						closeLoadedBitmap(source, bitmap);
					}
				} catch (error) {
					if (!state.disposed && requestId === state.skinRequestId) throw error;
					return;
				}
				if (state.disposed || requestId !== state.skinRequestId) {
					tex.dispose();
					return;
				}
				const oldTexture = state.skinTexture;
				state.skinTexture = tex;
				oldTexture?.dispose();
			},
			async setCape(source) {
				if (state.disposed) return;
				const requestId = ++state.capeRequestId;
				if (!source) {
					const oldTexture = state.capeTexture;
					state.capeTexture = null;
					state.backEquipment = "none";
					oldTexture?.dispose();
					return;
				}
				let tex;
				try {
					const bitmap = await loadCapeTexture(source);
					if (state.disposed || requestId !== state.capeRequestId) {
						closeLoadedBitmap(source, bitmap);
						return;
					}
					try {
						tex = await state.renderer.createTexture(bitmap, texOpts);
					} finally {
						closeLoadedBitmap(source, bitmap);
					}
				} catch (error) {
					if (!state.disposed && requestId === state.capeRequestId) throw error;
					return;
				}
				if (state.disposed || requestId !== state.capeRequestId) {
					tex.dispose();
					return;
				}
				const oldTexture = state.capeTexture;
				state.capeTexture = tex;
				oldTexture?.dispose();
				if (state.backEquipment === "none") state.backEquipment = "cape";
			},
			setBackEquipment(equipment) {
				state.backEquipment = equipment;
			},
			get backEquipment() {
				return state.backEquipment;
			},
			getPartsVisibility() {
				const result = {};
				for (const part of PART_NAMES) result[part] = { ...state.partsVisibility[part] };
				return result;
			},
			setPartsVisibility(visibility) {
				for (const part of PART_NAMES) state.partsVisibility[part] = { ...visibility[part] };
			},
			setPartVisibility(part, layer, visible) {
				if (layer === "both") {
					state.partsVisibility[part].inner = visible;
					state.partsVisibility[part].outer = visible;
				} else state.partsVisibility[part][layer] = visible;
			},
			setAmbientLight(intensity) {
				state.ambientLight = Math.max(0, Math.min(1, intensity));
			},
			getAmbientLight() {
				return state.ambientLight;
			},
			setDirectLight(intensity) {
				state.directLight = Math.max(0, Math.min(1, intensity));
			},
			getDirectLight() {
				return state.directLight;
			},
			setSlim(slim) {
				if (state.disposed) return;
				const newVariant = slim ? "slim" : "classic";
				if (newVariant === state.variant) return;
				const currentAnimation = state.animationController.currentAnimation;
				const wasPlaying = state.animationController.isPlaying;
				const wasPaused = state.animationController.isPaused;
				state.variant = newVariant;
				state.skeleton = createPlayerSkeleton(newVariant);
				state.animationController = createAnimationController(state.skeleton);
				state.gazeController.forget();
				if (currentAnimation && wasPlaying) {
					state.animationController.play(currentAnimation);
					if (wasPaused) state.animationController.pause();
				}
				disposeAllPartBuffers(state.partBuffers);
				state.partGeometries = createAllPartGeometries(newVariant);
				state.partBuffers = createAllPartBuffers(state.renderer, state.partGeometries);
				state.boneMatricesDirty = true;
			},
			playAnimation(name, config) {
				state.animationController.play(name, config);
			},
			pauseAnimation() {
				state.animationController.pause();
			},
			resumeAnimation() {
				state.animationController.resume();
			},
			stopAnimation() {
				state.animationController.stop();
				resetSkeleton(state.skeleton);
				state.boneMatricesDirty = true;
			},
			setAnimationSpeed(speed) {
				state.animationController.setSpeed(speed);
			},
			setAnimationAmplitude(amplitude) {
				state.animationController.setAmplitude(amplitude);
			},
			get isPaused() {
				return state.animationController.isPaused;
			},
			setRotation(theta, phi) {
				setOrbitRotation(state.controls, theta, phi);
			},
			getRotation() {
				return getOrbitRotation(state.controls);
			},
			setZoom(zoom) {
				setOrbitDistance(state.controls, zoom);
			},
			getZoom() {
				return getOrbitDistance(state.controls);
			},
			setAutoRotate(enabled) {
				state.controls.autoRotate = enabled;
			},
			setAutoRotateSpeed(speed) {
				state.controls.autoRotateSpeed = speed;
			},
			setEnableRotate(enabled) {
				state.controls.enableRotate = enabled;
			},
			setEnableZoom(enabled) {
				state.controls.enableZoom = enabled;
			},
			setGaze(enabled) {
				if (state.disposed) return;
				state.gazeController.setEnabled(enabled);
				state.boneMatricesDirty = true;
			},
			setGazeOptions(options) {
				state.gazeController.setOptions(options);
			},
			get gazeEnabled() {
				return state.gazeController.enabled;
			},
			resetCamera() {
				resetOrbitControls(state.controls);
			},
			render: doRender,
			startRenderLoop: () => startRenderLoop(state.renderLoop),
			stopRenderLoop: () => stopRenderLoop(state.renderLoop),
			resize(width, height) {
				if (state.disposed) return;
				state.renderer.resize(width, height);
				setCameraAspect(state.camera, width / height);
			},
			screenshot(type = "png", quality = .92) {
				doRender();
				return canvas.toDataURL(`image/${type}`, quality);
			},
			async setPanorama(source) {
				if (state.disposed) return;
				const requestId = ++state.panoramaRequestId;
				if (source === null) {
					const oldRenderer = state.backgroundRenderer;
					state.backgroundRenderer = null;
					oldRenderer?.dispose();
					return;
				}
				const panoramaPlugin = getBackgroundPlugin("panorama");
				if (!panoramaPlugin) {
					console.warn(PANORAMA_WARN);
					return;
				}
				const nextRenderer = panoramaPlugin.createRenderer(state.renderer);
				try {
					await nextRenderer.setSource(source);
				} catch (error) {
					nextRenderer.dispose();
					if (!state.disposed && requestId === state.panoramaRequestId) throw error;
					return;
				}
				if (state.disposed || requestId !== state.panoramaRequestId) {
					nextRenderer.dispose();
					return;
				}
				const oldRenderer = state.backgroundRenderer;
				state.backgroundRenderer = nextRenderer;
				oldRenderer?.dispose();
			},
			dispose() {
				if (state.disposed) return;
				state.disposed = true;
				stopRenderLoop(state.renderLoop);
				state.controls.dispose();
				disposeAllPartBuffers(state.partBuffers);
				for (const r of [
					state.skinPipeline,
					state.overlayPipeline,
					state.capePipeline,
					state.capeVertexBuffer,
					state.capeIndexBuffer,
					state.elytraVertexBuffer,
					state.elytraIndexBuffer,
					state.skinTexture,
					state.capeTexture,
					state.backgroundRenderer,
					state.gazeController
				]) r?.dispose();
				state.renderer.dispose();
			}
		};
		if (options.panorama) viewer.setPanorama(options.panorama).catch((e) => {
			console.warn("Failed to load panorama:", e);
		});
		return viewer;
	} catch (error) {
		rollbackInit();
		throw error;
	}
}

//#endregion
export { createSkinViewer };
//# sourceMappingURL=SkinViewer.js.map