import type { Context } from "@deepseek-ai/cordis";
import type { Agent } from "@deepseek-ai/dsh-agent";
import { type DramaAdapterStatus } from "./drama-adapters.js";
import { type CommandProbe, type PythonProbe } from "./host-python.js";
import { type MediaSettingState } from "./media-credentials.js";
import type { SkillShadowReport } from "./skill-shadowing.js";
import { type VideoProjectSummary } from "./video-project.js";
interface MediaPreflight {
    readonly writable: boolean;
    readonly readOnly?: readonly string[];
    readonly settings: Readonly<Record<string, MediaSettingState>>;
}
export interface WorkspaceRouteOptions {
    readonly maxBytes: number;
    readonly welcomeGuide?: () => boolean;
    /** Optional override for signed game-preview tokens (defaults to a per-mount random 32-byte key). */
    readonly previewTokenSecret?: Uint8Array;
    /** Plugin-published Skills a nearer DSH skill layer shadows for the Session's Agent (`skill-shadowing.ts`). */
    readonly skillShadows?: (agent: Agent, cwd: string, signal?: AbortSignal) => Promise<SkillShadowReport>;
}
/** Host-process capability probe for Video Recap 0.8.0 (local-first; zero MiMo dependencies). */
export interface VideoPreflightStatus extends MediaPreflight {
    readonly python: PythonProbe;
    readonly ffmpeg: {
        readonly ok: boolean;
        readonly subtitles: boolean;
    };
    readonly ffprobe: {
        readonly ok: boolean;
    };
    readonly tts: {
        readonly local: {
            readonly ok: boolean;
            readonly engine?: "say" | "espeak-ng" | "espeak" | undefined;
        };
        readonly fish: boolean;
        /** Matches upstream `tts.py --engine auto`: true when both `OPENAI_API_KEY` and `TTS_API_URL` are set. */
        readonly openai: boolean;
        /** True when `OPENAI_API_KEY` is set (usable via explicit `--engine openai`). */
        readonly openaiApiKey?: boolean | undefined;
        /** Matches upstream `tts.py`: true when `INDEX_TTS_ENDPOINT` is a valid `http(s)` URL without `@`. */
        readonly indexTts: boolean;
        /** True when `INDEX_TTS_VOICE` is also configured in host env (optional when passed via `--voice`). */
        readonly indexTtsVoice?: boolean | undefined;
    };
    readonly asr: {
        readonly localWhisper: {
            readonly ok: boolean;
            readonly cli?: "whisper" | "faster-whisper" | "mlx_whisper" | "whisper-cli" | undefined;
        };
        readonly remote: boolean;
    };
    /** Credentials set on the Host that DSH scrubs from the Agent's shell; only `oh_story_media_run` forwards them. */
    readonly hostOnlyKeys: readonly string[];
}
/**
 * Host-process view of short-drama production: which bundled media adapters
 * have their environment set, and where the adapter config the Agent passes to
 * `production_tool.py run` lives. Values never leave the process.
 */
export interface DramaPreflightSummary extends MediaPreflight {
    readonly python: PythonProbe;
    readonly adapterConfig: {
        readonly path: string;
        readonly generated: boolean;
        readonly ok: boolean;
    };
    readonly adapters: readonly DramaAdapterStatus[];
}
export interface WorkspaceFile {
    readonly path: string;
    readonly bytes: number;
    readonly version: string;
    readonly kind: "text" | "media";
    readonly mimeType?: string | undefined;
}
export interface GameProjectSummary {
    readonly id: string;
    readonly root: string;
    readonly title: string;
    readonly previewReady: boolean;
    readonly previewUrl?: string | undefined;
    readonly previewVersion: string;
}
export interface WorkspacePayload {
    readonly cwd: string;
    readonly files: readonly WorkspaceFile[];
    readonly truncated: boolean;
    readonly games: readonly GameProjectSummary[];
    readonly videos: readonly VideoProjectSummary[];
    readonly metadataErrors: readonly string[];
    readonly welcomeGuide: boolean;
}
export interface PreviewTokenPayload {
    readonly sessionId: string;
    readonly root: string;
    /**
     * Normalized `Host` (`host[:port]`) of the authenticated workbench request that minted the token.
     * DSH's own Connection admitted that request, so a preview request addressed to this authority
     * (or its loopback alias) inherits DSH's Host decision instead of re-deciding it.
     */
    readonly host: string;
    /** Expiry unix timestamp in seconds. */
    readonly exp: number;
}
/** Shape posted by the injected game preview HTML bridge via `window.parent.postMessage`. */
export interface GamePreviewErrorMessage {
    readonly type: "oh-story:game-preview-error";
    readonly message: string;
    readonly filename?: string | undefined;
    readonly lineno?: number | undefined;
    readonly colno?: number | undefined;
}
/**
 * A refusal the workbench can act on. Every JSON error body is `{ code: "oh-story/<reason>", message }`:
 * `code` is stable for programs, `message` is Chinese text the workbench may show as is.
 */
