import { BackendType, IRenderer, RendererOptions } from "./types.js";
import { FeaturePlugin } from "../plugins/types.js";

//#region src/core/renderer/registry.d.ts
/** Renderer factory function type */
type RendererFactory = (options: RendererOptions) => IRenderer | Promise<IRenderer>;
/** Shader sources for a renderer backend */
interface ShaderSources {
  vertex: string;
  fragment: string;
}
/** Renderer plugin definition */
interface RendererPlugin {
  /** Type identifier - always 'renderer' for renderer plugins */
  readonly type?: "renderer";
  /** Backend type identifier */
  backend: BackendType;
  /** Factory function to create the renderer */
  createRenderer: RendererFactory;
  /** Shader sources for this backend (static or dynamic via function) */
  shaders: ShaderSources;
  /**
   * Get composed shaders with plugin chunks injected.
   * If not provided, shaders are used as-is.
   */
  getComposedShaders?(): ShaderSources;
}
/** Union type for all plugins that can be registered with use() */
type AnyRegistrablePlugin = RendererPlugin | FeaturePlugin;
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
declare function use(plugin: AnyRegistrablePlugin): void;
//#endregion
export { AnyRegistrablePlugin, RendererPlugin, ShaderSources, use };
//# sourceMappingURL=registry.d.ts.map