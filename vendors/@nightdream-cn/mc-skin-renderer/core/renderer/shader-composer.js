//#region src/core/renderer/shader-composer.ts
/** Markers for shader injection points */
const MARKERS = {
	VERTEX_DECLARATIONS: "// [PLUGIN_VERTEX_DECLARATIONS]",
	VERTEX_MAIN: "// [PLUGIN_VERTEX_MAIN]",
	FRAGMENT_DECLARATIONS: "// [PLUGIN_FRAGMENT_DECLARATIONS]",
	FRAGMENT_OUTPUT: "// [PLUGIN_FRAGMENT_OUTPUT]"
};
/**
* Compose vertex shader (cleans up markers)
*/
function composeVertexShader(baseShader, _backend) {
	let shader = baseShader;
	shader = shader.replace(MARKERS.VERTEX_DECLARATIONS, "");
	shader = shader.replace(MARKERS.VERTEX_MAIN, "");
	return shader;
}
/**
* Compose fragment shader (cleans up markers)
*/
function composeFragmentShader(baseShader, _backend) {
	let shader = baseShader;
	shader = shader.replace(MARKERS.FRAGMENT_DECLARATIONS, "");
	shader = shader.replace(MARKERS.FRAGMENT_OUTPUT, "");
	return shader;
}

//#endregion
export { composeFragmentShader, composeVertexShader };
//# sourceMappingURL=shader-composer.js.map