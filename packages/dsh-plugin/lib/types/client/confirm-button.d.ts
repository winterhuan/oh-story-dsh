/**
 * Non-blocking inline two-step confirmation for destructive creator actions
 * (such as overwriting or discarding an unsaved draft).
 */
export declare function ConfirmButton({ label, confirmLabel, onConfirm, disabled, className, title }: {
    readonly label: string;
    readonly confirmLabel: string;
    readonly onConfirm: () => void;
    readonly disabled?: boolean | undefined;
    readonly className?: string | undefined;
    readonly title?: string | undefined;
}): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=confirm-button.d.ts.map