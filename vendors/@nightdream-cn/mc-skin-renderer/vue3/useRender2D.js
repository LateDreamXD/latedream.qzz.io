import { renderAvatar } from "../canvas2d/renderers/avatar.js";
import { renderSkinFront } from "../canvas2d/renderers/front.js";
import { renderSkinBack } from "../canvas2d/renderers/back.js";
import { renderSkinLeftSide, renderSkinRightSide } from "../canvas2d/renderers/side.js";
import { renderSkinIsometric } from "../canvas2d/renderers/isometric.js";
import { renderHalfBody } from "../canvas2d/renderers/half-body.js";
import { renderBigHead } from "../canvas2d/renderers/big-head.js";
import { ref, shallowRef, toValue, watch } from "vue";

//#region src/vue3/useRender2D.ts
/**
* Internal factory that creates a 2D render composable for a specific render function.
*
* The returned composable watches the canvas ref and options, automatically re-rendering
* when either changes.
*/
function createUseRender(renderFn) {
	return function(canvasRef, options) {
		const isRendering = ref(false);
		const error = shallowRef(null);
		async function render() {
			const canvas = toValue(canvasRef);
			if (!canvas) return;
			isRendering.value = true;
			error.value = null;
			try {
				await renderFn(canvas, toValue(options));
			} catch (e) {
				error.value = e instanceof Error ? e : new Error(String(e));
			} finally {
				isRendering.value = false;
			}
		}
		watch(() => [toValue(canvasRef), toValue(options)], () => void render(), { deep: true });
		return {
			render,
			isRendering,
			error
		};
	};
}
/**
* Render a square avatar (head front face) to a canvas element.
*
* @example
* ```ts
* const canvasRef = ref<HTMLCanvasElement | null>(null)
* const { render, isRendering } = useRenderAvatar(canvasRef, () => ({
*   skin: skinUrl.value,
*   scale: 8,
* }))
* ```
*/
const useRenderAvatar = createUseRender(renderAvatar);
/**
* Render a full-body front view to a canvas element.
*/
const useRenderSkinFront = createUseRender(renderSkinFront);
/**
* Render a full-body back view to a canvas element.
*/
const useRenderSkinBack = createUseRender(renderSkinBack);
/**
* Render a full-body right side view to a canvas element.
*/
const useRenderSkinRightSide = createUseRender(renderSkinRightSide);
/**
* Render a full-body left side view to a canvas element.
*/
const useRenderSkinLeftSide = createUseRender(renderSkinLeftSide);
/**
* Render a 2.5D isometric view to a canvas element.
*/
const useRenderSkinIsometric = createUseRender(renderSkinIsometric);
/**
* Render a half-body portrait (head + torso + arms) to a canvas element.
*/
const useRenderHalfBody = createUseRender(renderHalfBody);
/**
* Render a big-head (Q-version) style view to a canvas element.
*/
const useRenderBigHead = createUseRender(renderBigHead);

//#endregion
export { useRenderAvatar, useRenderBigHead, useRenderHalfBody, useRenderSkinBack, useRenderSkinFront, useRenderSkinIsometric, useRenderSkinLeftSide, useRenderSkinRightSide };
//# sourceMappingURL=useRender2D.js.map