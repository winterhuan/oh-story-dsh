import type { Context } from "@deepseek-ai/cordis";
import { Config } from "./config.js";
export declare const name = "oh-story";
export declare const inject: string[];
export { Config };
/** Mount only domain contributions into the current DSH process. */
export declare function apply(context: Context, config: Config): Promise<void>;
declare const _default: {
    name: string;
    inject: string[];
    Config: import("@deepseek-ai/schemastery").default<import("./config.js").ConfigInput, Config>;
    apply: typeof apply;
};
export default _default;
//# sourceMappingURL=index.d.ts.map