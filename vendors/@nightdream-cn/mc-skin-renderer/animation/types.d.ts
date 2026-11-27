import { Vec3 } from "../core/math/vec3.js";
import { Quat } from "../core/math/quat.js";
import { BoneIndex, PlayerSkeleton } from "../model/types.js";

//#region src/animation/types.d.ts
/** Easing function type */
type EasingFunction = (t: number) => number;
/** Animation keyframe */
interface Keyframe {
  time: number;
  rotation?: Quat;
  position?: Vec3;
  easing?: EasingFunction;
}
/** Animation track for a single bone */
interface AnimationTrack {
  boneIndex: BoneIndex;
  keyframes: Keyframe[];
}
/** Animation definition */
interface Animation {
  name: string;
  duration: number;
  loop: boolean;
  tracks: AnimationTrack[];
}
/** Animation playback configuration */
interface AnimationConfig {
  speed?: number;
  amplitude?: number;
}
/** Animation controller interface */
interface AnimationController {
  readonly isPlaying: boolean;
  readonly isPaused: boolean;
  readonly isFinished: boolean;
  readonly currentAnimation: string | null;
  readonly progress: number;
  play(name: string, config?: AnimationConfig): void;
  pause(): void;
  resume(): void;
  stop(): void;
  setSpeed(speed: number): void;
  setAmplitude(amplitude: number): void;
  skeleton: PlayerSkeleton;
}
/** Register an animation */
declare function registerAnimation(animation: Animation): void;
/** Get animation by name */
declare function getAnimation(name: string): Animation | undefined;
/** Get all registered animation names */
declare function getRegisteredAnimations(): string[];
//#endregion
export { Animation, AnimationConfig, AnimationController, EasingFunction, getAnimation, getRegisteredAnimations, registerAnimation };
//# sourceMappingURL=types.d.ts.map