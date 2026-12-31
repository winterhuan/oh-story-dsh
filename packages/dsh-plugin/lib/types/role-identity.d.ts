import type { Session, SessionEvent } from "@deepseek-ai/dsh-session";
import { type OhStoryRoleName } from "./role-provider.js";
/**
 * A child labelled `oh-story:` whose Role the plugin cannot establish: an unknown Role name, or a
 * descriptor DSH's own fold rejects (another format version, or a malformed payload). Such a child
 * gets no persona, and the extractor fence denies its file mutations — the plugin fails closed
 * rather than treating it as an ordinary child.
 */
export declare const UNRECOGNIZED_OH_STORY_ROLE = "unrecognized";
export type OhStoryRoleIdentity = OhStoryRoleName | typeof UNRECOGNIZED_OH_STORY_ROLE;
/** The durable creation label oh_story_role gives every child it starts. */
export declare function ohStoryRoleLabel(role: OhStoryRoleName): string;
/**
 * The Role a child's log declares. DSH's `foldSubagentDescriptor` reads the first
 * `subagent/descriptor` as authoritative and validates it. When the fold yields nothing usable
 * but the raw first descriptor still carries an `oh-story:` label, the child is ours in an
 * unexpected shape and is reported as {@link UNRECOGNIZED_OH_STORY_ROLE}.
 */
export declare function ohStoryRoleFromEvents(events: readonly SessionEvent[]): OhStoryRoleIdentity | undefined;
/**
 * Record the Role of a child whose Session DSH has just stamped with its
 * `subagent/descriptor`. The in-process spawn driver appends that event inside
 * the child's first step, before its first model request, so the identity is
 * known before the child can call any tool.
 */
export declare function observeOhStoryRoleDescriptor(session: Session, event: SessionEvent): void;
/** Record a Role for a child Session the Role tool started itself. */
export declare function markOhStoryRoleSession(session: Session, role: OhStoryRoleName): void;
/**
 * The Oh Story Role running in this Session, if it is an oh_story_role child. A child Session the
 * plugin has not recorded yet — a resumed child, or one whose descriptor arrived before the plugin
 * listened — is folded from its own log on first use, so the answer never depends on when DSH
 * appends the descriptor relative to the plugin's listeners.
 */
export declare function ohStoryRoleOfSession(session: Session | undefined): OhStoryRoleIdentity | undefined;
//# sourceMappingURL=role-identity.d.ts.map