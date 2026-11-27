import { createWebGLRenderer } from "./WebGLRenderer.js";
import { SKIN_FRAGMENT_SHADER_RAW, SKIN_VERTEX_SHADER_RAW } from "./shaders/raw.js";
import { composeFragmentShader, composeVertexShader } from "../shader-composer.js";

//#region src/core/renderer/webgl/plugin.ts
/** WebGL renderer plugin for registration */
const WebGLRendererPlugin = {
	backend: "webgl",
	createRenderer: createWebGLRenderer,
	shaders: {
		vertex: SKIN_VERTEX_SHADER_RAW,
		fragment: SKIN_FRAGMENT_SHADER_RAW
	},
	getComposedShaders() {
		return {
			vertex: composeVertexShader(SKIN_VERTEX_SHADER_RAW, "webgl"),
			fragment: composeFragmentShader(SKIN_FRAGMENT_SHADER_RAW, "webgl")
		};
	}
};

//#endregion
export { WebGLRendererPlugin };
//# sourceMappingURL=plugin.js.map