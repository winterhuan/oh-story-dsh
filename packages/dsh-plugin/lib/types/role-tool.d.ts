import type { Context } from "@deepseek-ai/cordis";
import type { Agent } from "@deepseek-ai/dsh-agent";
import { type ScopeKey } from "@deepseek-ai/dsh-scope";
import type { ContentBlock } from "@deepseek-ai/dsh-llm";
import type { SessionId } from "@deepseek-ai/dsh-session";
import type { SubagentResult } from "@deepseek-ai/dsh-subagent";
import { type ToolDefinition } from "@deepseek-ai/dsh-tools";
import { type OhStoryRoleName } from "./role-provider.js";
export declare const OH_STORY_ROLE_TOOL_NAME = "oh_story_role";
interface RoleStartRequest {
    readonly label: string;
    readonly prompt: ContentBlock[];
    readonly parent: Agent;
    readonly persona: string;
    readonly toolFilter: {
        readonly allow: readonly string[];
    };
    readonly maxDepth: number;
    readonly signal: AbortSignal;
}
interface ManagedRoleSpec extends Pick<RoleStartRequest, "parent" | "prompt" | "maxDepth"> {
    readonly provider: string;
    readonly label: string;
    readonly childId: SessionId;
    readonly signal: AbortSignal;
    readonly delivery: "caller";
}
/** Structural contract for DSH `>=0.2.2-rc.5` managed subagent activation. */
export interface OhStoryRoleSubagents {
    startActivation(spec: ManagedRoleSpec): Promise<{
        readonly childId: SessionId;
        readonly result: Promise<SubagentResult>;
        dispose(): Promise<void>;
    }>;
}
/** The plugin's named logger, as `context.logger("oh-story")` returns it. */
export interface RoleToolLogger {
    warn(format: unknown, ...args: unknown[]): void;
}
/**
 * Per-Agent Role wiring owned by one plugin instance. DSH's extension practice
 * (`dsh-doc/references/practices.md` "Stability", 0.2.2-rc.5 through 0.3.0-rc.1): register per-agent
 * behaviour on `agent.ctx` inside one `agent.ctx.effect()`, so the Agent's disposal removes it, and
 * keep that disposer, keyed by Agent, in the plugin's own effect, because unloading the plugin does
 * not dispose `agent.ctx` registrations by itself. {@link dispose} is that plugin-side release.
 */
export declare class RoleAgents {
    private readonly logger?;
    private readonly configured;
    private readonly reportedFiltered;
    constructor(logger?: RoleToolLogger | undefined);
    /**
     * Filter requested role tools to names `agent` both sees and inherits. DSH's
     * `tools.restrict({ allow })` throws on a name registered only in the Agent's own
     * scope, and accepts names from the global layer or any enclosing scope. DSH Web
     * disables the global fs, search, and shell rows and registers them in the Agent
     * preset's scope, which encloses every Agent bound to it, so the enclosing scope's
     * view (not the global view) decides what the Agent inherits (#167). A listed name
     * the host does not offer is logged once per Role, so a renamed DSH tool does not
     * silently shrink a Role.
     */
    restrictable(tools: {
        get?(name: string, scope?: ScopeKey): unknown;
    } | undefined, agent: Agent | undefined, role: OhStoryRoleName, requested: readonly string[]): readonly string[];
    configure(agent: Agent, role: OhStoryRoleName, persona: string, allow: readonly string[]): void;
    /** Release every live Role's persona and restriction (plugin unload or hot replacement). */
    dispose(): Promise<void>;
}
export declare function roleToolFilter(role: OhStoryRoleName): {
    readonly allow: readonly string[];
};
export interface OhStoryRoleToolOptions {
    /** The plugin instance's Role wiring; a standalone tool keeps its own. */
    readonly roleAgents?: RoleAgents;
    readonly logger?: RoleToolLogger;
}
export declare function createOhStoryRoleTool(subagents?: OhStoryRoleSubagents, loadedPersonas?: ReadonlyMap<OhStoryRoleName, string>, options?: OhStoryRoleToolOptions): Promise<ToolDefinition>;
export declare function registerOhStoryRoleTool(context: Context): Promise<void>;
export {};
//# sourceMappingURL=role-tool.d.ts.map