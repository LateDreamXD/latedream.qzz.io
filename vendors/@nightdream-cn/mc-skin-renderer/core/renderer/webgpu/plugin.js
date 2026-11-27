import { createWebGPURenderer } from "./WebGPURenderer.js";
import { SKIN_SHADER_WGSL_RAW } from "./shaders/raw.js";

//#region src/core/renderer/webgpu/plugin.ts
/**
* Compose WGSL shader with plugin injection points cleaned up.
* WGSL uses a single module with multiple entry points, so we return the same source
* for both vertex and fragment.
*
* Note: Plugin shader injection for WGSL would need to inject code before the
* closing brace of the main functions. This is a placeholder for future extension.
*/
function composeWGSLShader(baseShader) {
	return baseShader;
}
/** WebGPU renderer plugin for registration */
const WebGPURendererPlugin = {
	backend: "webgpu",
	createRenderer: createWebGPURenderer,
	shaders: {
		vertex: SKIN_SHADER_WGSL_RAW,
		fragment: SKIN_SHADER_WGSL_RAW
	},
	getComposedShaders() {
		const composed = composeWGSLShader(SKIN_SHADER_WGSL_RAW);
		return {
			vertex: composed,
			fragment: composed
		};
	}
};

//#endregion
export { WebGPURendererPlugin };
//# sourceMappingURL=plugin.js.map