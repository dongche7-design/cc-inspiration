export interface MotionController { destroy(): void }
export interface RevealController extends MotionController { replay(): void; finish(): void }
export interface HeroController extends MotionController { replay(): void }
export interface CycleController extends MotionController { next(): void }
export interface DeckController extends MotionController { readonly value: string; go(value: string, settings?: { instant?: boolean; direction?: number; focus?: boolean }): Promise<boolean> }
export interface LoadController extends MotionController { start(): void; ready(): Promise<void>; waitFor(promise: Promise<unknown>): Promise<void> }
export function reducedMotion(node: HTMLElement): boolean;
export function createReveal(node: HTMLElement, options?: { duration?: number; delay?: number; threshold?: number }): RevealController;
export function createHero(node: HTMLElement): HeroController;
export function createIconCycle(node: HTMLElement, options?: { firstDelay?: number; interval?: number; autoplay?: boolean }): CycleController;
export function createSceneDeck(node: HTMLElement, options?: { value?: string; preset?: 'page' | 'showcase'; duration?: number; controls?: boolean }): DeckController;
export function createLoadGate(node: HTMLElement, options?: { maxWait?: number; exitDuration?: number }): LoadController;
