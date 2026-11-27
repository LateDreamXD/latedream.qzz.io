import { AvatarOptions, BaseRenderOptions, BigHeadOptions, HalfBodyOptions, IsometricOptions, SkinViewOptions } from "../canvas2d/types.js";
import { MaybeRefOrGetter, Ref, ShallowRef } from "vue";

//#region src/vue3/useRender2D.d.ts
/** Type for a 2D render composable function */
type UseRender2DComposable<T extends BaseRenderOptions> = (canvasRef: MaybeRefOrGetter<HTMLCanvasElement | null | undefined>, options: MaybeRefOrGetter<T>) => UseRender2DReturn;
/** Return type for all 2D render composables */
interface UseRender2DReturn {
  /** Manually trigger a render */
  render: () => Promise<void>;
  /** Whether a render is currently in progress */
  isRendering: Ref<boolean>;
  /** Last render error, `null` if none */
  error: ShallowRef<Error | null>;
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
declare const useRenderAvatar: UseRender2DComposable<AvatarOptions>;
/**
 * Render a full-body front view to a canvas element.
 */
declare const useRenderSkinFront: UseRender2DComposable<SkinViewOptions>;
/**
 * Render a full-body back view to a canvas element.
 */
declare const useRenderSkinBack: UseRender2DComposable<SkinViewOptions>;
/**
 * Render a full-body right side view to a canvas element.
 */
declare const useRenderSkinRightSide: UseRender2DComposable<SkinViewOptions>;
/**
 * Render a full-body left side view to a canvas element.
 */
declare const useRenderSkinLeftSide: UseRender2DComposable<SkinViewOptions>;
/**
 * Render a 2.5D isometric view to a canvas element.
 */
declare const useRenderSkinIsometric: UseRender2DComposable<IsometricOptions>;
/**
 * Render a half-body portrait (head + torso + arms) to a canvas element.
 */
declare const useRenderHalfBody: UseRender2DComposable<HalfBodyOptions>;
/**
 * Render a big-head (Q-version) style view to a canvas element.
 */
declare const useRenderBigHead: UseRender2DComposable<BigHeadOptions>;
//#endregion
export { UseRender2DReturn, useRenderAvatar, useRenderBigHead, useRenderHalfBody, useRenderSkinBack, useRenderSkinFront, useRenderSkinIsometric, useRenderSkinLeftSide, useRenderSkinRightSide };
//# sourceMappingURL=useRender2D.d.ts.map