/**
 * The plugin's routes answer every failure as `{ code: "oh-story/<reason>", message }`
 * (`WorkspaceErrorBody` in `workspace-route.ts`). `code` is stable for decisions; `message` is
 * Chinese text the workbench shows as is.
 */
export interface RouteErrorBody {
    readonly code: string;
    readonly message: string;
}
/** The route error carried by a parsed JSON body, or undefined when the body is not one. */
export declare function routeErrorBody(value: unknown): RouteErrorBody | undefined;
/** A failed workbench request; `code` is the route's `oh-story/<reason>` when the body carried one. */
export declare class WorkspaceRequestError extends Error {
    readonly status: number;
    readonly code?: string | undefined;
    constructor(status: number, message: string, code?: string | undefined);
}
//# sourceMappingURL=request-error.d.ts.map