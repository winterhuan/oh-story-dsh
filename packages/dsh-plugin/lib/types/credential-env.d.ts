/** The plugin tool that runs a bundled provider script with the Host's credentials (`media-run-tool.ts`). */
export declare const OH_STORY_MEDIA_RUN_TOOL_NAME = "oh_story_media_run";
/** True when DSH passes the Host's value of `name` into the Agent's shell; false when it scrubs it. */
export declare function visibleToAgentShell(name: string): boolean;
/** Set and non-empty in the Host process environment. */
export declare function presentOnHost(name: string, env?: NodeJS.ProcessEnv): boolean;
/** Replace every forwarded credential value in `text`, so a script that echoes one never puts it in context. */
export declare function redactCredentials(text: string, credentials: Readonly<Record<string, string>>): string;
//# sourceMappingURL=credential-env.d.ts.map