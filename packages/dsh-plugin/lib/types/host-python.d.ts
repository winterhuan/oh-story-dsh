import type { SubprocessRuntime } from "@deepseek-ai/dsh-subprocess";
/** Run one probe command and return its combined output, or `undefined` when it cannot run or fails. */
export type CommandProbe = (command: string, args: readonly string[]) => Promise<string | undefined>;
export interface PythonProbe {
    readonly ok: boolean;
    readonly version?: string | undefined;
    readonly minimum: string;
}
/** A Python version floor as `[major, minor]`. */
export type PythonFloor = readonly [major: number, minor: number];
/** Every bundled Drama script declares `MINIMUM_PYTHON = (3, 9)`. */
export declare const DRAMA_PYTHON: PythonFloor;
/** video-recap-skills documents Python 3.10 or newer. */
export declare const VIDEO_PYTHON: PythonFloor;
/** Probe with Node's `execFile`: the fallback for a Host composed without DSH's subprocess service. */
export declare function commandOutput(command: string, args: readonly string[]): Promise<string | undefined>;
/**
 * Probe through DSH's `ctx.subprocess`, the seam DSH's own tools spawn through: the child gets DSH's
 * scrubbed environment and managed process range, so the probe sees what DSH's children see. The
 * service and its spawn contract are identical on 0.2.2-rc.5, 0.2.3-alpha.4 and 0.3.0-rc.1.
 */
export declare function subprocessCommandOutput(subprocess: SubprocessRuntime, cwd?: string): CommandProbe;
/** The probe a Host plugin context should use: DSH's subprocess service when composed, else `execFile`. */
export declare function hostCommandProbe(subprocess: SubprocessRuntime | undefined): CommandProbe;
/** Each upstream Skill set has its own floor, so the caller names the one it runs. */
export declare function pythonVersion(value: string | undefined, floor: PythonFloor): PythonProbe;
/**
 * The interpreter the host will run upstream scripts with. The first command
 * that meets the version floor wins; an interpreter that answers but is too old
 * is reported only when nothing better exists, so `python3` at 3.9 does not hide
 * `python` at 3.12. The command is written into the adapter config's argv, so
 * this is the same choice everywhere the plugin starts Python.
 */
export declare function hostPython(floor: PythonFloor, probe?: CommandProbe, platform?: NodeJS.Platform): Promise<{
    readonly command: string;
    readonly probe: PythonProbe;
}>;
/** Windows runners search the Session cwd before PATH for bare executable names. Restrict
 * media probes, scripts and generated adapter commands to absolute host PATH entries. */
export declare function mediaPythonPaths(name: string, searchPath: string, platform: NodeJS.Platform): string[];
export declare function mediaPython(floor: PythonFloor, probe: CommandProbe): Promise<{
    command: string | undefined;
    probe: PythonProbe;
}>;
//# sourceMappingURL=host-python.d.ts.map