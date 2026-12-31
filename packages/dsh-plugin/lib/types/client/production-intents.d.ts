import type { ChatSnapshot } from "@deepseek-ai/dsh-client-ui-chat/client";
import { type ValidatedProductionIntent } from "../production-intent.js";
export interface SettledProductionIntent {
    readonly callId: string;
    readonly intent: ValidatedProductionIntent;
}
/** Replay durable successful Agent UI intents in official DSH Chat order. */
export declare function settledProductionIntents(chat: ChatSnapshot): SettledProductionIntent[];
/** A settled call's intent never changes, so the same call ids in the same order are the same list. */
export declare function sameSettledProductionIntents(left: readonly SettledProductionIntent[], right: readonly SettledProductionIntent[]): boolean;
//# sourceMappingURL=production-intents.d.ts.map