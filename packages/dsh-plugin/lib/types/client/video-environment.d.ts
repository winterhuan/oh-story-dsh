import type { VideoPreflightStatus } from "../workspace-route.js";
export type VideoPreflight = VideoPreflightStatus;
/** The host-process readiness rows; values never leave the process, only whether each is set. */
export declare function VideoEnvironmentReport({ preflight }: {
    readonly preflight: VideoPreflight;
}): import("react/jsx-runtime").JSX.Element;
export interface VideoEnvironmentProps {
    readonly sessionId: string;
    readonly layout?: "inline" | "details" | undefined;
    readonly calmDiagnostics?: boolean | undefined;
    readonly diagnosticsDefaultOpen?: boolean | undefined;
}
/**
 * Runs the check on mount: the Studio itself mounts only once the creator opens 视频, so the
 * probe never runs for a Session that never looks at video. The route caches it for 30 s.
 */
export declare function VideoEnvironment({ sessionId, layout, calmDiagnostics, diagnosticsDefaultOpen }: VideoEnvironmentProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=video-environment.d.ts.map