import type { ToolExecution } from "@deepseek-ai/dsh-tools";
/**
 * The DSH tool arguments the plugin's hooks read. DSH owns these schemas (`@deepseek-ai/dsh-tool-fs`
 * for write, edit and apply_patch; `@deepseek-ai/dsh-tool-str-replace-editor` for str_replace_editor;
 * `@deepseek-ai/dsh-tool-skill` for skill); a renamed field would silently turn the outline gate, the
 * post-write reminder, the chapter-extractor fence or the shadowed-Skill check into no-ops. `tests/tool-argument-contract.test.ts` checks
 * this table against the default line's installed tool packages and `pnpm typecheck:hosts` against
 * every other line's, so a rename fails the gate instead.
 */
export declare const MUTATION_TOOL_ARGUMENTS: {
    readonly write: {
        readonly path: "file_path";
    };
    readonly edit: {
        readonly path: "file_path";
    };
    /** The whole patch text; target paths come from its `*** Add/Update/Delete File:` and `*** Move to:` lines. */
    readonly apply_patch: {
        readonly patch: "input";
    };
    readonly str_replace_editor: {
        readonly command: "command";
        readonly path: "path";
    };
};
export type MutationToolName = keyof typeof MUTATION_TOOL_ARGUMENTS;
/** The `skill` loader's argument naming the Skill to load. */
export declare const SKILL_TOOL_ARGUMENTS: {
    readonly skill: {
        readonly name: "name";
    };
};
/** str_replace_editor commands that write a file. */
export declare const STR_REPLACE_EDITOR_WRITE_COMMANDS: readonly ["create", "str_replace", "insert"];
/** The read-only str_replace_editor command; every other command counts as a mutation. */
export declare const STR_REPLACE_EDITOR_VIEW_COMMAND = "view";
export declare function isMutationToolName(name: string): name is MutationToolName;
/**
 * The name of the tool a call runs, before any host registry renamed a copy of it. DSH's exec-host
 * `prefix` style offers per-host copies such as `build_write` whose `definition.origin` names the
 * definition they were derived from; name-based checks follow that chain instead of parsing the
 * prefix, whose separator is configurable. Calls without a resolved definition keep `exec.name`.
 */
export declare function baseToolName(exec: Pick<ToolExecution, "name" | "definition">): string;
/** One installed tool's parameter schema as `defineTool` compiled it. */
export interface InstalledToolSchema {
    readonly name: string;
    readonly properties: Readonly<Record<string, {
        readonly enum?: readonly unknown[];
    }>>;
}
/** Contract violations between {@link MUTATION_TOOL_ARGUMENTS} and the installed DSH tool schemas. */
export declare function toolArgumentContractProblems(installed: readonly InstalledToolSchema[]): string[];
//# sourceMappingURL=tool-arguments.d.ts.map