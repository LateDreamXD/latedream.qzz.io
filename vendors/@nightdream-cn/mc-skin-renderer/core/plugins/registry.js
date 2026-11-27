//#region src/core/plugins/registry.ts
/** Feature plugin registry state */
const featureRegistry = /* @__PURE__ */ new Map();
/**
* Register a feature plugin
* @internal Used by the main `use()` function
*/
function registerFeaturePlugin(plugin) {
	featureRegistry.set(plugin.name, plugin);
}
/**
* Get a registered feature plugin by name
* @internal
*/
function getFeaturePlugin(name) {
	return featureRegistry.get(name);
}
/**
* Get the background plugin if registered
* @internal
*/
function getBackgroundPlugin(name) {
	const plugin = getFeaturePlugin(name);
	return plugin?.type === "background" ? plugin : void 0;
}

//#endregion
export { getBackgroundPlugin, registerFeaturePlugin };
//# sourceMappingURL=registry.js.map