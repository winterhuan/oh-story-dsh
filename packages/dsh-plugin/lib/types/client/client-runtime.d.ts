import { WelcomeGuideController } from "./welcome-guide.js";
import { createWorkbenchModesStore } from "./workbench-settings.js";
/** What one Session's workbench tells the blank-home welcome guide rendered in its Conversation. */
export interface HeroWelcomeEntry {
    readonly suppress: boolean;
    readonly workspaceWelcomeGuide?: boolean | undefined;
    readonly focusChat?: ((prompt: string) => boolean) | undefined;
}
/**
 * Per-Session welcome state. Each Conversation's welcome frame reads only its own Session's entry:
 * one Session (or a second copy of the workbench) suppressing its welcome never hides another's.
 */
export declare class HeroWelcomeRegistry {
    private readonly entries;
    private readonly listeners;
    readonly subscribe: (listener: () => void) => (() => void);
    /** The entry the Session's workbench published, or the neutral entry when it has none. */
    get(sessionId: string | undefined): HeroWelcomeEntry;
    set(sessionId: string, entry: HeroWelcomeEntry): void;
    delete(sessionId: string): void;
    private notify;
}
/**
 * A most-recently-used map that keeps at most `limit` Sessions' entries.
 *
 * DSH 0.1.7 binds session-scoped Store instances to the Session binding's generation and drops
 * them when that generation is released or rebound, which a Session switch is enough to do, and
 * a mounted slot can be handed a fresh instance. The workbench keeps unsaved drafts, production
 * jobs and layout in its Store, so each plugin instance holds one of these and restores it into
 * every fresh Store instance.
 */
export declare class SessionMemoryCache<T> {
    private readonly limit;
    private readonly values;
    constructor(limit: number);
    get(sessionId: string): T | undefined;
    remember(sessionId: string, value: T): void;
}
/** Every piece of client state that outlives one render, created once per `apply`. */
export interface ClientRuntime {
    readonly workbenchModes: ReturnType<typeof createWorkbenchModesStore>;
    readonly welcome: WelcomeGuideController;
    readonly heroWelcome: HeroWelcomeRegistry;
}
export declare function createClientRuntime(): ClientRuntime;
export declare const ClientRuntimeContext: import("react").Context<ClientRuntime | undefined>;
/** The runtime of the `apply` that registered the rendering component. */
export declare function useClientRuntime(): ClientRuntime;
//# sourceMappingURL=client-runtime.d.ts.map