export interface WorkbenchSelectOption {
    readonly value: string;
    readonly label: string;
    readonly disabled?: boolean | undefined;
}
export interface WorkbenchSelectGroup {
    readonly label: string;
    readonly options: readonly WorkbenchSelectOption[];
}
export interface WorkbenchSelectAction {
    readonly value?: string | undefined;
    readonly label: string;
    readonly onSelect: () => void;
}
export interface WorkbenchSelectProps {
    readonly className?: string | undefined;
    readonly ariaLabel: string;
    readonly title?: string | undefined;
    readonly value: string;
    readonly placeholder?: string | undefined;
    readonly disabled?: boolean | undefined;
    readonly options?: readonly WorkbenchSelectOption[] | undefined;
    readonly groups?: readonly WorkbenchSelectGroup[] | undefined;
    readonly trailingAction?: WorkbenchSelectAction | undefined;
    readonly onChange: (value: string) => void;
}
/**
 * DSH-native popover select replacing browser-native `<select>` in toolbars.
 * Renders a `role="combobox"` trigger with a `12px`-radius `role="listbox"` popover,
 * checkmark on the active item, full keyboard navigation, and click-outside/Escape dismissal.
 */
export declare function WorkbenchSelect({ className, ariaLabel, title, value, placeholder, disabled, options, groups, trailingAction, onChange }: WorkbenchSelectProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=workbench-select.d.ts.map