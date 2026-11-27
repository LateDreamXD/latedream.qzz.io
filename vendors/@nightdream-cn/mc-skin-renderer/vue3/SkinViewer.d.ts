import { SkinViewerEmits, UseSkinViewerOptions } from "./types.js";
import { DefineComponent } from "vue";

//#region src/vue3/SkinViewer.d.ts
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
declare const SkinViewer: DefineComponent<UseSkinViewerOptions, {}, {}, {}, {}, {}, {}, SkinViewerEmits>;
//#endregion
export { SkinViewer };
//# sourceMappingURL=SkinViewer.d.ts.map