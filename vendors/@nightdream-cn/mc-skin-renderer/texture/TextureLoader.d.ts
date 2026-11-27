//#region src/texture/TextureLoader.d.ts
/**
 * Texture loading utilities
 */
/** Texture source types */
type TextureSource = string | Blob | HTMLImageElement | ImageBitmap;
/**
 * Load and process a skin texture
 * Handles old 64x32 format conversion
 */
declare function loadSkinTexture(source: TextureSource): Promise<ImageBitmap>;
/**
 * Load a cape texture
 */
declare function loadCapeTexture(source: TextureSource): Promise<ImageBitmap>;
/**
 * Load an elytra texture (uses cape texture format)
 */
declare function loadElytraTexture(source: TextureSource): Promise<ImageBitmap>;
//#endregion
export { TextureSource, loadCapeTexture, loadElytraTexture, loadSkinTexture };
//# sourceMappingURL=TextureLoader.d.ts.map