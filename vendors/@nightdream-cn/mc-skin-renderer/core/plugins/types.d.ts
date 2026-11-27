import { IRenderer } from "../renderer/types.js";
import { Camera } from "../camera/Camera.js";
import { TextureSource } from "../../texture/TextureLoader.js";

//#region src/core/plugins/types.d.ts
/** Plugin type identifiers */
type PluginType = "renderer" | "background";
/** Base plugin interface */
interface BasePlugin {
  /** Plugin type identifier */
  readonly type: PluginType;
  /** Unique plugin name */
  readonly name: string;
}
/** Background renderer interface */
interface BackgroundRenderer {
  /** Set background source (image/panorama URL or data) */
  setSource(source: TextureSource): Promise<void>;
  /** Render the background */
  render(camera: Camera): void;
  /** Clean up resources */
  dispose(): void;
}
/** Background plugin interface */
interface BackgroundPlugin extends BasePlugin {
  readonly type: "background";
  /** Create a background renderer for the given renderer */
  createRenderer(renderer: IRenderer): BackgroundRenderer;
}
/** Union type for all feature plugins (non-renderer) */
type FeaturePlugin = BackgroundPlugin;
//#endregion
export { BackgroundPlugin, FeaturePlugin, PluginType };
//# sourceMappingURL=types.d.ts.map