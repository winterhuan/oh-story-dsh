import type { MediaSettingState } from "./media-credentials.js";
/**
 * Drama Skills generates no media by itself and neither does DeepSeek: every
 * image, video, speech, or music result comes from a provider adapter that
 * `short-drama-produce` runs through `production_tool.py run --adapter-config`.
 * Upstream deliberately leaves that config file and its credentials outside
 * every project. This module names the bundled adapters (five as of Drama
 * Skills 0.7.1, one per `provider_adapters.py` choice), registers them for the
 * current DSH host so the Agent has a file to pass, and reports which host
 * environment variables are present — never their values — and which of them
 * DSH hides from the Agent's shell (`credential-env.ts`).
 */
/** Upstream job modalities with a bundled adapter; `tts` is spoken dialogue (MiniMax Speech). */
export type DramaAdapterModality = "image" | "video" | "tts" | "music";
export interface DramaAdapterSpec {
    /** Adapter id used both in the config file and in a job's `adapter` field. */
    readonly name: string;
    readonly label: string;
    readonly modality: DramaAdapterModality;
    /** Host environment variables the bundled adapter refuses to run without. */
    readonly requiredEnv: readonly string[];
    readonly optionalEnv: readonly string[];
    readonly timeoutSeconds: number;
    /** Provider reference shipped with the Skill, relative to the drama skill root. */
    readonly reference: string;
    /** Section heading in the consolidated `builtin-providers.md` reference. */
    readonly referenceHeading: string;
}
export interface DramaAdapterOptionalEnvStatus {
    readonly name: string;
    readonly label: string;
    readonly configured: boolean;
    readonly note: string;
}
export interface DramaAdapterStatus {
    readonly name: string;
    readonly label: string;
    readonly modality: DramaAdapterModality;
    /** The variables the adapter refuses to run without, in display order. */
    readonly requiredEnv: readonly string[];
    /** Every required variable resolves (DSH credential store or launch environment). */
    readonly configured: boolean;
    readonly missing: readonly string[];
    /**
     * Required variables the Agent's shell never sees — secrets DSH scrubs from it, and anything saved
     * only in DSH's credential store — so only `oh_story_media_run` forwards them.
     */
    readonly hostOnly: readonly string[];
    readonly optionalEnv?: readonly DramaAdapterOptionalEnvStatus[];
}
export interface DramaAdapterConfigLocation {
    readonly path: string;
    /** True when the plugin writes the file; false when the creator points at their own. */
    readonly generated: boolean;
}
/** Point at a creator-owned adapter config instead of the generated one. */
export declare const DRAMA_ADAPTER_CONFIG_ENV = "OH_STORY_DRAMA_ADAPTER_CONFIG";
export declare const DRAMA_ADAPTERS: readonly DramaAdapterSpec[];
/** Backward-compatible upstream provider CLI aliases (Drama Skills 0.13.0 keeps `gpt-image-2` for `openai-image`). */
export declare const DRAMA_ADAPTER_ALIASES: Readonly<Record<string, string>>;
export declare function defaultAdapterConfigRoot(env?: NodeJS.ProcessEnv, platform?: NodeJS.Platform): string;
/**
 * The generated file is keyed by the skill root so two DSH profiles running
 * different plugin installs never overwrite each other's registration.
 */
export declare function dramaAdapterConfigPath(skillRoot: string, env?: NodeJS.ProcessEnv, temporaryRoot?: string): DramaAdapterConfigLocation;
/** The upstream adapter-config document: argv commands and timeouts only, never credentials. */
export declare function dramaAdapterConfigDocument(skillRoot: string, python?: string): {
    readonly adapters: Record<string, {
        readonly command: readonly string[];
        readonly timeout_seconds: number;
    }>;
};
/**
 * Register the bundled adapters for this host. A creator-owned config is left
 * untouched and only checked for existence.
 */
export declare function ensureDramaAdapterConfig(skillRoot: string, options?: {
    readonly python?: string;
    readonly env?: NodeJS.ProcessEnv;
    readonly temporaryRoot?: string;
}): Promise<DramaAdapterConfigLocation & {
    readonly ok: boolean;
}>;
/**
 * Every variable a bundled adapter reads. `oh_story_media_run` resolves each one through DSH's
 * credential service and hands it to the child: secrets because DSH scrubs them from the shell,
 * and the rest because a value saved only in DSH's store is not in the process environment.
 */
export declare const DRAMA_ADAPTER_CREDENTIALS: readonly string[];
/** Presence in the launch environment only, for a Host without DSH's credential service. */
export declare function environmentSettingStates(env?: NodeJS.ProcessEnv): Record<string, MediaSettingState>;
/** Presence only: a variable counts as configured when it resolves to a non-empty value. */
export declare function dramaAdapterStatuses(states?: Readonly<Record<string, MediaSettingState>>): DramaAdapterStatus[];
/** One line per adapter for Skill text: `gpt-image-2 (image: OPENAI_API_KEY)`. */
export declare function dramaAdapterSummary(): string;
//# sourceMappingURL=drama-adapters.d.ts.map