/**
 * Where the creator is in one document. The preview and the source differ in height, so they share
 * `ratio`; `scrollTop` is the source's exact offset, dropped once the preview has moved on.
 */
export interface ReadingPosition {
    readonly ratio: number;
    readonly scrollTop?: number | undefined;
    readonly selectionStart: number;
    readonly selectionEnd: number;
}
interface ScrollBox {
    readonly scrollTop: number;
    readonly scrollHeight: number;
    readonly clientHeight: number;
}
export declare function scrollRatio(box: ScrollBox): number;
export declare function scrollTopForRatio(box: ScrollBox, ratio: number): number;
/** Record a preview scroll; the one our own restore causes is not a move and keeps the exact source offset. */
export declare function positionAfterPreviewScroll(previous: ReadingPosition | undefined, box: ScrollBox): ReadingPosition;
/** The width text wraps at. Side padding changes with the layout while the box itself keeps its width. */
export declare function textWidth(element: HTMLElement): number;
export {};
//# sourceMappingURL=reading-position.d.ts.map