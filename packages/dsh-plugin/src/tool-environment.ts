import type { ToolDefinition, ToolExecution } from "@deepseek-ai/dsh-tools";

/**
 * DSH 0.2.3-alpha.4 (`environment`) and 0.3.0-rc.1+ (`host`) let a Session run
 * tools on a selected remote execution host. A tool without an `independent`
 * mode runs only locally, and a call aimed at another host is refused as
 * ENVIRONMENT_UNSUPPORTED / HOST_UNSUPPORTED. The plugin's tools spawn a child,
 * read files bundled with the plugin, or return a UI intent, so none of them
 * depends on the target machine: mark them `independent`, as DSH does for its
 * own spawn and skill tools. The fields are set after `defineTool` because the
 * 0.2.2-rc.5 option types do not declare them; older hosts ignore them.
 */
export function independentTool(definition: ToolDefinition): ToolDefinition {
  return Object.assign(definition, {
    environment: "independent" as const,
    host: "independent" as const,
  });
}

/**
 * True when DSH bound this call to a non-local execution host
 * (DSH 0.2.3-alpha.4 `environment` or 0.3.0-rc.1+ `host`). Its file tools then
 * act on that host's files, so host-side checks would judge files other than
 * the ones being written.
 */
export function boundToEnvironment(exec: ToolExecution): boolean {
  const targeted = exec as { readonly host?: unknown; readonly environment?: unknown };
  return targeted.host !== undefined || targeted.environment !== undefined;
}
