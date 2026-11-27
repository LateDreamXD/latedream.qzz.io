import { mat4MultiplyMut } from "../../core/math/mat4.js";
import "../../core/math/index.js";
import { BlendMode, BufferUsage, CullMode, DepthCompare, TextureFilter, TextureWrap, VertexFormat } from "../../core/renderer/types.js";
import { loadTexture } from "../../texture/TextureLoader.js";
import { createSkyboxGeometry } from "./SkyboxGeometry.js";
import { PANORAMA_FRAGMENT_SHADER_RAW, PANORAMA_VERTEX_SHADER_RAW } from "./shaders/webgl.raw.js";
import { PANORAMA_WGSL_SHADER_RAW } from "./shaders/webgpu.raw.js";

//#region src/plugins/panorama/PanoramaRenderer.ts
/**
* Get the appropriate shaders based on the renderer backend
*/
function getShaders(renderer) {
	if (renderer.backend === "webgpu") return {
		vertexShader: PANORAMA_WGSL_SHADER_RAW,
		fragmentShader: PANORAMA_WGSL_SHADER_RAW
	};
	return {
		vertexShader: PANORAMA_VERTEX_SHADER_RAW,
		fragmentShader: PANORAMA_FRAGMENT_SHADER_RAW
	};
}
/**
* Create a panorama background renderer
*/
function createPanoramaRenderer(renderer) {
	const skybox = createSkyboxGeometry(2);
	const vertexBuffer = renderer.createBuffer(BufferUsage.Vertex, skybox.vertices);
	const indexBuffer = renderer.createBuffer(BufferUsage.Index, skybox.indices);
	const vertexLayout = {
		stride: 12,
		attributes: [{
			name: "a_position",
			location: 0,
			format: VertexFormat.Float32x3,
			offset: 0
		}]
	};
	const shaders = getShaders(renderer);
	const pipeline = renderer.createPipeline({
		vertexShader: shaders.vertexShader,
		fragmentShader: shaders.fragmentShader,
		vertexLayout,
		cullMode: CullMode.None,
		depthWrite: false,
		depthCompare: DepthCompare.LessEqual,
		blendMode: BlendMode.None
	});
	let panoramaTexture = null;
	const indexCount = skybox.indexCount;
	let disposed = false;
	let sourceRequestId = 0;
	const viewRotation = new Float32Array(16);
	const viewProjection = new Float32Array(16);
	return {
		async setSource(source) {
			if (disposed) return;
			const requestId = ++sourceRequestId;
			const bitmap = await loadTexture(source);
			if (disposed || requestId !== sourceRequestId) {
				if (source !== bitmap) bitmap.close();
				return;
			}
			let nextTexture;
			try {
				nextTexture = await renderer.createTexture(bitmap, {
					wrapU: TextureWrap.Repeat,
					wrapV: TextureWrap.ClampToEdge,
					minFilter: TextureFilter.Linear,
					magFilter: TextureFilter.Linear,
					generateMipmaps: true
				});
			} finally {
				if (source !== bitmap) bitmap.close();
			}
			if (disposed || requestId !== sourceRequestId) {
				nextTexture.dispose();
				return;
			}
			const oldTexture = panoramaTexture;
			panoramaTexture = nextTexture;
			oldTexture?.dispose();
		},
		render(camera) {
			if (!panoramaTexture) return;
			viewRotation.set(camera.viewMatrix);
			viewRotation[12] = 0;
			viewRotation[13] = 0;
			viewRotation[14] = 0;
			mat4MultiplyMut(viewProjection, camera.projectionMatrix, viewRotation);
			renderer.draw({
				pipeline,
				vertexBuffers: [vertexBuffer],
				indexBuffer,
				indexCount,
				bindGroup: {
					uniforms: { u_viewProjectionMatrix: viewProjection },
					textures: { u_panorama: panoramaTexture }
				}
			});
		},
		dispose() {
			if (disposed) return;
			disposed = true;
			sourceRequestId++;
			vertexBuffer.dispose();
			indexBuffer.dispose();
			pipeline.dispose();
			if (panoramaTexture) {
				panoramaTexture.dispose();
				panoramaTexture = null;
			}
		}
	};
}

//#endregion
export { createPanoramaRenderer };
//# sourceMappingURL=PanoramaRenderer.js.map