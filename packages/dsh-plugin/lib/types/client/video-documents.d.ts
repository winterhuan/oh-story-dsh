import { type MutableRefObject } from "react";
import type { GameDocumentEditor } from "./game-documents.js";
import { type VideoProject } from "./video-workspace-model.js";
export interface ReadablePlanItem {
    readonly label: string;
    readonly text: string;
    readonly compact: boolean;
}
export declare function readableJson(content: string): readonly ReadablePlanItem[];
/** Where narration `row` sits in a raw timeline.json, so 改稿 can select it; undefined when it has no text there. */
export declare function timelineNarrationRange(content: string, row: number): readonly [start: number, end: number] | undefined;
export declare function VideoDocuments({ project, editor, editRow, onChat, fileReadError, onRetryRead, resolveImageSrc, justSaved }: {
    readonly project: VideoProject;
    readonly editor: GameDocumentEditor;
    /** Narration row 改稿 was pressed on; focused once its text box is on screen, then cleared. */
    readonly editRow?: MutableRefObject<number | undefined> | undefined;
    readonly onChat: (prompt: string) => void;
    readonly fileReadError?: string | null | undefined;
    readonly onRetryRead?: (() => void) | undefined;
    readonly resolveImageSrc?: ((src: string, basePath?: string) => string | undefined) | undefined;
    readonly justSaved?: boolean | undefined;
}): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=video-documents.d.ts.map