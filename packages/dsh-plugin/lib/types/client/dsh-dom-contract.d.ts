/**
 * The single ledger of every DSH DOM hook the plugin touches: selectors, `data-*` attributes and
 * `--dsh-*` CSS variables that DSH renders, with the DSH source that renders each one on every
 * supported host line. `scripts/check-dsh-boundary.ts` fails `pnpm verify` when such a literal
 * appears anywhere else in the plugin source, its stylesheets or the packaged smoke, so a DSH
 * structure change has exactly one place to be re-verified.
 *
 * The plugin's own stylesheets never name a DSH selector. The workbench bridge tags the few DSH
 * elements it lays out with plugin-owned attributes ({@link OWNED}); `plugin.css` selects those.
 *
 * Line keys: `rc4` = 0.3.0-rc.4. Paths are relative to
 * the DeepSeek Harness repository at the matching `dsh-v<version>` tag.
 */
/** Where one hook is rendered (or documented) on each host line; `null` means the line lacks it. */
export interface DshDomSource {
    readonly rc4: string | null;
    /** Whether DSH documents the hook as a styling or scripting contract (README/docs), not just renders it. */
    readonly documented: boolean;
}
/** One ledger row: the literal exactly as the plugin writes it, and where DSH renders it. */
export interface DshDomHook {
    readonly literal: string;
    readonly kind: "selector" | "attribute" | "css-variable";
    readonly source: DshDomSource;
    /** Only the packaged smoke reads it; the shipped plugin does not. */
    readonly smokeOnly?: true;
}
/** The Conversation body; one per Conversation occurrence (main column or an embedded chat). */
export declare const CONVERSATION_CONTENT = "[data-conversation-content]";
/** The Session id on the Conversation body. Not documented on any line; DSH's own e2e harness reads it. */
export declare const CONVERSATION_SESSION_ATTRIBUTE = "data-conversation-session";
/** `main` or `embedded` on the Conversation body (documented from 0.2.3-alpha.4, absent on 0.2.2-rc.5). */
export declare const CONVERSATION_VARIANT_ATTRIBUTE = "data-conversation-variant";
/** The Conversation body's own scrollport. */
export declare const CONVERSATION_SCROLL = "[data-conversation-scroll]";
/** The renderer's anchor around the `conversation.session` slot: the plugin's portal target. */
export declare const SESSION_SLOT = "[data-slot=\"conversation.session\"]";
/** The sticky Composer seat inside the scrollport. */
export declare const COMPOSER_SEAT = "[data-composer-seat]";
/** Chat's transcript column; step-process groups nest further flows marked as process content. */
export declare const CHAT_FLOW = "[data-chat-flow]";
export declare const STEP_PROCESS_CONTENT = "[data-step-process-content]";
/** Chat's top-level transcript column only. */
export declare const TOP_CHAT_FLOW = "[data-chat-flow]:not([data-step-process-content])";
/** The Composer seat height DSH publishes on the scrollport. */
export declare const COMPOSER_HEIGHT_VARIABLE = "--dsh-composer-height";
/**
 * The end padding DSH gives the scrollport while something beside the transcript asks for room
 * (`ui-conversation/README.md#end-reserve`). The docked Session panel asks for it by default
 * (`dsh.sessionPanel.pinned` defaults to on), which shifts the centred transcript into the start
 * gutter. The workbench replaces that column geometry, so its open scrollport cancels the inset
 * for itself and every descendant (the Chat aside layer reaches back across it). Absent on 0.2.2-rc.5.
 */
export declare const CHAT_END_INSET_VARIABLE = "--dsh-chat-end-inset";
/**
 * The renderer's `<style>` for one `meta().stylesheets` entry: `data-plugin` names the package and
 * `data-path` the stylesheet key (ui-renderer README "module styles", 0.2.3-alpha.4 and later).
 */
export declare const MODULE_STYLE_PLUGIN_ATTRIBUTE = "data-plugin";
export declare const MODULE_STYLE_PATH_ATTRIBUTE = "data-path";
/** Smoke-only hooks: rows and process groups of the transcript, and the first-run onboarding overlay. */
export declare const CHAT_FLOW_KEY = "[data-chat-flow-key]";
export declare const CHAT_RUNNING = "[data-chat-running]";
export declare const STEP_PROCESS = "[data-step-process]";
export declare const ONBOARDING_OVERLAY = "[class*=\"onboardingOverlay\"]";
/** The docked Session panel's probe while it asks the Conversation body for an end reserve (0.2.3-alpha.4+). */
export declare const SESSION_PANEL_RESERVE_PROBE = "[data-session-panel-reserve]";
export declare const DSH_DOM_CONTRACT: readonly DshDomHook[];
/**
 * Plugin-owned attributes the bridge writes on DSH elements it lays out, so the plugin's
 * stylesheets and tests never select DSH structure themselves.
 */
export declare const OWNED: {
    /** On the scrollport while the workbench is mounted beside it. */
    readonly scroller: "data-oh-story-scroller";
    /** On the scrollport while the workbench is open; replaces every ancestor `:has()` rule. */
    readonly open: "data-oh-story-open";
    /** On the `conversation.session` slot anchor the workbench portals into. */
    readonly sessionSlot: "data-oh-story-session-slot";
    /** On the Composer seat while the workbench is open. */
    readonly composer: "data-oh-story-composer";
    /** On Chat's top-level transcript column while the workbench is open. */
    readonly chatFlow: "data-oh-story-chat-flow";
};
/** `[attr]` for a plugin-owned attribute. */
export declare function owned(attribute: (typeof OWNED)[keyof typeof OWNED]): string;
/**
 * Whether this Conversation body is the main occurrence (not an embedded subagent chat),
 * declared by DSH via the documented `data-conversation-variant` attribute.
 */
export declare function isMainConversation(content: Element): boolean;
/** The Session id a Conversation body renders, or `undefined` outside one. */
export declare function conversationSessionOf(element: Element): string | undefined;
/**
 * The `conversation.session` slot anchor inside this Session's main Conversation scrollport.
 * 0.2.2-rc.2 and later wrap the scrollport in the `conversation.hero.frame` slot, so it is a
 * descendant of the body, not a child.
 */
export declare function findSessionSlot(root: ParentNode, sessionId: string): HTMLElement | undefined;
/** The Composer seat that is a direct child of this scrollport. */
export declare function composerSeatOf(scroller: Element): HTMLElement | null;
/** Chat's top-level transcript column inside this scrollport. */
export declare function topChatFlowOf(scroller: Element): HTMLElement | null;
/** Whether an event target sits inside a Composer seat (its shortcuts belong to DSH). */
export declare function insideComposer(target: EventTarget | null): boolean;
/** The `<style>` the renderer installed for one of a package's `meta().stylesheets`, when it did. */
export declare function moduleStylesheet(doc: Document, plugin: string, path: string): HTMLStyleElement | null;
//# sourceMappingURL=dsh-dom-contract.d.ts.map