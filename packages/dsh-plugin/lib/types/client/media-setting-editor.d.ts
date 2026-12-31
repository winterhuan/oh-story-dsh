import type { MediaSettingState } from "../media-credentials.js";
export declare function useMediaSettingsRefresh(refresh: () => void, settings: Readonly<Record<string, MediaSettingState>> | undefined): void;
export declare function MediaSettingsHelp({ writable }: {
    readonly writable: boolean;
}): import("react/jsx-runtime").JSX.Element;
export declare function MediaSettingEditor({ name, state, writable, label, note }: {
    readonly name: string;
    readonly state: MediaSettingState;
    readonly writable: boolean;
    readonly label?: string;
    readonly note?: string;
}): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=media-setting-editor.d.ts.map