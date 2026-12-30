import { type ReactNode } from "react";
/**
 * Official DSH `conversation.hero.frame` HOC layer: renders WelcomeGuide directly inside
 * the standalone blank-home conversation without any `document.body` MutationObserver or portal,
 * keeping DSH's scrollport a direct flex child of `.body`.
 */
export declare function HeroWelcomeFrame({ hero, children }: {
    readonly hero: boolean;
    readonly children?: ReactNode;
}): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=hero-welcome-frame.d.ts.map