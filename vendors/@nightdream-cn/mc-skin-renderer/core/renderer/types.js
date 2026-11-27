//#region src/core/renderer/types.ts
/** Buffer usage hints */
let BufferUsage = /* @__PURE__ */ function(BufferUsage) {
	BufferUsage[BufferUsage["Vertex"] = 1] = "Vertex";
	BufferUsage[BufferUsage["Index"] = 2] = "Index";
	BufferUsage[BufferUsage["Uniform"] = 4] = "Uniform";
	return BufferUsage;
}({});
/** Texture filtering mode */
let TextureFilter = /* @__PURE__ */ function(TextureFilter) {
	TextureFilter["Nearest"] = "nearest";
	TextureFilter["Linear"] = "linear";
	return TextureFilter;
}({});
/** Texture wrapping mode */
let TextureWrap = /* @__PURE__ */ function(TextureWrap) {
	TextureWrap["Repeat"] = "repeat";
	TextureWrap["ClampToEdge"] = "clamp-to-edge";
	TextureWrap["MirrorRepeat"] = "mirror-repeat";
	return TextureWrap;
}({});
/** Vertex attribute format */
let VertexFormat = /* @__PURE__ */ function(VertexFormat) {
	VertexFormat["Float32"] = "float32";
	VertexFormat["Float32x2"] = "float32x2";
	VertexFormat["Float32x3"] = "float32x3";
	VertexFormat["Float32x4"] = "float32x4";
	VertexFormat["Uint8x4"] = "uint8x4";
	VertexFormat["Uint32"] = "uint32";
	return VertexFormat;
}({});
/** Primitive topology */
let PrimitiveTopology = /* @__PURE__ */ function(PrimitiveTopology) {
	PrimitiveTopology["TriangleList"] = "triangle-list";
	PrimitiveTopology["TriangleStrip"] = "triangle-strip";
	PrimitiveTopology["LineList"] = "line-list";
	PrimitiveTopology["LineStrip"] = "line-strip";
	PrimitiveTopology["PointList"] = "point-list";
	return PrimitiveTopology;
}({});
/** Cull mode */
let CullMode = /* @__PURE__ */ function(CullMode) {
	CullMode["None"] = "none";
	CullMode["Front"] = "front";
	CullMode["Back"] = "back";
	return CullMode;
}({});
/** Blend mode presets */
let BlendMode = /* @__PURE__ */ function(BlendMode) {
	BlendMode["None"] = "none";
	BlendMode["Alpha"] = "alpha";
	BlendMode["Additive"] = "additive";
	BlendMode["Multiply"] = "multiply";
	return BlendMode;
}({});
/** Depth compare function */
let DepthCompare = /* @__PURE__ */ function(DepthCompare) {
	DepthCompare["Never"] = "never";
	DepthCompare["Less"] = "less";
	DepthCompare["Equal"] = "equal";
	DepthCompare["LessEqual"] = "less-equal";
	DepthCompare["Greater"] = "greater";
	DepthCompare["NotEqual"] = "not-equal";
	DepthCompare["GreaterEqual"] = "greater-equal";
	DepthCompare["Always"] = "always";
	return DepthCompare;
}({});
/** Check if WebGPU is supported */
function isWebGPUSupported() {
	return typeof navigator !== "undefined" && "gpu" in navigator;
}
/** Check if WebGL2 is supported */
function isWebGL2Supported() {
	try {
		const canvas = document.createElement("canvas");
		return Boolean(canvas.getContext("webgl2"));
	} catch {
		return false;
	}
}
/** Detect best available backend */
function detectBestBackend() {
	if (isWebGPUSupported()) return "webgpu";
	if (isWebGL2Supported()) return "webgl";
	return null;
}

//#endregion
export { BlendMode, BufferUsage, CullMode, DepthCompare, PrimitiveTopology, TextureFilter, TextureWrap, VertexFormat, detectBestBackend, isWebGL2Supported, isWebGPUSupported };
//# sourceMappingURL=types.js.map