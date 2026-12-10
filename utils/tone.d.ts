/**
 * The five tones every component with a tone or status shares.
 * `fail`: something already went wrong. `danger`: an action that cannot be undone, about to happen.
 * `warning`: worth attention, nothing broken yet. `success`: done. `info`: neutral news.
 */
export declare const tones: readonly ["info", "success", "warning", "fail", "danger"];
export type Tone = (typeof tones)[number];
/** A tone, or the old name `error`, which still works and means `fail`. */
export type ToneInput = Tone
/** @deprecated Use `fail`. */
 | "error";
/** Maps the deprecated `error` to `fail`. */
export declare function resolveTone<T extends string>(tone: T | "error"): Exclude<T, "error"> | "fail";
export declare const TONE_PREFIX: Record<Tone, string | null>;
/** `fail` interrupts (role alert); every other tone waits its turn (role status). */
export declare const toneRole: (tone: Tone) => "alert" | "status";
