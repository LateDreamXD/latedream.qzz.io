import { getRendererPlugin } from "../core/renderer/registry.js";
import { BlendMode, BufferUsage, CullMode, DepthCompare, VertexFormat } from "../core/renderer/types.js";
import { BoneIndex, PART_NAMES, VERTEX_STRIDE } from "../model/types.js";
import { getSkinUV } from "../model/uv/SkinUV.js";
import { createBoxGeometry, createCapeBoxGeometry, mergeGeometries } from "../model/geometry/BoxGeometry.js";
import { getCapeUV, getElytraUV } from "../model/uv/CapeUV.js";

//#region src/viewer/ResourceManager.ts
/** Shared vertex layout for all skin pipelines */
const SKIN_VERTEX_LAYOUT = {
	stride: VERTEX_STRIDE * 4,
	attributes: [
		{
			name: "a_position",
			location: 0,
			format: VertexFormat.Float32x3,
			offset: 0
		},
		{
			name: "a_uv",
			location: 1,
			format: VertexFormat.Float32x2,
			offset: 12
		},
		{
			name: "a_normal",
			location: 2,
			format: VertexFormat.Float32x3,
			offset: 20
		},
		{
			name: "a_boneIndex",
			location: 3,
			format: VertexFormat.Float32,
			offset: 32
		}
	]
};
/**
* Create geometry for all parts (separated by part and layer)
*/
function createAllPartGeometries(variant) {
	const uvMap = getSkinUV(variant);
	const armWidth = variant === "slim" ? 3 : 4;
	return {
		head: {
			inner: createBoxGeometry([
				8,
				8,
				8
			], uvMap.head.inner, BoneIndex.Head, [
				0,
				4,
				0
			]),
			outer: createBoxGeometry([
				8,
				8,
				8
			], uvMap.head.outer, BoneIndex.HeadOverlay, [
				0,
				4,
				0
			], .5)
		},
		body: {
			inner: createBoxGeometry([
				8,
				12,
				4
			], uvMap.body.inner, BoneIndex.Body, [
				0,
				-6,
				0
			]),
			outer: createBoxGeometry([
				8,
				12,
				4
			], uvMap.body.outer, BoneIndex.BodyOverlay, [
				0,
				-6,
				0
			], .25)
		},
		rightArm: {
			inner: createBoxGeometry([
				armWidth,
				12,
				4
			], uvMap.rightArm.inner, BoneIndex.RightArm, [
				0,
				-6,
				0
			]),
			outer: createBoxGeometry([
				armWidth,
				12,
				4
			], uvMap.rightArm.outer, BoneIndex.RightArmOverlay, [
				0,
				-6,
				0
			], .25)
		},
		leftArm: {
			inner: createBoxGeometry([
				armWidth,
				12,
				4
			], uvMap.leftArm.inner, BoneIndex.LeftArm, [
				0,
				-6,
				0
			]),
			outer: createBoxGeometry([
				armWidth,
				12,
				4
			], uvMap.leftArm.outer, BoneIndex.LeftArmOverlay, [
				0,
				-6,
				0
			], .25)
		},
		rightLeg: {
			inner: createBoxGeometry([
				4,
				12,
				4
			], uvMap.rightLeg.inner, BoneIndex.RightLeg, [
				0,
				-6,
				0
			]),
			outer: createBoxGeometry([
				4,
				12,
				4
			], uvMap.rightLeg.outer, BoneIndex.RightLegOverlay, [
				0,
				-6,
				0
			], .25)
		},
		leftLeg: {
			inner: createBoxGeometry([
				4,
				12,
				4
			], uvMap.leftLeg.inner, BoneIndex.LeftLeg, [
				0,
				-6,
				0
			]),
			outer: createBoxGeometry([
				4,
				12,
				4
			], uvMap.leftLeg.outer, BoneIndex.LeftLegOverlay, [
				0,
				-6,
				0
			], .25)
		}
	};
}
/**
* Create GPU buffers for a part geometry
*/
function createPartBuffers(renderer, geometry) {
	return {
		innerVertexBuffer: renderer.createBuffer(BufferUsage.Vertex, geometry.inner.vertices),
		innerIndexBuffer: renderer.createBuffer(BufferUsage.Index, geometry.inner.indices),
		outerVertexBuffer: renderer.createBuffer(BufferUsage.Vertex, geometry.outer.vertices),
		outerIndexBuffer: renderer.createBuffer(BufferUsage.Index, geometry.outer.indices),
		innerIndexCount: geometry.inner.indexCount,
		outerIndexCount: geometry.outer.indexCount
	};
}
/**
* Create GPU buffers for all parts
*/
function createAllPartBuffers(renderer, geometries) {
	const result = {};
	for (const part of PART_NAMES) result[part] = createPartBuffers(renderer, geometries[part]);
	return result;
}
/**
* Dispose all part buffers
*/
function disposeAllPartBuffers(buffers) {
	for (const part of PART_NAMES) {
		const b = buffers[part];
		b.innerVertexBuffer.dispose();
		b.innerIndexBuffer.dispose();
		b.outerVertexBuffer.dispose();
		b.outerIndexBuffer.dispose();
	}
}
/**
* Create cape geometry
*/
function createCapeGeometry() {
	return createCapeBoxGeometry([
		10,
		16,
		1
	], getCapeUV(), BoneIndex.Cape, [
		0,
		-8,
		-.5
	]);
}
/**
* Create elytra geometry (both wings merged)
*/
function createElytraGeometry() {
	const elytraUV = getElytraUV();
	return mergeGeometries([createCapeBoxGeometry([
		12,
		22,
		4
	], elytraUV, BoneIndex.LeftWing, [
		-5,
		-10,
		-1
	], false), createCapeBoxGeometry([
		12,
		22,
		4
	], elytraUV, BoneIndex.RightWing, [
		-5,
		-10,
		-1
	], true)]);
}
/**
* Create all pipelines for skin rendering
*/
function createPipelines(renderer) {
	const activePlugin = getRendererPlugin(renderer.backend);
	const shaders = activePlugin.getComposedShaders?.() ?? activePlugin.shaders;
	const vertexShader = shaders.vertex;
	const fragmentShader = shaders.fragment;
	return {
		skinPipeline: renderer.createPipeline({
			vertexShader,
			fragmentShader,
			vertexLayout: SKIN_VERTEX_LAYOUT,
			cullMode: CullMode.Back,
			blendMode: BlendMode.Alpha,
			depthWrite: true,
			depthCompare: DepthCompare.Less
		}),
		overlayPipeline: renderer.createPipeline({
			vertexShader,
			fragmentShader,
			vertexLayout: SKIN_VERTEX_LAYOUT,
			cullMode: CullMode.None,
			blendMode: BlendMode.Alpha,
			depthWrite: true,
			depthCompare: DepthCompare.Less
		}),
		capePipeline: renderer.createPipeline({
			vertexShader,
			fragmentShader,
			vertexLayout: SKIN_VERTEX_LAYOUT,
			cullMode: CullMode.None,
			blendMode: BlendMode.Alpha,
			depthWrite: true,
			depthCompare: DepthCompare.Less
		})
	};
}

//#endregion
export { SKIN_VERTEX_LAYOUT, createAllPartBuffers, createAllPartGeometries, createCapeGeometry, createElytraGeometry, createPartBuffers, createPipelines, disposeAllPartBuffers };
//# sourceMappingURL=ResourceManager.js.map