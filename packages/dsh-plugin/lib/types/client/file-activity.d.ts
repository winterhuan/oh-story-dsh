import type { ChatSnapshot } from "@deepseek-ai/dsh-client-ui-chat/client";
import type { ConversationTimelineSnapshot, PartialAssistant, RunningToolCall, ToolCallBlock } from "@deepseek-ai/dsh-client-ui-conversation/client";
export type MutationToolName = "write" | "edit" | "str_replace_editor";
export interface FileMutationActivity {
    readonly callId: string;
    readonly name: MutationToolName;
    readonly argsRaw: string;
    readonly stage: "streaming" | "running";
    readonly path: string | undefined;
    readonly operation: "replace-file" | "replace-text" | "insert-text" | undefined;
    readonly oldText: string | undefined;
    readonly newText: string | undefined;
    readonly replaceAll: boolean;
}
interface JsonStringPrefix {
    readonly value: string;
    readonly complete: boolean;
}
export type WorkbenchMode = "story" | "drama" | "game" | "video";
export declare function workbenchLabel(mode: WorkbenchMode): string;
export interface WorkspaceFilePath {
    readonly path: string;
}
/** Oh Story short fiction: one book as three files at the workspace root. */
export declare const SHORT_STORY_FILES: ReadonlySet<string>;
/** Read the latest running Assistant step, including tool-only steps hidden from the Chat list. */
export declare function streamingAssistant(timeline: ConversationTimelineSnapshot): PartialAssistant | null;
/** Read a JSON string even while the model is still streaming its closing quote. */
export declare function jsonStringPrefix(raw: string, key: string): JsonStringPrefix | undefined;
/** A call a finished Assistant step issued that DSH has not settled yet. */
export interface UndispatchedCall {
    readonly callId: string;
    readonly name: string;
    readonly argsRaw: string;
}
/**
 * Calls of the open Turn whose Assistant step has finished streaming but that have no result yet.
 * DSH 0.1.7 hides such a call's tool row until its durable `tool/call` event — through pre-execute
 * hooks and any approval — so it is in neither `partial` nor the running calls, and a call it does
 * list on rc.2 stays `preparing` without arguments. The step's own tool-call block still holds them.
 */
export declare function undispatchedCalls(chat: ChatSnapshot): UndispatchedCall[];
/**
 * The root block of every visible tool-call row, in Chat order.
 *
 * Read from Chat's own rows rather than the `legacy` compatibility slice. On 0.2.2-rc.5,
 * 0.2.3-alpha.4 and 0.3.0-rc.1 alike, the legacy slice is built from every tool-call node
 * (`chat-snapshot-builder.ts`, `case 'tool-call'`), while `order` holds only visible nodes
 * (`orderedVisibleChatNodes` / `isVisibleChatNode`). This reader therefore drops the hidden rows the
 * legacy slice kept: interrupted calls still `preparing` and rows whose state lost its root. Those
 * were stale "running" entries, so dropping them is intended. The Chat publishes no typed reader for
 * a row's payload outside its own package, so the root is read structurally.
 */
export declare function toolCallRoots(chat: ChatSnapshot): ToolCallBlock[];
/** Tool calls still running, in Chat order: the roots that have no result yet. */
export declare function runningToolCalls(chat: ChatSnapshot): RunningToolCall[];
/** Same running calls by identity, so a selector re-renders only when the set changes. */
export declare function sameRunningCalls(left: readonly RunningToolCall[], right: readonly RunningToolCall[]): boolean;
/** Same file mutations as far as the workbench renders them: target, stage and streamed arguments. */
export declare function sameFileMutations(left: readonly FileMutationActivity[], right: readonly FileMutationActivity[]): boolean;
export declare function sameUndispatchedCalls(left: readonly UndispatchedCall[], right: readonly UndispatchedCall[]): boolean;
/** Return every active file mutation in official DSH dispatch order, including nested Code Mode calls. */
export declare function fileMutations(runningCalls: readonly RunningToolCall[], partial?: PartialAssistant | null, undispatched?: readonly UndispatchedCall[]): FileMutationActivity[];
/** Running calls whose settlement may have changed creative files. */
export declare function mutatingCallIds(runningCalls: readonly RunningToolCall[]): ReadonlySet<string>;
/** Latest durable successful mutation, used when a fast call skips the live render window. */
export declare function latestSettledMutation(chat: ChatSnapshot): string | undefined;
/** The Turn that produced {@link latestSettledMutation}, when the Chat still locates it. */
export declare function latestSettledMutationTurn(chat: ChatSnapshot): number | undefined;
/** The last Turn while it is open. A reloaded Session shows history Turns as closed. */
export declare function openTurn(chat: ChatSnapshot): number | undefined;
/** Convert a DSH tool path to the creative-relative path accepted by the narrow route. */
export declare function creativeRelativePath(path: string | undefined, cwd: string | undefined): string | undefined;
export declare function workbenchModeForPath(path: string | undefined): WorkbenchMode | undefined;
/** Human-facing Chinese label for a creative workspace file activity (Video v0.8.0 / Story v0.11.0 / Drama v0.13.0 / Game v0.9.0). */
export declare function fileActivityLabel(path: string | undefined): string | undefined;
/**
 * The workbench to show when a Session first opens a workspace: the current one when it has
 * work, otherwise the first of 小说, 短剧, 游戏, 视频 that does.
 */
export declare function initialWorkbenchMode(current: WorkbenchMode, files: readonly WorkspaceFilePath[], games: readonly unknown[], videos: readonly unknown[]): WorkbenchMode;
/**
 * The workbench that holds work, preferring the current one, or `undefined`
 * while the workspace holds no creative work at all. A blank workspace has no
 * answer yet: the caller keeps waiting instead of settling on the default.
 */
export declare function workbenchWithWork(current: WorkbenchMode, files: readonly WorkspaceFilePath[], games: readonly unknown[], videos: readonly unknown[]): WorkbenchMode | undefined;
/** Choose the first useful document when a creative workbench opens. */
export declare function preferredWorkbenchFile(files: readonly WorkspaceFilePath[], mode: WorkbenchMode): string | undefined;
export interface AdjacentStoryChapters {
    readonly prev?: string | undefined;
    readonly next?: string | undefined;
    readonly index?: number | undefined;
    readonly total?: number | undefined;
}
/**
 * Find the previous and next `.md` chapter inside the same story `正文/` directory
 * (supports both root `正文/` and multi-book `{书名}/正文/`), sorted with Chinese natural order.
 */
export declare function adjacentStoryChapters(files: readonly WorkspaceFilePath[], selected?: string): AdjacentStoryChapters;
/** Project one streamed mutation over its immediate predecessor. */
export declare function previewMutation(activity: FileMutationActivity, base: string): string | undefined;
export {};
//# sourceMappingURL=file-activity.d.ts.map