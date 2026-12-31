import type { Context } from "@deepseek-ai/cordis";
import type { SubprocessRuntime } from "@deepseek-ai/dsh-subprocess";
import { type PreToolDecision, type ToolDefinition, type ToolExecution } from "@deepseek-ai/dsh-tools";
import { OH_STORY_MEDIA_RUN_TOOL_NAME } from "./credential-env.js";
import { type PythonFloor } from "./host-python.js";
export { OH_STORY_MEDIA_RUN_TOOL_NAME };
export interface MediaRunScript {
    readonly id: string;
    /** Path below the Skill-set root. */
    readonly path: string;
    readonly root: () => string;
    readonly python: PythonFloor;
    readonly credentials: readonly string[];
}
export declare const MEDIA_RUN_SCRIPTS: readonly MediaRunScript[];
/**
 * The argument list the script actually receives. Drama runs are limited to the adapter-calling
 * subcommands and always use the plugin's adapter config (the creator's own config when
 * `OH_STORY_DRAMA_ADAPTER_CONFIG` names one): a model-chosen config is an argv that would run with
 * the credentials, so any other path is refused.
 */
export declare function mediaRunArguments(script: MediaRunScript, args: readonly string[], env?: NodeJS.ProcessEnv): string[];
/** Windows searches cwd before PATH for helpers such as ffmpeg. Run in the installed Skill
 * directory and anchor all file arguments to the Session, including transcribe's positional input. */
export declare function windowsVideoArguments(args: readonly string[], cwd: string): string[];
export interface MediaRunResult {
    readonly script: string;
    /** Absent when the process ended on a signal. */
    readonly exitCode?: number;
    readonly signal?: string;
    readonly stdout: string;
    readonly stderr: string;
    /** Credential names forwarded into the child (never their values). */
    readonly forwarded: string[];
}
export declare function createOhStoryMediaRunTool(subprocess: () => SubprocessRuntime, env?: () => NodeJS.ProcessEnv, scripts?: readonly MediaRunScript[]): ToolDefinition;
/**
 * Escalate every call to an approval unless the Session runs with full access: the script runs
 * outside the shell sandbox with credentials, exactly what DSH's bash asks about. `ask` is part of
 * `PreToolDecision` on all three lines; a `never` approval policy turns it into a rejection, as it
 * does for bash.
 */
export declare function createMediaRunApproval(): (exec: ToolExecution, next: () => Promise<PreToolDecision>) => Promise<PreToolDecision>;
/** Register the tool and its approval while DSH's subprocess service is composed. */
export declare function registerOhStoryMediaRunTool(context: Context): void;
//# sourceMappingURL=media-run-tool.d.ts.map