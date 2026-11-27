import { PlayerSkeleton } from "../model/types.js";
import { AnimationController } from "./types.js";

//#region src/animation/AnimationController.d.ts
/**
 * Create animation controller
 */
declare function createAnimationController(skeleton: PlayerSkeleton): AnimationController;
/**
 * Update animation controller
 */
declare function updateAnimationController(controller: AnimationController, deltaTime: number): void;
//#endregion
export { createAnimationController, updateAnimationController };
//# sourceMappingURL=AnimationController.d.ts.map