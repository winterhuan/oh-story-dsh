import type { IncomingHttpHeaders } from "node:http";
interface WorkspaceTrustRequest {
    readonly headers: IncomingHttpHeaders | Headers;
}
/** Normalize a bare `host[:port]` authority for signing into a game preview token. */
export declare function normalizePreviewAuthority(authority: string | undefined, protocol?: "http:" | "https:"): string | undefined;
/**
 * Authorize a `/oh-story/game-preview/<signed-token>/<path...>` request whose
 * verified HMAC token binds the minting request's normalized `Host` (`boundHost`).
 * Accepts the exact bound authority or a loopback alias on the same port
 * (`127.0.0.1` ↔ `localhost` ↔ `[::1]`) while rejecting third-party origins and
 * DNS-rebound hosts. The bound authority is the one DSH's Connection admitted when it served the
 * authenticated workspace request that minted the token, so this check needs no trust list of its
 * own: `client-connection.trustedHosts` decides which Hosts can mint.
 *
 * Accepted `Origin`s: none (a navigation or no-cors load), `null` (an opaque sandboxed frame), the
 * request's own authority, or a loopback alias on the same port.
 */
export declare function isBoundPreviewAssetRequest(request: WorkspaceTrustRequest, boundHost: string, protocol?: "http:" | "https:"): boolean;
/**
 * True when the request addresses a loopback alias of the bound authority rather than the bound
 * authority itself: `localhost:3080` for a token minted on `127.0.0.1:3080`. That origin differs
 * from the DSH page's, so the preview may keep its own origin there. A remote deployment has no
 * alias, so its previews are never isolated this way.
 */
export declare function isLoopbackAliasRequest(request: WorkspaceTrustRequest, boundHost: string, protocol?: "http:" | "https:"): boolean;
export {};
//# sourceMappingURL=workspace-request-trust.d.ts.map