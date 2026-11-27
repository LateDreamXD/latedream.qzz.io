//#region src/core/renderer/utils.ts
/**
* Shared renderer utilities
*/
/**
* Simple ID generator for renderer resources
* Creates unique sequential IDs for buffers, textures, pipelines, etc.
*/
function createIdGenerator() {
	let nextId = 0;
	return () => nextId++;
}
/** Shared ID generators for renderer resources */
const bufferId = createIdGenerator();
const textureId = createIdGenerator();
const pipelineId = createIdGenerator();

//#endregion
export { bufferId, pipelineId, textureId };
//# sourceMappingURL=utils.js.map