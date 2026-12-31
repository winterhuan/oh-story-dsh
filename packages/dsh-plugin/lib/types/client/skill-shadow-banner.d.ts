import type { SkillShadowReport } from "../skill-shadowing.js";
/** Read the route body defensively: a malformed or older body shows no banner rather than a broken one. */
export declare function parseSkillShadowReport(value: unknown): SkillShadowReport | undefined;
/**
 * The Session's shadowed plugin Skills, read again whenever the Session stops running (an Agent
 * turn is what usually installs a local copy). A failed read shows nothing: the banner is advice,
 * and the pre-execute check still asks before a shadowed Skill loads.
 */
export declare function useSkillShadows(sessionId: string, sessionRunning: boolean): SkillShadowReport | undefined;
/** One line per shadowed Skill, worded as the pre-execute check's `displayReason`. */
export declare function SkillShadowBanner({ report }: {
    readonly report: SkillShadowReport | undefined;
}): import("react/jsx-runtime").JSX.Element | null;
//# sourceMappingURL=skill-shadow-banner.d.ts.map