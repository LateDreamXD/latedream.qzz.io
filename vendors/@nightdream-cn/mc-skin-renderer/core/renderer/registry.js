import { registerFeaturePlugin } from "../plugins/registry.js";

//#region src/core/renderer/registry.ts
/** Registry state */
const registry = /* @__PURE__ */ new Map();
/**
* Check if a plugin is a renderer plugin
*/
function isRendererPlugin(plugin) {
	return "backend" in plugin && "createRenderer" in plugin;
}
/**
* Register a plugin (renderer or feature plugin)
*
* @example
* ```ts
* import { use } from 'minecraft-skin-renderer'
* import { WebGLRendererPlugin } from 'minecraft-skin-renderer/webgl'
* import { LightingPlugin } from 'minecraft-skin-renderer/lighting'
*
* use(WebGLRendererPlugin)  // Register renderer
* use(LightingPlugin)       // Register feature plugin
* ```
*/
function use(plugin) {
	if (isRendererPlugin(plugin)) registry.set(plugin.backend, plugin);
	else registerFeaturePlugin(plugin);
}
/**
* Get a registered renderer plugin by backend type
* @internal
*/
function getRendererPlugin(backend) {
	return registry.get(backend);
}
/**
* Get all registered backend types
* @internal
*/
function getRegisteredBackends() {
	return Array.from(registry.keys());
}

//#endregion
export { getRegisteredBackends, getRendererPlugin, use };
//# sourceMappingURL=registry.js.map