import type { KeyboardEvent as ReactKeyboardEvent } from "react";
/** Roving-focus keyboard contract shared by every workbench tablist. */
export declare function handleTabKey<T extends string>(event: ReactKeyboardEvent<HTMLButtonElement>, values: readonly T[], current: T, select: (value: T) => void): void;
/**
 * Resolve a canonical `/api/oh-story/*` endpoint relative to `document.baseURI` when running on
 * HTTP(S) so mount-prefix proxies, Electron IPC, and Web Workers work natively, falling back
 * cleanly to a root-relative path in non-HTTP / jsdom environments.
 */
export declare function ohStoryEndpointUrl(path: string): string;
export declare function endpoint(path: string, sessionId: string, file?: string, version?: string): string;
//# sourceMappingURL=workbench-ui.d.ts.map