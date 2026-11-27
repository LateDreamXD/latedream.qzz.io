import { createPanoramaRenderer } from "./PanoramaRenderer.js";

//#region src/plugins/panorama/plugin.ts
/** Panorama plugin instance */
const PanoramaPlugin = {
	type: "background",
	name: "panorama",
	createRenderer: createPanoramaRenderer
};

//#endregion
export { PanoramaPlugin };
//# sourceMappingURL=plugin.js.map