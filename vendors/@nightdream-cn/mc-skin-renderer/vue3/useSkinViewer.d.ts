import { UseSkinViewerOptions, UseSkinViewerReturn } from "./types.js";
import { MaybeRefOrGetter } from "vue";

//#region src/vue3/useSkinViewer.d.ts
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
declare function useSkinViewer(options?: MaybeRefOrGetter<UseSkinViewerOptions>): UseSkinViewerReturn;
//#endregion
export { useSkinViewer };
//# sourceMappingURL=useSkinViewer.d.ts.map