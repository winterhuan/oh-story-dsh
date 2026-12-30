import type { Agent } from "@deepseek-ai/dsh-agent";
import type { SkillCatalogSnapshot, SkillProvider, SkillViewOptions } from "@deepseek-ai/dsh-skill";
import type { PreToolDecision, ToolExecution } from "@deepseek-ai/dsh-tools";
/**
 * A Skill name the plugin publishes that a nearer DSH skill layer answers instead.
 *
 * DSH's skill registry merges the global layer with the viewing Agent's scope chain, and the
 * nearest layer's entry wins a duplicate name outright; rank only orders duplicates inside one layer
 * (`SkillRegistry.collectFresh` on 0.2.2-rc.5, 0.2.3-alpha.4 and 0.3.0-rc.1). The plugin registers
 * its providers globally, while DSH Web's Agent presets mount `dsh-skill-filesystem` in their own
 * layer, which reads the project's `.dsh/skills` and `.agents/skills` and the user's `~/.dsh/skills`
 * and `~/.agents/skills`. A copy of `story` there (Oh Story's own story-setup installs one for other
 * hosts) therefore replaces the DSH-adapted Skill for every Agent of that preset.
 *
 * This is the `GET /api/oh-story/skill-shadows?sessionId=<id>` response item the workbench renders as
 * a banner: `name` is shadowed, `path` (when the winning provider gives one) is the winning Skill file,
 * `target` is what to rename or remove — the Skill's folder for a `<name>/SKILL.md` Skill, the file
 * itself for a single-file `<name>.md` Skill (dsh-skill-filesystem discovers both) — and `source` is
 * DSH's discovery source (such as `project-agents` or `user-agents`).
 */
export interface SkillShadow {
    readonly name: string;
    readonly provider: string;
    readonly source: string;
    readonly path?: string;
    readonly target?: string;
}
/** `GET /api/oh-story/skill-shadows` body. `complete: false` means DSH's discovery was partial. */
export interface SkillShadowReport {
    readonly shadows: readonly SkillShadow[];
    readonly complete: boolean;
}
/** The part of DSH's skill registry the check reads; identical on every supported line. */
export interface SkillCatalogReader {
    snapshot(options?: SkillViewOptions): Promise<SkillCatalogSnapshot>;
}
/** The plugin's named logger, as `context.logger("oh-story")` returns it. */
export interface PluginLogger {
    warn(format: unknown, ...args: unknown[]): void;
}
/** The plugin's own Skill providers and the names they publish. */
export declare class PublishedSkills {
    private readonly providers;
    private names;
    private readonly providerNames;
    constructor(providers: readonly SkillProvider[]);
    ownsProvider(name: string): boolean;
    /** Every name the bundled providers publish. The bundled files never change while DSH runs. */
    skillNames(): Promise<ReadonlySet<string>>;
}
/**
 * The plugin-published names that another provider answers for `agent` in `cwd`. Host checks only:
 * a Session bound to a non-local execution host reads its project Skills on that host.
 */
export declare function skillShadows(skills: SkillCatalogReader, published: PublishedSkills, agent: Agent, cwd: string, signal?: AbortSignal): Promise<SkillShadowReport>;
/**
 * `tools/pre-execute` for DSH's `skill` loader: when the model loads a plugin-published name that a
 * nearer layer shadows, escalate an allowed call to `ask`, naming the winning copy. `ask` (with
 * `reason` and `displayReason`) is part of `PreToolDecision` on 0.2.2-rc.5, 0.2.3-alpha.4 and
 * 0.3.0-rc.1, and it lets the user still choose their own copy; `tools/pre-execute` has no
 * additional-context channel on any line. A call another listener denies stays denied.
 */
export declare function createSkillShadowCheck(skills: SkillCatalogReader, published: PublishedSkills, logger?: PluginLogger): (exec: ToolExecution, next: () => Promise<PreToolDecision>) => Promise<PreToolDecision>;
//# sourceMappingURL=skill-shadowing.d.ts.map