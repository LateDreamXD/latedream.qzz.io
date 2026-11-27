import { Mat4 } from "../math/mat4.js";

//#region src/core/renderer/types.d.ts
/** Supported rendering backends */
type BackendType = "webgpu" | "webgl";
/** Buffer usage hints */
declare enum BufferUsage {
  Vertex = 1,
  Index = 2,
  Uniform = 4
}
/** Texture format */
declare enum TextureFormat {
  RGBA8 = "rgba8unorm",
  RGBA8_SRGB = "rgba8unorm-srgb"
}
/** Texture filtering mode */
declare enum TextureFilter {
  Nearest = "nearest",
  Linear = "linear"
}
/** Texture wrapping mode */
declare enum TextureWrap {
  Repeat = "repeat",
  ClampToEdge = "clamp-to-edge",
  MirrorRepeat = "mirror-repeat"
}
/** Vertex attribute format */
declare enum VertexFormat {
  Float32 = "float32",
  Float32x2 = "float32x2",
  Float32x3 = "float32x3",
  Float32x4 = "float32x4",
  Uint8x4 = "uint8x4",
  Uint32 = "uint32"
}
/** Primitive topology */
declare enum PrimitiveTopology {
  TriangleList = "triangle-list",
  TriangleStrip = "triangle-strip",
  LineList = "line-list",
  LineStrip = "line-strip",
  PointList = "point-list"
}
/** Cull mode */
declare enum CullMode {
  None = "none",
  Front = "front",
  Back = "back"
}
/** Blend mode presets */
declare enum BlendMode {
  None = "none",
  Alpha = "alpha",
  Additive = "additive",
  Multiply = "multiply"
}
/** Depth compare function */
declare enum DepthCompare {
  Never = "never",
  Less = "less",
  Equal = "equal",
  LessEqual = "less-equal",
  Greater = "greater",
  NotEqual = "not-equal",
  GreaterEqual = "greater-equal",
  Always = "always"
}
/** Renderer configuration */
interface RendererOptions {
  canvas: HTMLCanvasElement;
  preferredBackend?: BackendType;
  antialias?: boolean;
  pixelRatio?: number;
  preserveDrawingBuffer?: boolean;
}
/** Texture configuration */
interface TextureOptions {
  format?: TextureFormat;
  minFilter?: TextureFilter;
  magFilter?: TextureFilter;
  wrapU?: TextureWrap;
  wrapV?: TextureWrap;
  generateMipmaps?: boolean;
}
/** Vertex attribute descriptor */
interface VertexAttribute {
  name: string;
  location: number;
  format: VertexFormat;
  offset: number;
}
/** Vertex buffer layout */
interface VertexBufferLayout {
  stride: number;
  attributes: VertexAttribute[];
}
/** Pipeline configuration */
interface PipelineConfig {
  vertexShader: string;
  fragmentShader: string;
  vertexLayout: VertexBufferLayout;
  primitive?: PrimitiveTopology;
  cullMode?: CullMode;
  blendMode?: BlendMode;
  depthWrite?: boolean;
  depthCompare?: DepthCompare;
}
/** Uniform value types */
type UniformValue = number | Float32Array | Mat4 | [number, number] | [number, number, number] | [number, number, number, number];
/** Buffer interface */
interface IBuffer {
  readonly id: number;
  readonly size: number;
  readonly usage: BufferUsage;
  update(data: ArrayBufferView, offset?: number): void;
  dispose(): void;
}
/** Texture interface */
interface ITexture {
  readonly id: number;
  readonly width: number;
  readonly height: number;
  update(source: TexImageSource): void;
  dispose(): void;
}
/** Pipeline interface */
interface IPipeline {
  readonly id: number;
  dispose(): void;
}
/** Bind group for uniforms and textures */
interface BindGroup {
  uniforms: Record<string, UniformValue>;
  textures: Record<string, ITexture>;
}
/** Draw call parameters */
interface DrawParams {
  pipeline: IPipeline;
  vertexBuffers: IBuffer[];
  indexBuffer?: IBuffer;
  indexCount?: number;
  vertexCount?: number;
  instanceCount?: number;
  bindGroup: BindGroup;
}
/** Renderer interface */
interface IRenderer {
  readonly backend: BackendType;
  readonly canvas: HTMLCanvasElement;
  readonly width: number;
  readonly height: number;
  readonly pixelRatio: number;
  createBuffer(usage: BufferUsage, data: ArrayBufferView): IBuffer;
  createTexture(source: TexImageSource, options?: TextureOptions): Promise<ITexture>;
  createPipeline(config: PipelineConfig): IPipeline;
  beginFrame(): void;
  clear(r: number, g: number, b: number, a: number): void;
  draw(params: DrawParams): void;
  endFrame(): void;
  resize(width: number, height: number): void;
  dispose(): void;
}
/** Check if WebGPU is supported */
declare function isWebGPUSupported(): boolean;
/** Check if WebGL2 is supported */
declare function isWebGL2Supported(): boolean;
/** Detect best available backend */
declare function detectBestBackend(): BackendType | null;
//#endregion
export { BackendType, IRenderer, RendererOptions, detectBestBackend, isWebGL2Supported, isWebGPUSupported };
//# sourceMappingURL=types.d.ts.map