import { type SkillProvider } from "@deepseek-ai/dsh-skill";
/**
 * Skills whose upstream body targets another host (a Dashboard, CDP, platform deployment, bundled
 * scrapers) and is replaced in DSH. Each entry publishes its own catalog description, because DSH
 * routes on the name and description alone (tool-skill README "What the model gets"): the upstream
 * description would promise what the replacement body refuses. `tests/skill-provider.test.ts` pins
 * the upstream SKILL.md files these replace, so an upstream change fails the gate until reviewed.
 */
interface DshNativeSkill {
    readonly description: string;
    readonly body: string;
}
export declare const DSH_NATIVE_SKILLS: Readonly<Partial<Record<string, DshNativeSkill>>>;
interface ParsedSkill {
    readonly name: string;
    readonly description: string;
    readonly content: string;
    readonly userInvocable: boolean;
}
/** Parse a bundled SKILL.md: YAML frontmatter (as DSH's own skill providers parse it) plus the body. */
export declare function parseBundledSkill(source: string): ParsedSkill;
/** The catalog description DSH publishes: the plugin's own for a replaced Skill, else upstream's. */
export declare function dshSkillDescription(name: string, upstream: string): string;
export declare function dshSkillContent(name: string, content: string): string;
export declare function defaultBundledSkillRoot(): string;
export declare function defaultDramaSkillRoot(): string;
export declare function defaultNovelToGameSkillRoot(): string;
/** Called once per listing for a bundled SKILL.md the provider skipped, with the reason. */
export type SkippedSkillReporter = (path: string, error: unknown) => void;
export interface BundledSkillProviderOptions {
    /** Report a skipped SKILL.md (the plugin logs it); the rest of the catalog still publishes. */
    readonly onSkip?: SkippedSkillReporter;
}
export declare function createOhStorySkillProvider(skillRoot?: string, options?: BundledSkillProviderOptions): SkillProvider;
export declare function dshDramaSkillContent(name: string, content: string, skillRoot?: string): string;
export declare function createDramaSkillProvider(skillRoot?: string, options?: BundledSkillProviderOptions): SkillProvider;
export declare function dshNovelToGameSkillContent(_name: string, content: string): string;
export declare function createNovelToGameSkillProvider(skillRoot?: string, options?: BundledSkillProviderOptions): SkillProvider;
export declare function defaultVideoRecapSkillRoot(): string;
export declare function dshVideoRecapSkillContent(_name: string, content: string): string;
export declare function createVideoRecapSkillProvider(skillRoot?: string, options?: BundledSkillProviderOptions): SkillProvider;
export {};
//# sourceMappingURL=skill-provider.d.ts.map