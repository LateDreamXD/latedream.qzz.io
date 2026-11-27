//#region src/viewer/RenderLoop.ts
/**
* Create a render loop
*/
function createRenderLoop(onUpdate, onRender) {
	return {
		isRunning: false,
		lastTime: 0,
		frameId: null,
		onUpdate,
		onRender
	};
}
/**
* Start the render loop
*/
function startRenderLoop(loop) {
	if (loop.isRunning) return;
	loop.isRunning = true;
	loop.lastTime = performance.now();
	const tick = (currentTime) => {
		if (!loop.isRunning) return;
		const deltaTime = (currentTime - loop.lastTime) / 1e3;
		loop.lastTime = currentTime;
		const cappedDelta = Math.min(deltaTime, .1);
		loop.onUpdate(cappedDelta);
		loop.onRender();
		loop.frameId = requestAnimationFrame(tick);
	};
	loop.frameId = requestAnimationFrame(tick);
}
/**
* Stop the render loop
*/
function stopRenderLoop(loop) {
	loop.isRunning = false;
	if (loop.frameId !== null) {
		cancelAnimationFrame(loop.frameId);
		loop.frameId = null;
	}
}

//#endregion
export { createRenderLoop, startRenderLoop, stopRenderLoop };
//# sourceMappingURL=RenderLoop.js.map