export declare class WorkspaceHttpError extends Error {
    readonly status: number;
    readonly code: string;
    constructor(status: number, reason: string, message: string);
}
/** The JSON body of every error response of the plugin's routes. */
export interface WorkspaceErrorBody {
    readonly code: string;
    readonly message: string;
}
export declare function createPreviewTokenSecret(): Buffer;
/** Reset the cached workbench stylesheet (for recovery and unit tests). */
/**
 * Mint an HMAC-SHA256 signed capability token bound to `{ sessionId, root, host, exp }`. A token is
 * always bound to the minting Host; without a usable Host there is no preview URL.
 * By default `exp` is quantized to 12-hour buckets (yielding 12–24 hour validity) so periodic
 * workspace polls keep a stable `previewUrl` and active game iframes never rotate or 401 mid-play.
 */
export declare function mintPreviewToken(secret: Uint8Array, input: {
    readonly sessionId: string;
    readonly root: string;
    readonly host: string;
    readonly exp?: number | undefined;
}, nowMs?: number): string;
/** Verify a signed preview capability token with constant-time HMAC comparison and expiry check. */
export declare function verifyPreviewToken(tokenValue: string, secret: Uint8Array, nowMs?: number): PreviewTokenPayload;
/**
 * Pure, testable Video Recap 0.8.0 host capability probe.
 * Probes local必需 tools (Python 3.10+, ffmpeg+libass, ffprobe) plus optional
 * offline/cloud TTS and local Whisper / remote ASR backends.
 */
export declare function probeVideoPreflight(options?: {
    readonly context?: Context;
    readonly env?: NodeJS.ProcessEnv;
    readonly platform?: NodeJS.Platform;
    readonly probeCommand?: CommandProbe;
    readonly isFile?: (path: string) => Promise<boolean>;
}): Promise<VideoPreflightStatus>;
export interface ByteRange {
    readonly start: number;
    readonly end: number;
}
/**
 * RFC 9110 14.2: a Range this server cannot parse or does not support is ignored (`undefined`, full
 * 200 response); only a well-formed but unsatisfiable range earns a 416 (`null`).
 */
export declare function parseByteRange(value: string | undefined, size: number): ByteRange | undefined | null;
export declare function assertCreativePath(path: string, kind: "text" | "media"): void;
export declare function mediaMimeTypeForPath(path: string): string | undefined;
/**
 * The HTTP status for a failed `agent` lookup. DSH Web's session controller rejects with a
 * `RemoteError` whose `code` names the cause (`packages/api/session-controller/src/agent.ts`, the
 * same codes on 0.2.2-rc.5, 0.2.3-alpha.4 and 0.3.0-rc.1); the class is recognised by its
 * `isDSHRemoteError` brand, so the plugin needs no value import of DSH's protocol package.
 */
export declare function lookupFailure(error: unknown): WorkspaceHttpError;
export declare function gameRoot(path: string): boolean;
/**
 * The game's name from its brief's first heading, e.g. `# PRODUCT_BRIEF — 《雪夜渡》` → `雪夜渡`.
 * The Studio adds its own 书名号 and separators, so neither the file label nor the work's
 * 书名号 belong in the name.
 */
export declare function gameProjectTitle(content: string | undefined, fallback: string): string;
export declare function previewContentType(path: string): string;
/**
 * Inject a tiny read-only runtime error bridge immediately after the opening `<head>`
 * tag (falling back to after `<!doctype ...>` or start of HTML) so even synchronous
 * `<head>` module script and stylesheet failures are captured by the parent Game Studio.
 */
export declare function injectGamePreviewErrorBridge(html: string): string;
/**
 * Emitted for EVERY preview response, not just HTML. previewContentType serves .svg as
 * image/svg+xml — an active document type — so a game that self-navigates its frame to a scripted
 * SVG would otherwise land in a document with no policy at all, while the iframe sandbox flags
 * (which do persist across that navigation) still grant it script execution. The `sandbox`
 * directive makes each response self-confining regardless of the iframe attribute.
 */
export declare function previewContentSecurityPolicy(assets: string, isolated: boolean): string;
/**
 * Mount the Oh Story editor API:
 * - All non-game JSON/media endpoints register on DSH `connection.fetch.register`
 *   under `/api/oh-story/*` (inheriting DSH's connection auth, remote login, reverse proxies,
 *   Electron IPC, and `client-connection.trustedHosts` natively).
 * - `/oh-story/game-preview/<token>/<path>` stays on `webServer.register` because
 *   opaque-origin sandboxed game iframes cannot send auth cookies and instead carry a
 *   short-lived Host-bound HMAC token.
 */
export declare function registerWorkspaceRoute(context: Context, options: WorkspaceRouteOptions): void;
export {};
//# sourceMappingURL=workspace-route.d.ts.map