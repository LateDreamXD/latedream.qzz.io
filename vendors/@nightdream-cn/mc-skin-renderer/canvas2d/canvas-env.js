//#region src/canvas2d/canvas-env.ts
let _createCanvas = null;
/**
* Configure the canvas factory for non-browser environments.
* Must be called before any render function in Node.js.
*
* @example
* ```ts
* import { createCanvas } from '@napi-rs/canvas'
* import { setCreateCanvas } from '@daidr/minecraft-skin-renderer/canvas2d'
* setCreateCanvas((w, h) => createCanvas(w, h) as any)
* ```
*/
function setCreateCanvas(fn) {
	_createCanvas = fn;
}
/**
* Create a blank ImageData. Auto-detects browser environment.
* Falls back to canvas context in Node.js.
* @internal
*/
function createImageData(width, height) {
	if (typeof ImageData !== "undefined") return new ImageData(width, height);
	return createCanvas(1, 1).getContext("2d").createImageData(width, height);
}
/**
* Create a canvas. Auto-detects browser environment.
* Throws in Node.js if setCreateCanvas() was not called.
* @internal
*/
function createCanvas(width, height) {
	if (_createCanvas) return _createCanvas(width, height);
	if (typeof document !== "undefined" && typeof document.createElement === "function") {
		const c = document.createElement("canvas");
		c.width = width;
		c.height = height;
		return c;
	}
	throw new Error("No canvas environment detected. Call setCreateCanvas() with your canvas library before using render functions. Example: setCreateCanvas((w, h) => createCanvas(w, h))");
}

//#endregion
export { createCanvas, createImageData, setCreateCanvas };
//# sourceMappingURL=canvas-env.js.map