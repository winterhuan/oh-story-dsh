/**
 * Media provider credentials and settings (keys, model names, endpoints) through DSH's credential
 * seam (`@deepseek-ai/dsh-credentials`, DSH 0.3.0).
 *
 * The bundled media scripts read plain environment variables (`ARK_API_KEY`, `SEEDANCE_MODEL`, …).
 * DSH's credential service resolves exactly that namespace — a reference is an environment-variable
 * name — layering the harness-home store (`source: "file"`) above the launch environment
 * (`"env"`) and the project and home `.env` files (`dsh-credentials-local`). Resolving through it
 * means a value saved in DSH (from the workbench or from DSH's own model settings under the same
 * name) applies to the next run without a restart, and an exported variable keeps working.
 *
 * When no credential service is mounted the launch environment is the only source, as before.
 * Values never leave the Host: reads report presence and source, and the browser can only write
 * or remove the allowlisted names below.
 */
import type { Context } from "@deepseek-ai/cordis";
/** Video Recap variables the workbench reports: cloud TTS (`tts.py`) and remote ASR (`transcribe.py`). */
export declare const TTS_SETTINGS: readonly ["FISH_API_KEY", "FISH_AUDIO_API_KEY", "FISH_MODEL", "FISH_TTS_MODEL", "FISH_VOICE_ID", "FISH_TTS_URL", "OPENAI_API_KEY", "TTS_API_URL", "TTS_MODEL", "INDEX_TTS_ENDPOINT", "INDEX_TTS_VOICE"];
export declare const ASR_SETTINGS: readonly ["ASR_API_URL", "ASR_API_KEY", "ASR_MODEL"];
export declare const VIDEO_RECAP_SETTINGS: ("FISH_API_KEY" | "FISH_AUDIO_API_KEY" | "FISH_MODEL" | "FISH_TTS_MODEL" | "FISH_VOICE_ID" | "FISH_TTS_URL" | "OPENAI_API_KEY" | "TTS_API_URL" | "TTS_MODEL" | "INDEX_TTS_ENDPOINT" | "INDEX_TTS_VOICE" | "ASR_API_URL" | "ASR_API_KEY" | "ASR_MODEL")[];
/** Every name the workbench may read, write or remove; anything else is refused. */
export declare const MEDIA_SETTING_NAMES: readonly string[];
/** Where a configured value comes from: saved in DSH's store, or an environment layer. */
export type MediaSettingSource = "stored" | "environment";
export interface MediaSettingState {
    readonly configured: boolean;
    /** An unusable endpoint retains its source so a saved override can still be removed. */
    readonly source?: MediaSettingSource;
    /** True for names DSH scrubs from the Agent's shell (`*KEY*`, `*SECRET*`, `*TOKEN*`, `*PASSWORD*`). */
    readonly secret: boolean;
}
export interface MediaSettings {
    /** True if any requested setting can be edited. */
    readonly writable: boolean;
    readonly readOnly?: readonly string[];
    readonly states: Readonly<Record<string, MediaSettingState>>;
    /** Current value of one allowlisted name, for a child process only. */
    readonly resolve: (name: string) => Promise<string | undefined>;
}
export declare function projectAdapterConfig(ctx: Context | undefined, env: NodeJS.ProcessEnv): Promise<boolean>;
/** Remove project-supplied interpreter hooks and other ambient overrides before injecting allowlisted values. */
export declare function mediaChildEnv(ctx: Context | undefined, env: NodeJS.ProcessEnv, values: Record<string, string>): Promise<NodeJS.ProcessEnv>;
/** Describe keys without resolving them. Only endpoints need their actual value for validation. */
export declare function readMediaSettings(ctx: Context | undefined, names?: readonly string[], env?: NodeJS.ProcessEnv): Promise<MediaSettings>;
/** Resolve each value and its source together for this run, independent of cached preflight results. */
export declare function resolveMediaSettings(ctx: Context | undefined, names: readonly string[], env?: NodeJS.ProcessEnv, mode?: "drama" | "tts-auto"): Promise<Record<string, string>>;
export declare class MediaSettingError extends Error {
    readonly status: 400 | 409 | 500;
    readonly code: string;
    constructor(status: 400 | 409 | 500, code: string, message: string);
}
/** Save one allowlisted value in DSH's credential store. */
export declare function saveMediaSetting(ctx: Context | undefined, name: unknown, value: unknown): Promise<void>;
/** Remove one allowlisted value from DSH's credential store; an environment value then applies again. */
export declare function removeMediaSetting(ctx: Context | undefined, name: unknown): Promise<void>;
//# sourceMappingURL=media-credentials.d.ts.map