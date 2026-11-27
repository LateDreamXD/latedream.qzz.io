//#region src/canvas2d/draw-to-canvas.ts
/**
* Browser convenience helper to draw ImageData onto an HTMLCanvasElement.
* Resizes the canvas to match the ImageData dimensions.
*/
function drawToCanvas(canvas, data) {
	canvas.width = data.width;
	canvas.height = data.height;
	canvas.getContext("2d").putImageData(data, 0, 0);
}

//#endregion
export { drawToCanvas };
//# sourceMappingURL=draw-to-canvas.js.map