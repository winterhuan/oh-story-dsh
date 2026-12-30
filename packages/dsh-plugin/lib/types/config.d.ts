import type { Volatile } from "@deepseek-ai/cordis";
import z from "@deepseek-ai/schemastery";
/** DSH owns models, providers, presets, permissions, roots, runs, and sessions. */
export interface Config {
    readonly editorMaxBytes: number;
    readonly welcomeGuide: Volatile<boolean>;
}
/** What a profile patch may write; omitted fields take the schema defaults. */
export interface ConfigInput {
    readonly editorMaxBytes?: number | null;
    readonly welcomeGuide?: boolean | null;
}
export declare const Config: z<ConfigInput, Config>;
/** Read the live welcome-guide switch; an unmounted or legacy value keeps the guide on. */
export declare function readWelcomeGuideConfig(value: Volatile<boolean> | undefined): boolean;
//# sourceMappingURL=config.d.ts.map