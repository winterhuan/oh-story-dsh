import { type WorkbenchMode } from "./file-activity.js";
/**
 * Compact cross-workbench switcher: stays a single ghost trigger (`视频 ▾` / `小说 ▾`)
 * and reveals the four workbenches only on demand.
 */
export declare function WorkbenchModeTabs({ className, current, onSelect, modes }: {
    readonly className: string;
    readonly current: WorkbenchMode;
    readonly onSelect: (mode: WorkbenchMode) => void;
    readonly modes?: readonly WorkbenchMode[] | undefined;
}): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=workbench-mode-tabs.d.ts.map