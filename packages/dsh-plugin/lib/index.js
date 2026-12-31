import { createRequire as __ohStoryCreateRequire } from "node:module";
const require = __ohStoryCreateRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target2) => (target2 = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target2, "default", { value: mod, enumerable: true }) : target2,
  mod
));

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/identity.js
var require_identity = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/identity.js"(exports) {
    "use strict";
    var ALIAS = /* @__PURE__ */ Symbol.for("yaml.alias");
    var DOC = /* @__PURE__ */ Symbol.for("yaml.document");
    var MAP = /* @__PURE__ */ Symbol.for("yaml.map");
    var PAIR = /* @__PURE__ */ Symbol.for("yaml.pair");
    var SCALAR = /* @__PURE__ */ Symbol.for("yaml.scalar");
    var SEQ = /* @__PURE__ */ Symbol.for("yaml.seq");
    var NODE_TYPE = /* @__PURE__ */ Symbol.for("yaml.node.type");
    var isAlias = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === ALIAS;
    var isDocument = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === DOC;
    var isMap = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === MAP;
    var isPair = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === PAIR;
    var isScalar = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SCALAR;
    var isSeq = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SEQ;
    function isCollection(node) {
      if (node && typeof node === "object")
        switch (node[NODE_TYPE]) {
          case MAP:
          case SEQ:
            return true;
        }
      return false;
    }
    function isNode(node) {
      if (node && typeof node === "object")
        switch (node[NODE_TYPE]) {
          case ALIAS:
          case MAP:
          case SCALAR:
          case SEQ:
            return true;
        }
      return false;
    }
    var hasAnchor = (node) => (isScalar(node) || isCollection(node)) && !!node.anchor;
    exports.ALIAS = ALIAS;
    exports.DOC = DOC;
    exports.MAP = MAP;
    exports.NODE_TYPE = NODE_TYPE;
    exports.PAIR = PAIR;
    exports.SCALAR = SCALAR;
    exports.SEQ = SEQ;
    exports.hasAnchor = hasAnchor;
    exports.isAlias = isAlias;
    exports.isCollection = isCollection;
    exports.isDocument = isDocument;
    exports.isMap = isMap;
    exports.isNode = isNode;
    exports.isPair = isPair;
    exports.isScalar = isScalar;
    exports.isSeq = isSeq;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/visit.js
var require_visit = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/visit.js"(exports) {
    "use strict";
    var identity = require_identity();
    var BREAK = /* @__PURE__ */ Symbol("break visit");
    var SKIP = /* @__PURE__ */ Symbol("skip children");
    var REMOVE = /* @__PURE__ */ Symbol("remove node");
    function visit(node, visitor) {
      const visitor_ = initVisitor(visitor);
      if (identity.isDocument(node)) {
        const cd = visit_(null, node.contents, visitor_, Object.freeze([node]));
        if (cd === REMOVE)
          node.contents = null;
      } else
        visit_(null, node, visitor_, Object.freeze([]));
    }
    visit.BREAK = BREAK;
    visit.SKIP = SKIP;
    visit.REMOVE = REMOVE;
    function visit_(key, node, visitor, path) {
      const ctrl = callVisitor(key, node, visitor, path);
      if (identity.isNode(ctrl) || identity.isPair(ctrl)) {
        replaceNode(key, path, ctrl);
        return visit_(key, ctrl, visitor, path);
      }
      if (typeof ctrl !== "symbol") {
        if (identity.isCollection(node)) {
          path = Object.freeze(path.concat(node));
          for (let i = 0; i < node.items.length; ++i) {
            const ci = visit_(i, node.items[i], visitor, path);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              node.items.splice(i, 1);
              i -= 1;
            }
          }
        } else if (identity.isPair(node)) {
          path = Object.freeze(path.concat(node));
          const ck = visit_("key", node.key, visitor, path);
          if (ck === BREAK)
            return BREAK;
          else if (ck === REMOVE)
            node.key = null;
          const cv = visit_("value", node.value, visitor, path);
          if (cv === BREAK)
            return BREAK;
          else if (cv === REMOVE)
            node.value = null;
        }
      }
      return ctrl;
    }
    async function visitAsync(node, visitor) {
      const visitor_ = initVisitor(visitor);
      if (identity.isDocument(node)) {
        const cd = await visitAsync_(null, node.contents, visitor_, Object.freeze([node]));
        if (cd === REMOVE)
          node.contents = null;
      } else
        await visitAsync_(null, node, visitor_, Object.freeze([]));
    }
    visitAsync.BREAK = BREAK;
    visitAsync.SKIP = SKIP;
    visitAsync.REMOVE = REMOVE;
    async function visitAsync_(key, node, visitor, path) {
      const ctrl = await callVisitor(key, node, visitor, path);
      if (identity.isNode(ctrl) || identity.isPair(ctrl)) {
        replaceNode(key, path, ctrl);
        return visitAsync_(key, ctrl, visitor, path);
      }
      if (typeof ctrl !== "symbol") {
        if (identity.isCollection(node)) {
          path = Object.freeze(path.concat(node));
          for (let i = 0; i < node.items.length; ++i) {
            const ci = await visitAsync_(i, node.items[i], visitor, path);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              node.items.splice(i, 1);
              i -= 1;
            }
          }
        } else if (identity.isPair(node)) {
          path = Object.freeze(path.concat(node));
          const ck = await visitAsync_("key", node.key, visitor, path);
          if (ck === BREAK)
            return BREAK;
          else if (ck === REMOVE)
            node.key = null;
          const cv = await visitAsync_("value", node.value, visitor, path);
          if (cv === BREAK)
            return BREAK;
          else if (cv === REMOVE)
            node.value = null;
        }
      }
      return ctrl;
    }
    function initVisitor(visitor) {
      if (typeof visitor === "object" && (visitor.Collection || visitor.Node || visitor.Value)) {
        return Object.assign({
          Alias: visitor.Node,
          Map: visitor.Node,
          Scalar: visitor.Node,
          Seq: visitor.Node
        }, visitor.Value && {
          Map: visitor.Value,
          Scalar: visitor.Value,
          Seq: visitor.Value
        }, visitor.Collection && {
          Map: visitor.Collection,
          Seq: visitor.Collection
        }, visitor);
      }
      return visitor;
    }
    function callVisitor(key, node, visitor, path) {
      if (typeof visitor === "function")
        return visitor(key, node, path);
      if (identity.isMap(node))
        return visitor.Map?.(key, node, path);
      if (identity.isSeq(node))
        return visitor.Seq?.(key, node, path);
      if (identity.isPair(node))
        return visitor.Pair?.(key, node, path);
      if (identity.isScalar(node))
        return visitor.Scalar?.(key, node, path);
      if (identity.isAlias(node))
        return visitor.Alias?.(key, node, path);
      return void 0;
    }
    function replaceNode(key, path, node) {
      const parent = path[path.length - 1];
      if (identity.isCollection(parent)) {
        parent.items[key] = node;
      } else if (identity.isPair(parent)) {
        if (key === "key")
          parent.key = node;
        else
          parent.value = node;
      } else if (identity.isDocument(parent)) {
        parent.contents = node;
      } else {
        const pt = identity.isAlias(parent) ? "alias" : "scalar";
        throw new Error(`Cannot replace node with ${pt} parent`);
      }
    }
    exports.visit = visit;
    exports.visitAsync = visitAsync;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/doc/directives.js
var require_directives = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/doc/directives.js"(exports) {
    "use strict";
    var identity = require_identity();
    var visit = require_visit();
    var escapeChars = {
      "!": "%21",
      ",": "%2C",
      "[": "%5B",
      "]": "%5D",
      "{": "%7B",
      "}": "%7D"
    };
    var escapeTagName = (tn) => tn.replace(/[!,[\]{}]/g, (ch) => escapeChars[ch]);
    var Directives = class _Directives {
      constructor(yaml, tags) {
        this.docStart = null;
        this.docEnd = false;
        this.yaml = Object.assign({}, _Directives.defaultYaml, yaml);
        this.tags = Object.assign({}, _Directives.defaultTags, tags);
      }
      clone() {
        const copy = new _Directives(this.yaml, this.tags);
        copy.docStart = this.docStart;
        return copy;
      }
      /**
       * During parsing, get a Directives instance for the current document and
       * update the stream state according to the current version's spec.
       */
      atDocument() {
        const res = new _Directives(this.yaml, this.tags);
        switch (this.yaml.version) {
          case "1.1":
            this.atNextDocument = true;
            break;
          case "1.2":
            this.atNextDocument = false;
            this.yaml = {
              explicit: _Directives.defaultYaml.explicit,
              version: "1.2"
            };
            this.tags = Object.assign({}, _Directives.defaultTags);
            break;
        }
        return res;
      }
      /**
       * @param onError - May be called even if the action was successful
       * @returns `true` on success
       */
      add(line, onError) {
        if (this.atNextDocument) {
          this.yaml = { explicit: _Directives.defaultYaml.explicit, version: "1.1" };
          this.tags = Object.assign({}, _Directives.defaultTags);
          this.atNextDocument = false;
        }
        const parts = line.trim().split(/[ \t]+/);
        const name2 = parts.shift();
        switch (name2) {
          case "%TAG": {
            if (parts.length !== 2) {
              onError(0, "%TAG directive should contain exactly two parts");
              if (parts.length < 2)
                return false;
            }
            const [handle, prefix] = parts;
            this.tags[handle] = prefix;
            return true;
          }
          case "%YAML": {
            this.yaml.explicit = true;
            if (parts.length !== 1) {
              onError(0, "%YAML directive should contain exactly one part");
              return false;
            }
            const [version] = parts;
            if (version === "1.1" || version === "1.2") {
              this.yaml.version = version;
              return true;
            } else {
              const isValid = /^\d+\.\d+$/.test(version);
              onError(6, `Unsupported YAML version ${version}`, isValid);
              return false;
            }
          }
          default:
            onError(0, `Unknown directive ${name2}`, true);
            return false;
        }
      }
      /**
       * Resolves a tag, matching handles to those defined in %TAG directives.
       *
       * @returns Resolved tag, which may also be the non-specific tag `'!'` or a
       *   `'!local'` tag, or `null` if unresolvable.
       */
      tagName(source, onError) {
        if (source === "!")
          return "!";
        if (source[0] !== "!") {
          onError(`Not a valid tag: ${source}`);
          return null;
        }
        if (source[1] === "<") {
          const verbatim = source.slice(2, -1);
          if (verbatim === "!" || verbatim === "!!") {
            onError(`Verbatim tags aren't resolved, so ${source} is invalid.`);
            return null;
          }
          if (source[source.length - 1] !== ">")
            onError("Verbatim tags must end with a >");
          return verbatim;
        }
        const [, handle, suffix] = source.match(/^(.*!)([^!]*)$/s);
        if (!suffix)
          onError(`The ${source} tag has no suffix`);
        const prefix = this.tags[handle];
        if (prefix) {
          try {
            return prefix + decodeURIComponent(suffix);
          } catch (error) {
            onError(String(error));
            return null;
          }
        }
        if (handle === "!")
          return source;
        onError(`Could not resolve tag: ${source}`);
        return null;
      }
      /**
       * Given a fully resolved tag, returns its printable string form,
       * taking into account current tag prefixes and defaults.
       */
      tagString(tag) {
        for (const [handle, prefix] of Object.entries(this.tags)) {
          if (tag.startsWith(prefix))
            return handle + escapeTagName(tag.substring(prefix.length));
        }
        return tag[0] === "!" ? tag : `!<${tag}>`;
      }
      toString(doc) {
        const lines = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [];
        const tagEntries = Object.entries(this.tags);
        let tagNames;
        if (doc && tagEntries.length > 0 && identity.isNode(doc.contents)) {
          const tags = {};
          visit.visit(doc.contents, (_key, node) => {
            if (identity.isNode(node) && node.tag)
              tags[node.tag] = true;
          });
          tagNames = Object.keys(tags);
        } else
          tagNames = [];
        for (const [handle, prefix] of tagEntries) {
          if (handle === "!!" && prefix === "tag:yaml.org,2002:")
            continue;
          if (!doc || tagNames.some((tn) => tn.startsWith(prefix)))
            lines.push(`%TAG ${handle} ${prefix}`);
        }
        return lines.join("\n");
      }
    };
    Directives.defaultYaml = { explicit: false, version: "1.2" };
    Directives.defaultTags = { "!!": "tag:yaml.org,2002:" };
    exports.Directives = Directives;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/doc/anchors.js
var require_anchors = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/doc/anchors.js"(exports) {
    "use strict";
    var identity = require_identity();
    var visit = require_visit();
    function anchorIsValid(anchor) {
      if (/[\x00-\x19\s,[\]{}]/.test(anchor)) {
        const sa = JSON.stringify(anchor);
        const msg = `Anchor must not contain whitespace or control characters: ${sa}`;
        throw new Error(msg);
      }
      return true;
    }
    function anchorNames(root) {
      const anchors = /* @__PURE__ */ new Set();
      visit.visit(root, {
        Value(_key, node) {
          if (node.anchor)
            anchors.add(node.anchor);
        }
      });
      return anchors;
    }
    function findNewAnchor(prefix, exclude) {
      for (let i = 1; true; ++i) {
        const name2 = `${prefix}${i}`;
        if (!exclude.has(name2))
          return name2;
      }
    }
    function createNodeAnchors(doc, prefix) {
      const aliasObjects = [];
      const sourceObjects = /* @__PURE__ */ new Map();
      let prevAnchors = null;
      return {
        onAnchor: (source) => {
          aliasObjects.push(source);
          prevAnchors ?? (prevAnchors = anchorNames(doc));
          const anchor = findNewAnchor(prefix, prevAnchors);
          prevAnchors.add(anchor);
          return anchor;
        },
        /**
         * With circular references, the source node is only resolved after all
         * of its child nodes are. This is why anchors are set only after all of
         * the nodes have been created.
         */
        setAnchors: () => {
          for (const source of aliasObjects) {
            const ref = sourceObjects.get(source);
            if (typeof ref === "object" && ref.anchor && (identity.isScalar(ref.node) || identity.isCollection(ref.node))) {
              ref.node.anchor = ref.anchor;
            } else {
              const error = new Error("Failed to resolve repeated object (this should not happen)");
              error.source = source;
              throw error;
            }
          }
        },
        sourceObjects
      };
    }
    exports.anchorIsValid = anchorIsValid;
    exports.anchorNames = anchorNames;
    exports.createNodeAnchors = createNodeAnchors;
    exports.findNewAnchor = findNewAnchor;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/doc/applyReviver.js
var require_applyReviver = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/doc/applyReviver.js"(exports) {
    "use strict";
    function applyReviver(reviver, obj, key, val) {
      if (val && typeof val === "object") {
        if (Array.isArray(val)) {
          for (let i = 0, len = val.length; i < len; ++i) {
            const v0 = val[i];
            const v1 = applyReviver(reviver, val, String(i), v0);
            if (v1 === void 0)
              delete val[i];
            else if (v1 !== v0)
              val[i] = v1;
          }
        } else if (val instanceof Map) {
          for (const k of Array.from(val.keys())) {
            const v0 = val.get(k);
            const v1 = applyReviver(reviver, val, k, v0);
            if (v1 === void 0)
              val.delete(k);
            else if (v1 !== v0)
              val.set(k, v1);
          }
        } else if (val instanceof Set) {
          for (const v0 of Array.from(val)) {
            const v1 = applyReviver(reviver, val, v0, v0);
            if (v1 === void 0)
              val.delete(v0);
            else if (v1 !== v0) {
              val.delete(v0);
              val.add(v1);
            }
          }
        } else {
          for (const [k, v0] of Object.entries(val)) {
            const v1 = applyReviver(reviver, val, k, v0);
            if (v1 === void 0)
              delete val[k];
            else if (v1 !== v0)
              val[k] = v1;
          }
        }
      }
      return reviver.call(obj, key, val);
    }
    exports.applyReviver = applyReviver;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/toJS.js
var require_toJS = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/toJS.js"(exports) {
    "use strict";
    var identity = require_identity();
    function toJS(value, arg, ctx) {
      if (Array.isArray(value))
        return value.map((v, i) => toJS(v, String(i), ctx));
      if (value && typeof value.toJSON === "function") {
        if (!ctx || !identity.hasAnchor(value))
          return value.toJSON(arg, ctx);
        const data = { aliasCount: 0, count: 1, res: void 0 };
        ctx.anchors.set(value, data);
        ctx.onCreate = (res2) => {
          data.res = res2;
          delete ctx.onCreate;
        };
        const res = value.toJSON(arg, ctx);
        if (ctx.onCreate)
          ctx.onCreate(res);
        return res;
      }
      if (typeof value === "bigint" && !ctx?.keep)
        return Number(value);
      return value;
    }
    exports.toJS = toJS;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/Node.js
var require_Node = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/Node.js"(exports) {
    "use strict";
    var applyReviver = require_applyReviver();
    var identity = require_identity();
    var toJS = require_toJS();
    var NodeBase = class {
      constructor(type) {
        Object.defineProperty(this, identity.NODE_TYPE, { value: type });
      }
      /** Create a copy of this node.  */
      clone() {
        const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      /** A plain JavaScript representation of this node. */
      toJS(doc, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
        if (!identity.isDocument(doc))
          throw new TypeError("A document argument is required");
        const ctx = {
          anchors: /* @__PURE__ */ new Map(),
          doc,
          keep: true,
          mapAsMap: mapAsMap === true,
          mapKeyWarned: false,
          maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
        };
        const res = toJS.toJS(this, "", ctx);
        if (typeof onAnchor === "function")
          for (const { count, res: res2 } of ctx.anchors.values())
            onAnchor(res2, count);
        return typeof reviver === "function" ? applyReviver.applyReviver(reviver, { "": res }, "", res) : res;
      }
    };
    exports.NodeBase = NodeBase;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/Alias.js
var require_Alias = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/Alias.js"(exports) {
    "use strict";
    var anchors = require_anchors();
    var visit = require_visit();
    var identity = require_identity();
    var Node = require_Node();
    var toJS = require_toJS();
    var Alias = class extends Node.NodeBase {
      constructor(source) {
        super(identity.ALIAS);
        this.source = source;
        Object.defineProperty(this, "tag", {
          set() {
            throw new Error("Alias nodes cannot have tags");
          }
        });
      }
      /**
       * Resolve the value of this alias within `doc`, finding the last
       * instance of the `source` anchor before this node.
       */
      resolve(doc, ctx) {
        if (ctx?.maxAliasCount === 0)
          throw new ReferenceError("Alias resolution is disabled");
        let nodes;
        if (ctx?.aliasResolveCache) {
          nodes = ctx.aliasResolveCache;
        } else {
          nodes = [];
          visit.visit(doc, {
            Node: (_key, node) => {
              if (identity.isAlias(node) || identity.hasAnchor(node))
                nodes.push(node);
            }
          });
          if (ctx)
            ctx.aliasResolveCache = nodes;
        }
        let found = void 0;
        for (const node of nodes) {
          if (node === this)
            break;
          if (node.anchor === this.source)
            found = node;
        }
        if (found && ctx) {
          const { anchors: anchors2, doc: doc2, maxAliasCount } = ctx;
          let data = anchors2.get(found);
          if (!data) {
            toJS.toJS(found, null, ctx);
            data = anchors2.get(found);
          }
          if (data?.res === void 0) {
            const msg = "This should not happen: Alias anchor was not resolved?";
            throw new ReferenceError(msg);
          }
          if (maxAliasCount >= 0) {
            data.count += 1;
            if (data.aliasCount === 0)
              data.aliasCount = getAliasCount(doc2, found, anchors2);
            if (data.count * data.aliasCount > maxAliasCount) {
              const msg = "Excessive alias count indicates a resource exhaustion attack";
              throw new ReferenceError(msg);
            }
          }
        }
        return found;
      }
      toJSON(_arg, ctx) {
        if (!ctx)
          return { source: this.source };
        const source = this.resolve(ctx.doc, ctx);
        if (!source) {
          const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new ReferenceError(msg);
        }
        return ctx.anchors.get(source).res;
      }
      toString(ctx, _onComment, _onChompKeep) {
        const src = `*${this.source}`;
        if (ctx) {
          anchors.anchorIsValid(this.source);
          if (ctx.options.verifyAliasOrder && !ctx.anchors.has(this.source)) {
            const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
            throw new Error(msg);
          }
          if (ctx.implicitKey)
            return `${src} `;
        }
        return src;
      }
    };
    function getAliasCount(doc, node, anchors2) {
      if (identity.isAlias(node)) {
        const source = node.resolve(doc);
        const anchor = anchors2 && source && anchors2.get(source);
        return anchor ? anchor.count * anchor.aliasCount : 0;
      } else if (identity.isCollection(node)) {
        let count = 0;
        for (const item of node.items) {
          const c = getAliasCount(doc, item, anchors2);
          if (c > count)
            count = c;
        }
        return count;
      } else if (identity.isPair(node)) {
        const kc = getAliasCount(doc, node.key, anchors2);
        const vc = getAliasCount(doc, node.value, anchors2);
        return Math.max(kc, vc);
      }
      return 1;
    }
    exports.Alias = Alias;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/Scalar.js
var require_Scalar = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/Scalar.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Node = require_Node();
    var toJS = require_toJS();
    var isScalarValue = (value) => !value || typeof value !== "function" && typeof value !== "object";
    var Scalar = class extends Node.NodeBase {
      constructor(value) {
        super(identity.SCALAR);
        this.value = value;
      }
      toJSON(arg, ctx) {
        return ctx?.keep ? this.value : toJS.toJS(this.value, arg, ctx);
      }
      toString() {
        return String(this.value);
      }
    };
    Scalar.BLOCK_FOLDED = "BLOCK_FOLDED";
    Scalar.BLOCK_LITERAL = "BLOCK_LITERAL";
    Scalar.PLAIN = "PLAIN";
    Scalar.QUOTE_DOUBLE = "QUOTE_DOUBLE";
    Scalar.QUOTE_SINGLE = "QUOTE_SINGLE";
    exports.Scalar = Scalar;
    exports.isScalarValue = isScalarValue;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/doc/createNode.js
var require_createNode = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/doc/createNode.js"(exports) {
    "use strict";
    var Alias = require_Alias();
    var identity = require_identity();
    var Scalar = require_Scalar();
    var defaultTagPrefix = "tag:yaml.org,2002:";
    function findTagObject(value, tagName, tags) {
      if (tagName) {
        const match = tags.filter((t) => t.tag === tagName);
        const tagObj = match.find((t) => !t.format) ?? match[0];
        if (!tagObj)
          throw new Error(`Tag ${tagName} not found`);
        return tagObj;
      }
      return tags.find((t) => t.identify?.(value) && !t.format);
    }
    function createNode(value, tagName, ctx) {
      if (identity.isDocument(value))
        value = value.contents;
      if (identity.isNode(value))
        return value;
      if (identity.isPair(value)) {
        const map = ctx.schema[identity.MAP].createNode?.(ctx.schema, null, ctx);
        map.items.push(value);
        return map;
      }
      if (value instanceof String || value instanceof Number || value instanceof Boolean || typeof BigInt !== "undefined" && value instanceof BigInt) {
        value = value.valueOf();
      }
      const { aliasDuplicateObjects, onAnchor, onTagObj, schema, sourceObjects } = ctx;
      let ref = void 0;
      if (aliasDuplicateObjects && value && typeof value === "object") {
        ref = sourceObjects.get(value);
        if (ref) {
          ref.anchor ?? (ref.anchor = onAnchor(value));
          return new Alias.Alias(ref.anchor);
        } else {
          ref = { anchor: null, node: null };
          sourceObjects.set(value, ref);
        }
      }
      if (tagName?.startsWith("!!"))
        tagName = defaultTagPrefix + tagName.slice(2);
      let tagObj = findTagObject(value, tagName, schema.tags);
      if (!tagObj) {
        if (value && typeof value.toJSON === "function") {
          value = value.toJSON();
        }
        if (!value || typeof value !== "object") {
          const node2 = new Scalar.Scalar(value);
          if (ref)
            ref.node = node2;
          return node2;
        }
        tagObj = value instanceof Map ? schema[identity.MAP] : Symbol.iterator in Object(value) ? schema[identity.SEQ] : schema[identity.MAP];
      }
      if (onTagObj) {
        onTagObj(tagObj);
        delete ctx.onTagObj;
      }
      const node = tagObj?.createNode ? tagObj.createNode(ctx.schema, value, ctx) : typeof tagObj?.nodeClass?.from === "function" ? tagObj.nodeClass.from(ctx.schema, value, ctx) : new Scalar.Scalar(value);
      if (tagName)
        node.tag = tagName;
      else if (!tagObj.default)
        node.tag = tagObj.tag;
      if (ref)
        ref.node = node;
      return node;
    }
    exports.createNode = createNode;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/Collection.js
var require_Collection = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/Collection.js"(exports) {
    "use strict";
    var createNode = require_createNode();
    var identity = require_identity();
    var Node = require_Node();
    function collectionFromPath(schema, path, value) {
      let v = value;
      for (let i = path.length - 1; i >= 0; --i) {
        const k = path[i];
        if (typeof k === "number" && Number.isInteger(k) && k >= 0) {
          const a = [];
          a[k] = v;
          v = a;
        } else {
          v = /* @__PURE__ */ new Map([[k, v]]);
        }
      }
      return createNode.createNode(v, void 0, {
        aliasDuplicateObjects: false,
        keepUndefined: false,
        onAnchor: () => {
          throw new Error("This should not happen, please report a bug.");
        },
        schema,
        sourceObjects: /* @__PURE__ */ new Map()
      });
    }
    var isEmptyPath = (path) => path == null || typeof path === "object" && !!path[Symbol.iterator]().next().done;
    var Collection = class extends Node.NodeBase {
      constructor(type, schema) {
        super(type);
        Object.defineProperty(this, "schema", {
          value: schema,
          configurable: true,
          enumerable: false,
          writable: true
        });
      }
      /**
       * Create a copy of this collection.
       *
       * @param schema - If defined, overwrites the original's schema
       */
      clone(schema) {
        const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
        if (schema)
          copy.schema = schema;
        copy.items = copy.items.map((it) => identity.isNode(it) || identity.isPair(it) ? it.clone(schema) : it);
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      /**
       * Adds a value to the collection. For `!!map` and `!!omap` the value must
       * be a Pair instance or a `{ key, value }` object, which may not have a key
       * that already exists in the map.
       */
      addIn(path, value) {
        if (isEmptyPath(path))
          this.add(value);
        else {
          const [key, ...rest] = path;
          const node = this.get(key, true);
          if (identity.isCollection(node))
            node.addIn(rest, value);
          else if (node === void 0 && this.schema)
            this.set(key, collectionFromPath(this.schema, rest, value));
          else
            throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
        }
      }
      /**
       * Removes a value from the collection.
       * @returns `true` if the item was found and removed.
       */
      deleteIn(path) {
        const [key, ...rest] = path;
        if (rest.length === 0)
          return this.delete(key);
        const node = this.get(key, true);
        if (identity.isCollection(node))
          return node.deleteIn(rest);
        else
          throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
      }
      /**
       * Returns item at `key`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      getIn(path, keepScalar) {
        const [key, ...rest] = path;
        const node = this.get(key, true);
        if (rest.length === 0)
          return !keepScalar && identity.isScalar(node) ? node.value : node;
        else
          return identity.isCollection(node) ? node.getIn(rest, keepScalar) : void 0;
      }
      hasAllNullValues(allowScalar) {
        return this.items.every((node) => {
          if (!identity.isPair(node))
            return false;
          const n = node.value;
          return n == null || allowScalar && identity.isScalar(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
        });
      }
      /**
       * Checks if the collection includes a value with the key `key`.
       */
      hasIn(path) {
        const [key, ...rest] = path;
        if (rest.length === 0)
          return this.has(key);
        const node = this.get(key, true);
        return identity.isCollection(node) ? node.hasIn(rest) : false;
      }
      /**
       * Sets a value in this collection. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      setIn(path, value) {
        const [key, ...rest] = path;
        if (rest.length === 0) {
          this.set(key, value);
        } else {
          const node = this.get(key, true);
          if (identity.isCollection(node))
            node.setIn(rest, value);
          else if (node === void 0 && this.schema)
            this.set(key, collectionFromPath(this.schema, rest, value));
          else
            throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
        }
      }
    };
    exports.Collection = Collection;
    exports.collectionFromPath = collectionFromPath;
    exports.isEmptyPath = isEmptyPath;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/stringify/stringifyComment.js
var require_stringifyComment = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/stringify/stringifyComment.js"(exports) {
    "use strict";
    var stringifyComment = (str) => str.replace(/^(?!$)(?: $)?/gm, "#");
    function indentComment(comment, indent) {
      if (/^\n+$/.test(comment))
        return comment.substring(1);
      return indent ? comment.replace(/^(?! *$)/gm, indent) : comment;
    }
    var lineComment = (str, indent, comment) => str.endsWith("\n") ? indentComment(comment, indent) : comment.includes("\n") ? "\n" + indentComment(comment, indent) : (str.endsWith(" ") ? "" : " ") + comment;
    exports.indentComment = indentComment;
    exports.lineComment = lineComment;
    exports.stringifyComment = stringifyComment;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/stringify/foldFlowLines.js
var require_foldFlowLines = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/stringify/foldFlowLines.js"(exports) {
    "use strict";
    var FOLD_FLOW = "flow";
    var FOLD_BLOCK = "block";
    var FOLD_QUOTED = "quoted";
    function foldFlowLines(text2, indent, mode = "flow", { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
      if (!lineWidth || lineWidth < 0)
        return text2;
      if (lineWidth < minContentWidth)
        minContentWidth = 0;
      const endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent.length);
      if (text2.length <= endStep)
        return text2;
      const folds = [];
      const escapedFolds = {};
      let end = lineWidth - indent.length;
      if (typeof indentAtStart === "number") {
        if (indentAtStart > lineWidth - Math.max(2, minContentWidth))
          folds.push(0);
        else
          end = lineWidth - indentAtStart;
      }
      let split = void 0;
      let prev = void 0;
      let overflow = false;
      let i = -1;
      let escStart = -1;
      let escEnd = -1;
      if (mode === FOLD_BLOCK) {
        i = consumeMoreIndentedLines(text2, i, indent.length);
        if (i !== -1)
          end = i + endStep;
      }
      for (let ch; ch = text2[i += 1]; ) {
        if (mode === FOLD_QUOTED && ch === "\\") {
          escStart = i;
          switch (text2[i + 1]) {
            case "x":
              i += 3;
              break;
            case "u":
              i += 5;
              break;
            case "U":
              i += 9;
              break;
            default:
              i += 1;
          }
          escEnd = i;
        }
        if (ch === "\n") {
          if (mode === FOLD_BLOCK)
            i = consumeMoreIndentedLines(text2, i, indent.length);
          end = i + indent.length + endStep;
          split = void 0;
        } else {
          if (ch === " " && prev && prev !== " " && prev !== "\n" && prev !== "	") {
            const next = text2[i + 1];
            if (next && next !== " " && next !== "\n" && next !== "	")
              split = i;
          }
          if (i >= end) {
            if (split) {
              folds.push(split);
              end = split + endStep;
              split = void 0;
            } else if (mode === FOLD_QUOTED) {
              while (prev === " " || prev === "	") {
                prev = ch;
                ch = text2[i += 1];
                overflow = true;
              }
              const j = i > escEnd + 1 ? i - 2 : escStart - 1;
              if (escapedFolds[j])
                return text2;
              folds.push(j);
              escapedFolds[j] = true;
              end = j + endStep;
              split = void 0;
            } else {
              overflow = true;
            }
          }
        }
        prev = ch;
      }
      if (overflow && onOverflow)
        onOverflow();
      if (folds.length === 0)
        return text2;
      if (onFold)
        onFold();
      let res = text2.slice(0, folds[0]);
      for (let i2 = 0; i2 < folds.length; ++i2) {
        const fold = folds[i2];
        const end2 = folds[i2 + 1] || text2.length;
        if (fold === 0)
          res = `
${indent}${text2.slice(0, end2)}`;
        else {
          if (mode === FOLD_QUOTED && escapedFolds[fold])
            res += `${text2[fold]}\\`;
          res += `
${indent}${text2.slice(fold + 1, end2)}`;
        }
      }
      return res;
    }
    function consumeMoreIndentedLines(text2, i, indent) {
      let end = i;
      let start = i + 1;
      let ch = text2[start];
      while (ch === " " || ch === "	") {
        if (i < start + indent) {
          ch = text2[++i];
        } else {
          do {
            ch = text2[++i];
          } while (ch && ch !== "\n");
          end = i;
          start = i + 1;
          ch = text2[start];
        }
      }
      return end;
    }
    exports.FOLD_BLOCK = FOLD_BLOCK;
    exports.FOLD_FLOW = FOLD_FLOW;
    exports.FOLD_QUOTED = FOLD_QUOTED;
    exports.foldFlowLines = foldFlowLines;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/stringify/stringifyString.js
var require_stringifyString = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/stringify/stringifyString.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var foldFlowLines = require_foldFlowLines();
    var getFoldOptions = (ctx, isBlock) => ({
      indentAtStart: isBlock ? ctx.indent.length : ctx.indentAtStart,
      lineWidth: ctx.options.lineWidth,
      minContentWidth: ctx.options.minContentWidth
    });
    var containsDocumentMarker = (str) => /^(%|---|\.\.\.)/m.test(str);
    function lineLengthOverLimit(str, lineWidth, indentLength) {
      if (!lineWidth || lineWidth < 0)
        return false;
      const limit = lineWidth - indentLength;
      const strLen = str.length;
      if (strLen <= limit)
        return false;
      for (let i = 0, start = 0; i < strLen; ++i) {
        if (str[i] === "\n") {
          if (i - start > limit)
            return true;
          start = i + 1;
          if (strLen - start <= limit)
            return false;
        }
      }
      return true;
    }
    function doubleQuotedString(value, ctx) {
      const json = JSON.stringify(value);
      if (ctx.options.doubleQuotedAsJSON)
        return json;
      const { implicitKey } = ctx;
      const minMultiLineLength = ctx.options.doubleQuotedMinMultiLineLength;
      const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
      let str = "";
      let start = 0;
      for (let i = 0, ch = json[i]; ch; ch = json[++i]) {
        if (ch === " " && json[i + 1] === "\\" && json[i + 2] === "n") {
          str += json.slice(start, i) + "\\ ";
          i += 1;
          start = i;
          ch = "\\";
        }
        if (ch === "\\")
          switch (json[i + 1]) {
            case "u":
              {
                str += json.slice(start, i);
                const code = json.substr(i + 2, 4);
                switch (code) {
                  case "0000":
                    str += "\\0";
                    break;
                  case "0007":
                    str += "\\a";
                    break;
                  case "000b":
                    str += "\\v";
                    break;
                  case "001b":
                    str += "\\e";
                    break;
                  case "0085":
                    str += "\\N";
                    break;
                  case "00a0":
                    str += "\\_";
                    break;
                  case "2028":
                    str += "\\L";
                    break;
                  case "2029":
                    str += "\\P";
                    break;
                  default:
                    if (code.substr(0, 2) === "00")
                      str += "\\x" + code.substr(2);
                    else
                      str += json.substr(i, 6);
                }
                i += 5;
                start = i + 1;
              }
              break;
            case "n":
              if (implicitKey || json[i + 2] === '"' || json.length < minMultiLineLength) {
                i += 1;
              } else {
                str += json.slice(start, i) + "\n\n";
                while (json[i + 2] === "\\" && json[i + 3] === "n" && json[i + 4] !== '"') {
                  str += "\n";
                  i += 2;
                }
                str += indent;
                if (json[i + 2] === " ")
                  str += "\\";
                i += 1;
                start = i + 1;
              }
              break;
            default:
              i += 1;
          }
      }
      str = start ? str + json.slice(start) : json;
      return implicitKey ? str : foldFlowLines.foldFlowLines(str, indent, foldFlowLines.FOLD_QUOTED, getFoldOptions(ctx, false));
    }
    function singleQuotedString(value, ctx) {
      if (ctx.options.singleQuote === false || ctx.implicitKey && value.includes("\n") || /[ \t]\n|\n[ \t]/.test(value))
        return doubleQuotedString(value, ctx);
      const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
      const res = "'" + value.replace(/'/g, "''").replace(/\n+/g, `$&
${indent}`) + "'";
      return ctx.implicitKey ? res : foldFlowLines.foldFlowLines(res, indent, foldFlowLines.FOLD_FLOW, getFoldOptions(ctx, false));
    }
    function quotedString(value, ctx) {
      const { singleQuote } = ctx.options;
      let qs;
      if (singleQuote === false)
        qs = doubleQuotedString;
      else {
        const hasDouble = value.includes('"');
        const hasSingle = value.includes("'");
        if (hasDouble && !hasSingle)
          qs = singleQuotedString;
        else if (hasSingle && !hasDouble)
          qs = doubleQuotedString;
        else
          qs = singleQuote ? singleQuotedString : doubleQuotedString;
      }
      return qs(value, ctx);
    }
    var blockEndNewlines;
    try {
      blockEndNewlines = new RegExp("(^|(?<!\n))\n+(?!\n|$)", "g");
    } catch {
      blockEndNewlines = /\n+(?!\n|$)/g;
    }
    function blockString({ comment, type, value }, ctx, onComment, onChompKeep) {
      const { blockQuote, commentString, lineWidth } = ctx.options;
      if (!blockQuote || /\n[\t ]+$/.test(value)) {
        return quotedString(value, ctx);
      }
      const indent = ctx.indent || (ctx.forceBlockIndent || containsDocumentMarker(value) ? "  " : "");
      const literal = blockQuote === "literal" ? true : blockQuote === "folded" || type === Scalar.Scalar.BLOCK_FOLDED ? false : type === Scalar.Scalar.BLOCK_LITERAL ? true : !lineLengthOverLimit(value, lineWidth, indent.length);
      if (!value)
        return literal ? "|\n" : ">\n";
      let chomp;
      let endStart;
      for (endStart = value.length; endStart > 0; --endStart) {
        const ch = value[endStart - 1];
        if (ch !== "\n" && ch !== "	" && ch !== " ")
          break;
      }
      let end = value.substring(endStart);
      const endNlPos = end.indexOf("\n");
      if (endNlPos === -1) {
        chomp = "-";
      } else if (value === end || endNlPos !== end.length - 1) {
        chomp = "+";
        if (onChompKeep)
          onChompKeep();
      } else {
        chomp = "";
      }
      if (end) {
        value = value.slice(0, -end.length);
        if (end[end.length - 1] === "\n")
          end = end.slice(0, -1);
        end = end.replace(blockEndNewlines, `$&${indent}`);
      }
      let startWithSpace = false;
      let startEnd;
      let startNlPos = -1;
      for (startEnd = 0; startEnd < value.length; ++startEnd) {
        const ch = value[startEnd];
        if (ch === " ")
          startWithSpace = true;
        else if (ch === "\n")
          startNlPos = startEnd;
        else
          break;
      }
      let start = value.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
      if (start) {
        value = value.substring(start.length);
        start = start.replace(/\n+/g, `$&${indent}`);
      }
      const indentSize = indent ? "2" : "1";
      let header2 = (startWithSpace ? indentSize : "") + chomp;
      if (comment) {
        header2 += " " + commentString(comment.replace(/ ?[\r\n]+/g, " "));
        if (onComment)
          onComment();
      }
      if (!literal) {
        const foldedValue = value.replace(/\n+/g, "\n$&").replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${indent}`);
        let literalFallback = false;
        const foldOptions = getFoldOptions(ctx, true);
        if (blockQuote !== "folded" && type !== Scalar.Scalar.BLOCK_FOLDED) {
          foldOptions.onOverflow = () => {
            literalFallback = true;
          };
        }
        const body = foldFlowLines.foldFlowLines(`${start}${foldedValue}${end}`, indent, foldFlowLines.FOLD_BLOCK, foldOptions);
        if (!literalFallback)
          return `>${header2}
${indent}${body}`;
      }
      value = value.replace(/\n+/g, `$&${indent}`);
      return `|${header2}
${indent}${start}${value}${end}`;
    }
    function plainString(item, ctx, onComment, onChompKeep) {
      const { type, value } = item;
      const { actualString, implicitKey, indent, indentStep, inFlow } = ctx;
      if (implicitKey && value.includes("\n") || inFlow && /[[\]{},]/.test(value)) {
        return quotedString(value, ctx);
      }
      if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value)) {
        return implicitKey || inFlow || !value.includes("\n") ? quotedString(value, ctx) : blockString(item, ctx, onComment, onChompKeep);
      }
      if (!implicitKey && !inFlow && type !== Scalar.Scalar.PLAIN && value.includes("\n")) {
        return blockString(item, ctx, onComment, onChompKeep);
      }
      if (containsDocumentMarker(value)) {
        if (indent === "") {
          ctx.forceBlockIndent = true;
          return blockString(item, ctx, onComment, onChompKeep);
        } else if (implicitKey && indent === indentStep) {
          return quotedString(value, ctx);
        }
      }
      const str = value.replace(/\n+/g, `$&
${indent}`);
      if (actualString) {
        const test = (tag) => tag.default && tag.tag !== "tag:yaml.org,2002:str" && tag.test?.test(str);
        const { compat, tags } = ctx.doc.schema;
        if (tags.some(test) || compat?.some(test))
          return quotedString(value, ctx);
      }
      return implicitKey ? str : foldFlowLines.foldFlowLines(str, indent, foldFlowLines.FOLD_FLOW, getFoldOptions(ctx, false));
    }
    function stringifyString(item, ctx, onComment, onChompKeep) {
      const { implicitKey, inFlow } = ctx;
      const ss = typeof item.value === "string" ? item : Object.assign({}, item, { value: String(item.value) });
      let { type } = item;
      if (type !== Scalar.Scalar.QUOTE_DOUBLE) {
        if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(ss.value))
          type = Scalar.Scalar.QUOTE_DOUBLE;
      }
      const _stringify = (_type) => {
        switch (_type) {
          case Scalar.Scalar.BLOCK_FOLDED:
          case Scalar.Scalar.BLOCK_LITERAL:
            return implicitKey || inFlow ? quotedString(ss.value, ctx) : blockString(ss, ctx, onComment, onChompKeep);
          case Scalar.Scalar.QUOTE_DOUBLE:
            return doubleQuotedString(ss.value, ctx);
          case Scalar.Scalar.QUOTE_SINGLE:
            return singleQuotedString(ss.value, ctx);
          case Scalar.Scalar.PLAIN:
            return plainString(ss, ctx, onComment, onChompKeep);
          default:
            return null;
        }
      };
      let res = _stringify(type);
      if (res === null) {
        const { defaultKeyType, defaultStringType } = ctx.options;
        const t = implicitKey && defaultKeyType || defaultStringType;
        res = _stringify(t);
        if (res === null)
          throw new Error(`Unsupported default string type ${t}`);
      }
      return res;
    }
    exports.stringifyString = stringifyString;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/stringify/stringify.js
var require_stringify = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/stringify/stringify.js"(exports) {
    "use strict";
    var anchors = require_anchors();
    var identity = require_identity();
    var stringifyComment = require_stringifyComment();
    var stringifyString = require_stringifyString();
    function createStringifyContext(doc, options) {
      const opt = Object.assign({
        blockQuote: true,
        commentString: stringifyComment.stringifyComment,
        defaultKeyType: null,
        defaultStringType: "PLAIN",
        directives: null,
        doubleQuotedAsJSON: false,
        doubleQuotedMinMultiLineLength: 40,
        falseStr: "false",
        flowCollectionPadding: true,
        indentSeq: true,
        lineWidth: 80,
        minContentWidth: 20,
        nullStr: "null",
        simpleKeys: false,
        singleQuote: null,
        trailingComma: false,
        trueStr: "true",
        verifyAliasOrder: true
      }, doc.schema.toStringOptions, options);
      let inFlow;
      switch (opt.collectionStyle) {
        case "block":
          inFlow = false;
          break;
        case "flow":
          inFlow = true;
          break;
        default:
          inFlow = null;
      }
      return {
        anchors: /* @__PURE__ */ new Set(),
        doc,
        flowCollectionPadding: opt.flowCollectionPadding ? " " : "",
        indent: "",
        indentStep: typeof opt.indent === "number" ? " ".repeat(opt.indent) : "  ",
        inFlow,
        options: opt
      };
    }
    function getTagObject(tags, item) {
      if (item.tag) {
        const match = tags.filter((t) => t.tag === item.tag);
        if (match.length > 0)
          return match.find((t) => t.format === item.format) ?? match[0];
      }
      let tagObj = void 0;
      let obj;
      if (identity.isScalar(item)) {
        obj = item.value;
        let match = tags.filter((t) => t.identify?.(obj));
        if (match.length > 1) {
          const testMatch = match.filter((t) => t.test);
          if (testMatch.length > 0)
            match = testMatch;
        }
        tagObj = match.find((t) => t.format === item.format) ?? match.find((t) => !t.format);
      } else {
        obj = item;
        tagObj = tags.find((t) => t.nodeClass && obj instanceof t.nodeClass);
      }
      if (!tagObj) {
        const name2 = obj?.constructor?.name ?? (obj === null ? "null" : typeof obj);
        throw new Error(`Tag not resolved for ${name2} value`);
      }
      return tagObj;
    }
    function stringifyProps(node, tagObj, { anchors: anchors$1, doc }) {
      if (!doc.directives)
        return "";
      const props = [];
      const anchor = (identity.isScalar(node) || identity.isCollection(node)) && node.anchor;
      if (anchor && anchors.anchorIsValid(anchor)) {
        anchors$1.add(anchor);
        props.push(`&${anchor}`);
      }
      const tag = node.tag ?? (tagObj.default ? null : tagObj.tag);
      if (tag)
        props.push(doc.directives.tagString(tag));
      return props.join(" ");
    }
    function stringify(item, ctx, onComment, onChompKeep) {
      if (identity.isPair(item))
        return item.toString(ctx, onComment, onChompKeep);
      if (identity.isAlias(item)) {
        if (ctx.doc.directives)
          return item.toString(ctx);
        if (ctx.resolvedAliases?.has(item)) {
          throw new TypeError(`Cannot stringify circular structure without alias nodes`);
        } else {
          if (ctx.resolvedAliases)
            ctx.resolvedAliases.add(item);
          else
            ctx.resolvedAliases = /* @__PURE__ */ new Set([item]);
          item = item.resolve(ctx.doc);
        }
      }
      let tagObj = void 0;
      const node = identity.isNode(item) ? item : ctx.doc.createNode(item, { onTagObj: (o) => tagObj = o });
      tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node));
      const props = stringifyProps(node, tagObj, ctx);
      if (props.length > 0)
        ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1;
      const str = typeof tagObj.stringify === "function" ? tagObj.stringify(node, ctx, onComment, onChompKeep) : identity.isScalar(node) ? stringifyString.stringifyString(node, ctx, onComment, onChompKeep) : node.toString(ctx, onComment, onChompKeep);
      if (!props)
        return str;
      return identity.isScalar(node) || str[0] === "{" || str[0] === "[" ? `${props} ${str}` : `${props}
${ctx.indent}${str}`;
    }
    exports.createStringifyContext = createStringifyContext;
    exports.stringify = stringify;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/stringify/stringifyPair.js
var require_stringifyPair = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/stringify/stringifyPair.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyPair({ key, value }, ctx, onComment, onChompKeep) {
      const { allNullValues, doc, indent, indentStep, options: { commentString, indentSeq, simpleKeys } } = ctx;
      let keyComment = identity.isNode(key) && key.comment || null;
      if (simpleKeys) {
        if (keyComment) {
          throw new Error("With simple keys, key nodes cannot have comments");
        }
        if (identity.isCollection(key) || !identity.isNode(key) && typeof key === "object") {
          const msg = "With simple keys, collection cannot be used as a key value";
          throw new Error(msg);
        }
      }
      let explicitKey = !simpleKeys && (!key || keyComment && value == null && !ctx.inFlow || identity.isCollection(key) || (identity.isScalar(key) ? key.type === Scalar.Scalar.BLOCK_FOLDED || key.type === Scalar.Scalar.BLOCK_LITERAL : typeof key === "object"));
      ctx = Object.assign({}, ctx, {
        allNullValues: false,
        implicitKey: !explicitKey && (simpleKeys || !allNullValues),
        indent: indent + indentStep
      });
      let keyCommentDone = false;
      let chompKeep = false;
      let str = stringify.stringify(key, ctx, () => keyCommentDone = true, () => chompKeep = true);
      if (!explicitKey && !ctx.inFlow && str.length > 1024) {
        if (simpleKeys)
          throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
        explicitKey = true;
      }
      if (ctx.inFlow) {
        if (allNullValues || value == null) {
          if (keyCommentDone && onComment)
            onComment();
          return str === "" ? "?" : explicitKey ? `? ${str}` : str;
        }
      } else if (allNullValues && !simpleKeys || value == null && explicitKey) {
        str = `? ${str}`;
        if (keyComment && !keyCommentDone) {
          str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment));
        } else if (chompKeep && onChompKeep)
          onChompKeep();
        return str;
      }
      if (keyCommentDone)
        keyComment = null;
      if (explicitKey) {
        if (keyComment)
          str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment));
        str = `? ${str}
${indent}:`;
      } else {
        str = `${str}:`;
        if (keyComment)
          str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment));
      }
      let vsb, vcb, valueComment;
      if (identity.isNode(value)) {
        vsb = !!value.spaceBefore;
        vcb = value.commentBefore;
        valueComment = value.comment;
      } else {
        vsb = false;
        vcb = null;
        valueComment = null;
        if (value && typeof value === "object")
          value = doc.createNode(value);
      }
      ctx.implicitKey = false;
      if (!explicitKey && !keyComment && identity.isScalar(value))
        ctx.indentAtStart = str.length + 1;
      chompKeep = false;
      if (!indentSeq && indentStep.length >= 2 && !ctx.inFlow && !explicitKey && identity.isSeq(value) && !value.flow && !value.tag && !value.anchor) {
        ctx.indent = ctx.indent.substring(2);
      }
      let valueCommentDone = false;
      const valueStr = stringify.stringify(value, ctx, () => valueCommentDone = true, () => chompKeep = true);
      let ws = " ";
      if (keyComment || vsb || vcb) {
        ws = vsb ? "\n" : "";
        if (vcb) {
          const cs = commentString(vcb);
          ws += `
${stringifyComment.indentComment(cs, ctx.indent)}`;
        }
        if (valueStr === "" && !ctx.inFlow) {
          if (ws === "\n" && valueComment)
            ws = "\n\n";
        } else {
          ws += `
${ctx.indent}`;
        }
      } else if (!explicitKey && identity.isCollection(value)) {
        const vs0 = valueStr[0];
        const nl0 = valueStr.indexOf("\n");
        const hasNewline = nl0 !== -1;
        const flow = ctx.inFlow ?? value.flow ?? value.items.length === 0;
        if (hasNewline || !flow) {
          let hasPropsLine = false;
          if (hasNewline && (vs0 === "&" || vs0 === "!")) {
            let sp0 = valueStr.indexOf(" ");
            if (vs0 === "&" && sp0 !== -1 && sp0 < nl0 && valueStr[sp0 + 1] === "!") {
              sp0 = valueStr.indexOf(" ", sp0 + 1);
            }
            if (sp0 === -1 || nl0 < sp0)
              hasPropsLine = true;
          }
          if (!hasPropsLine)
            ws = `
${ctx.indent}`;
        }
      } else if (valueStr === "" || valueStr[0] === "\n") {
        ws = "";
      }
      str += ws + valueStr;
      if (ctx.inFlow) {
        if (valueCommentDone && onComment)
          onComment();
      } else if (valueComment && !valueCommentDone) {
        str += stringifyComment.lineComment(str, ctx.indent, commentString(valueComment));
      } else if (chompKeep && onChompKeep) {
        onChompKeep();
      }
      return str;
    }
    exports.stringifyPair = stringifyPair;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/log.js
var require_log = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/log.js"(exports) {
    "use strict";
    var node_process = __require("process");
    function debug(logLevel, ...messages) {
      if (logLevel === "debug")
        console.log(...messages);
    }
    function warn(logLevel, warning) {
      if (logLevel === "debug" || logLevel === "warn") {
        if (typeof node_process.emitWarning === "function")
          node_process.emitWarning(warning);
        else
          console.warn(warning);
      }
    }
    exports.debug = debug;
    exports.warn = warn;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/merge.js
var require_merge = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/merge.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var MERGE_KEY = "<<";
    var merge = {
      identify: (value) => value === MERGE_KEY || typeof value === "symbol" && value.description === MERGE_KEY,
      default: "key",
      tag: "tag:yaml.org,2002:merge",
      test: /^<<$/,
      resolve: () => Object.assign(new Scalar.Scalar(Symbol(MERGE_KEY)), {
        addToJSMap: addMergeToJSMap
      }),
      stringify: () => MERGE_KEY
    };
    var isMergeKey = (ctx, key) => (merge.identify(key) || identity.isScalar(key) && (!key.type || key.type === Scalar.Scalar.PLAIN) && merge.identify(key.value)) && ctx?.doc.schema.tags.some((tag) => tag.tag === merge.tag && tag.default);
    function addMergeToJSMap(ctx, map, value) {
      const source = resolveAliasValue(ctx, value);
      if (identity.isSeq(source))
        for (const it of source.items)
          mergeValue(ctx, map, it);
      else if (Array.isArray(source))
        for (const it of source)
          mergeValue(ctx, map, it);
      else
        mergeValue(ctx, map, source);
    }
    function mergeValue(ctx, map, value) {
      const source = resolveAliasValue(ctx, value);
      if (!identity.isMap(source))
        throw new Error("Merge sources must be maps or map aliases");
      const srcMap = source.toJSON(null, ctx, Map);
      for (const [key, value2] of srcMap) {
        if (map instanceof Map) {
          if (!map.has(key))
            map.set(key, value2);
        } else if (map instanceof Set) {
          map.add(key);
        } else if (!Object.prototype.hasOwnProperty.call(map, key)) {
          Object.defineProperty(map, key, {
            value: value2,
            writable: true,
            enumerable: true,
            configurable: true
          });
        }
      }
      return map;
    }
    function resolveAliasValue(ctx, value) {
      return ctx && identity.isAlias(value) ? value.resolve(ctx.doc, ctx) : value;
    }
    exports.addMergeToJSMap = addMergeToJSMap;
    exports.isMergeKey = isMergeKey;
    exports.merge = merge;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/addPairToJSMap.js
var require_addPairToJSMap = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/addPairToJSMap.js"(exports) {
    "use strict";
    var log = require_log();
    var merge = require_merge();
    var stringify = require_stringify();
    var identity = require_identity();
    var toJS = require_toJS();
    function addPairToJSMap(ctx, map, { key, value }) {
      if (identity.isNode(key) && key.addToJSMap)
        key.addToJSMap(ctx, map, value);
      else if (merge.isMergeKey(ctx, key))
        merge.addMergeToJSMap(ctx, map, value);
      else {
        const jsKey = toJS.toJS(key, "", ctx);
        if (map instanceof Map) {
          map.set(jsKey, toJS.toJS(value, jsKey, ctx));
        } else if (map instanceof Set) {
          map.add(jsKey);
        } else {
          const stringKey = stringifyKey(key, jsKey, ctx);
          const jsValue = toJS.toJS(value, stringKey, ctx);
          if (stringKey in map)
            Object.defineProperty(map, stringKey, {
              value: jsValue,
              writable: true,
              enumerable: true,
              configurable: true
            });
          else
            map[stringKey] = jsValue;
        }
      }
      return map;
    }
    function stringifyKey(key, jsKey, ctx) {
      if (jsKey === null)
        return "";
      if (typeof jsKey !== "object")
        return String(jsKey);
      if (identity.isNode(key) && ctx?.doc) {
        const strCtx = stringify.createStringifyContext(ctx.doc, {});
        strCtx.anchors = /* @__PURE__ */ new Set();
        for (const node of ctx.anchors.keys())
          strCtx.anchors.add(node.anchor);
        strCtx.inFlow = true;
        strCtx.inStringifyKey = true;
        const strKey = key.toString(strCtx);
        if (!ctx.mapKeyWarned) {
          let jsonStr = JSON.stringify(strKey);
          if (jsonStr.length > 40)
            jsonStr = jsonStr.substring(0, 36) + '..."';
          log.warn(ctx.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${jsonStr}. Set mapAsMap: true to use object keys.`);
          ctx.mapKeyWarned = true;
        }
        return strKey;
      }
      return JSON.stringify(jsKey);
    }
    exports.addPairToJSMap = addPairToJSMap;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/Pair.js
var require_Pair = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/Pair.js"(exports) {
    "use strict";
    var createNode = require_createNode();
    var stringifyPair = require_stringifyPair();
    var addPairToJSMap = require_addPairToJSMap();
    var identity = require_identity();
    function createPair(key, value, ctx) {
      const k = createNode.createNode(key, void 0, ctx);
      const v = createNode.createNode(value, void 0, ctx);
      return new Pair(k, v);
    }
    var Pair = class _Pair {
      constructor(key, value = null) {
        Object.defineProperty(this, identity.NODE_TYPE, { value: identity.PAIR });
        this.key = key;
        this.value = value;
      }
      clone(schema) {
        let { key, value } = this;
        if (identity.isNode(key))
          key = key.clone(schema);
        if (identity.isNode(value))
          value = value.clone(schema);
        return new _Pair(key, value);
      }
      toJSON(_, ctx) {
        const pair = ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
        return addPairToJSMap.addPairToJSMap(ctx, pair, this);
      }
      toString(ctx, onComment, onChompKeep) {
        return ctx?.doc ? stringifyPair.stringifyPair(this, ctx, onComment, onChompKeep) : JSON.stringify(this);
      }
    };
    exports.Pair = Pair;
    exports.createPair = createPair;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/stringify/stringifyCollection.js
var require_stringifyCollection = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/stringify/stringifyCollection.js"(exports) {
    "use strict";
    var identity = require_identity();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyCollection(collection, ctx, options) {
      const flow = ctx.inFlow ?? collection.flow;
      const stringify2 = flow ? stringifyFlowCollection : stringifyBlockCollection;
      return stringify2(collection, ctx, options);
    }
    function stringifyBlockCollection({ comment, items }, ctx, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
      const { indent, options: { commentString } } = ctx;
      const itemCtx = Object.assign({}, ctx, { indent: itemIndent, type: null });
      let chompKeep = false;
      const lines = [];
      for (let i = 0; i < items.length; ++i) {
        const item = items[i];
        let comment2 = null;
        if (identity.isNode(item)) {
          if (!chompKeep && item.spaceBefore)
            lines.push("");
          addCommentBefore(ctx, lines, item.commentBefore, chompKeep);
          if (item.comment)
            comment2 = item.comment;
        } else if (identity.isPair(item)) {
          const ik = identity.isNode(item.key) ? item.key : null;
          if (ik) {
            if (!chompKeep && ik.spaceBefore)
              lines.push("");
            addCommentBefore(ctx, lines, ik.commentBefore, chompKeep);
          }
        }
        chompKeep = false;
        let str2 = stringify.stringify(item, itemCtx, () => comment2 = null, () => chompKeep = true);
        if (comment2)
          str2 += stringifyComment.lineComment(str2, itemIndent, commentString(comment2));
        if (chompKeep && comment2)
          chompKeep = false;
        lines.push(blockItemPrefix + str2);
      }
      let str;
      if (lines.length === 0) {
        str = flowChars.start + flowChars.end;
      } else {
        str = lines[0];
        for (let i = 1; i < lines.length; ++i) {
          const line = lines[i];
          str += line ? `
${indent}${line}` : "\n";
        }
      }
      if (comment) {
        str += "\n" + stringifyComment.indentComment(commentString(comment), indent);
        if (onComment)
          onComment();
      } else if (chompKeep && onChompKeep)
        onChompKeep();
      return str;
    }
    function stringifyFlowCollection({ items }, ctx, { flowChars, itemIndent }) {
      const { indent, indentStep, flowCollectionPadding: fcPadding, options: { commentString } } = ctx;
      itemIndent += indentStep;
      const itemCtx = Object.assign({}, ctx, {
        indent: itemIndent,
        inFlow: true,
        type: null
      });
      let reqNewline = false;
      let linesAtValue = 0;
      const lines = [];
      for (let i = 0; i < items.length; ++i) {
        const item = items[i];
        let comment = null;
        if (identity.isNode(item)) {
          if (item.spaceBefore)
            lines.push("");
          addCommentBefore(ctx, lines, item.commentBefore, false);
          if (item.comment)
            comment = item.comment;
        } else if (identity.isPair(item)) {
          const ik = identity.isNode(item.key) ? item.key : null;
          if (ik) {
            if (ik.spaceBefore)
              lines.push("");
            addCommentBefore(ctx, lines, ik.commentBefore, false);
            if (ik.comment)
              reqNewline = true;
          }
          const iv = identity.isNode(item.value) ? item.value : null;
          if (iv) {
            if (iv.comment)
              comment = iv.comment;
            if (iv.commentBefore)
              reqNewline = true;
          } else if (item.value == null && ik?.comment) {
            comment = ik.comment;
          }
        }
        if (comment)
          reqNewline = true;
        let str = stringify.stringify(item, itemCtx, () => comment = null);
        reqNewline || (reqNewline = lines.length > linesAtValue || str.includes("\n"));
        if (i < items.length - 1) {
          str += ",";
        } else if (ctx.options.trailingComma) {
          if (ctx.options.lineWidth > 0) {
            reqNewline || (reqNewline = lines.reduce((sum, line) => sum + line.length + 2, 2) + (str.length + 2) > ctx.options.lineWidth);
          }
          if (reqNewline) {
            str += ",";
          }
        }
        if (comment)
          str += stringifyComment.lineComment(str, itemIndent, commentString(comment));
        lines.push(str);
        linesAtValue = lines.length;
      }
      const { start, end } = flowChars;
      if (lines.length === 0) {
        return start + end;
      } else {
        if (!reqNewline) {
          const len = lines.reduce((sum, line) => sum + line.length + 2, 2);
          reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
        }
        if (reqNewline) {
          let str = start;
          for (const line of lines)
            str += line ? `
${indentStep}${indent}${line}` : "\n";
          return `${str}
${indent}${end}`;
        } else {
          return `${start}${fcPadding}${lines.join(" ")}${fcPadding}${end}`;
        }
      }
    }
    function addCommentBefore({ indent, options: { commentString } }, lines, comment, chompKeep) {
      if (comment && chompKeep)
        comment = comment.replace(/^\n+/, "");
      if (comment) {
        const ic = stringifyComment.indentComment(commentString(comment), indent);
        lines.push(ic.trimStart());
      }
    }
    exports.stringifyCollection = stringifyCollection;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/YAMLMap.js
var require_YAMLMap = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/YAMLMap.js"(exports) {
    "use strict";
    var stringifyCollection = require_stringifyCollection();
    var addPairToJSMap = require_addPairToJSMap();
    var Collection = require_Collection();
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar = require_Scalar();
    function findPair(items, key) {
      const k = identity.isScalar(key) ? key.value : key;
      for (const it of items) {
        if (identity.isPair(it)) {
          if (it.key === key || it.key === k)
            return it;
          if (identity.isScalar(it.key) && it.key.value === k)
            return it;
        }
      }
      return void 0;
    }
    var YAMLMap = class extends Collection.Collection {
      static get tagName() {
        return "tag:yaml.org,2002:map";
      }
      constructor(schema) {
        super(identity.MAP, schema);
        this.items = [];
      }
      /**
       * A generic collection parsing method that can be extended
       * to other node classes that inherit from YAMLMap
       */
      static from(schema, obj, ctx) {
        const { keepUndefined, replacer } = ctx;
        const map = new this(schema);
        const add = (key, value) => {
          if (typeof replacer === "function")
            value = replacer.call(obj, key, value);
          else if (Array.isArray(replacer) && !replacer.includes(key))
            return;
          if (value !== void 0 || keepUndefined)
            map.items.push(Pair.createPair(key, value, ctx));
        };
        if (obj instanceof Map) {
          for (const [key, value] of obj)
            add(key, value);
        } else if (obj && typeof obj === "object") {
          for (const key of Object.keys(obj))
            add(key, obj[key]);
        }
        if (typeof schema.sortMapEntries === "function") {
          map.items.sort(schema.sortMapEntries);
        }
        return map;
      }
      /**
       * Adds a value to the collection.
       *
       * @param overwrite - If not set `true`, using a key that is already in the
       *   collection will throw. Otherwise, overwrites the previous value.
       */
      add(pair, overwrite) {
        let _pair;
        if (identity.isPair(pair))
          _pair = pair;
        else if (!pair || typeof pair !== "object" || !("key" in pair)) {
          _pair = new Pair.Pair(pair, pair?.value);
        } else
          _pair = new Pair.Pair(pair.key, pair.value);
        const prev = findPair(this.items, _pair.key);
        const sortEntries = this.schema?.sortMapEntries;
        if (prev) {
          if (!overwrite)
            throw new Error(`Key ${_pair.key} already set`);
          if (identity.isScalar(prev.value) && Scalar.isScalarValue(_pair.value))
            prev.value.value = _pair.value;
          else
            prev.value = _pair.value;
        } else if (sortEntries) {
          const i = this.items.findIndex((item) => sortEntries(_pair, item) < 0);
          if (i === -1)
            this.items.push(_pair);
          else
            this.items.splice(i, 0, _pair);
        } else {
          this.items.push(_pair);
        }
      }
      delete(key) {
        const it = findPair(this.items, key);
        if (!it)
          return false;
        const del = this.items.splice(this.items.indexOf(it), 1);
        return del.length > 0;
      }
      get(key, keepScalar) {
        const it = findPair(this.items, key);
        const node = it?.value;
        return (!keepScalar && identity.isScalar(node) ? node.value : node) ?? void 0;
      }
      has(key) {
        return !!findPair(this.items, key);
      }
      set(key, value) {
        this.add(new Pair.Pair(key, value), true);
      }
      /**
       * @param ctx - Conversion context, originally set in Document#toJS()
       * @param {Class} Type - If set, forces the returned collection type
       * @returns Instance of Type, Map, or Object
       */
      toJSON(_, ctx, Type) {
        const map = Type ? new Type() : ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
        if (ctx?.onCreate)
          ctx.onCreate(map);
        for (const item of this.items)
          addPairToJSMap.addPairToJSMap(ctx, map, item);
        return map;
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        for (const item of this.items) {
          if (!identity.isPair(item))
            throw new Error(`Map items must all be pairs; found ${JSON.stringify(item)} instead`);
        }
        if (!ctx.allNullValues && this.hasAllNullValues(false))
          ctx = Object.assign({}, ctx, { allNullValues: true });
        return stringifyCollection.stringifyCollection(this, ctx, {
          blockItemPrefix: "",
          flowChars: { start: "{", end: "}" },
          itemIndent: ctx.indent || "",
          onChompKeep,
          onComment
        });
      }
    };
    exports.YAMLMap = YAMLMap;
    exports.findPair = findPair;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/common/map.js
var require_map = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/common/map.js"(exports) {
    "use strict";
    var identity = require_identity();
    var YAMLMap = require_YAMLMap();
    var map = {
      collection: "map",
      default: true,
      nodeClass: YAMLMap.YAMLMap,
      tag: "tag:yaml.org,2002:map",
      resolve(map2, onError) {
        if (!identity.isMap(map2))
          onError("Expected a mapping for this tag");
        return map2;
      },
      createNode: (schema, obj, ctx) => YAMLMap.YAMLMap.from(schema, obj, ctx)
    };
    exports.map = map;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/YAMLSeq.js
var require_YAMLSeq = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/nodes/YAMLSeq.js"(exports) {
    "use strict";
    var createNode = require_createNode();
    var stringifyCollection = require_stringifyCollection();
    var Collection = require_Collection();
    var identity = require_identity();
    var Scalar = require_Scalar();
    var toJS = require_toJS();
    var YAMLSeq = class extends Collection.Collection {
      static get tagName() {
        return "tag:yaml.org,2002:seq";
      }
      constructor(schema) {
        super(identity.SEQ, schema);
        this.items = [];
      }
      add(value) {
        this.items.push(value);
      }
      /**
       * Removes a value from the collection.
       *
       * `key` must contain a representation of an integer for this to succeed.
       * It may be wrapped in a `Scalar`.
       *
       * @returns `true` if the item was found and removed.
       */
      delete(key) {
        const idx = asItemIndex(key);
        if (typeof idx !== "number")
          return false;
        const del = this.items.splice(idx, 1);
        return del.length > 0;
      }
      get(key, keepScalar) {
        const idx = asItemIndex(key);
        if (typeof idx !== "number")
          return void 0;
        const it = this.items[idx];
        return !keepScalar && identity.isScalar(it) ? it.value : it;
      }
      /**
       * Checks if the collection includes a value with the key `key`.
       *
       * `key` must contain a representation of an integer for this to succeed.
       * It may be wrapped in a `Scalar`.
       */
      has(key) {
        const idx = asItemIndex(key);
        return typeof idx === "number" && idx < this.items.length;
      }
      /**
       * Sets a value in this collection. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       *
       * If `key` does not contain a representation of an integer, this will throw.
       * It may be wrapped in a `Scalar`.
       */
      set(key, value) {
        const idx = asItemIndex(key);
        if (typeof idx !== "number")
          throw new Error(`Expected a valid index, not ${key}.`);
        const prev = this.items[idx];
        if (identity.isScalar(prev) && Scalar.isScalarValue(value))
          prev.value = value;
        else
          this.items[idx] = value;
      }
      toJSON(_, ctx) {
        const seq = [];
        if (ctx?.onCreate)
          ctx.onCreate(seq);
        let i = 0;
        for (const item of this.items)
          seq.push(toJS.toJS(item, String(i++), ctx));
        return seq;
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        return stringifyCollection.stringifyCollection(this, ctx, {
          blockItemPrefix: "- ",
          flowChars: { start: "[", end: "]" },
          itemIndent: (ctx.indent || "") + "  ",
          onChompKeep,
          onComment
        });
      }
      static from(schema, obj, ctx) {
        const { replacer } = ctx;
        const seq = new this(schema);
        if (obj && Symbol.iterator in Object(obj)) {
          let i = 0;
          for (let it of obj) {
            if (typeof replacer === "function") {
              const key = obj instanceof Set ? it : String(i++);
              it = replacer.call(obj, key, it);
            }
            seq.items.push(createNode.createNode(it, void 0, ctx));
          }
        }
        return seq;
      }
    };
    function asItemIndex(key) {
      let idx = identity.isScalar(key) ? key.value : key;
      if (idx && typeof idx === "string")
        idx = Number(idx);
      return typeof idx === "number" && Number.isInteger(idx) && idx >= 0 ? idx : null;
    }
    exports.YAMLSeq = YAMLSeq;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/common/seq.js
var require_seq = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/common/seq.js"(exports) {
    "use strict";
    var identity = require_identity();
    var YAMLSeq = require_YAMLSeq();
    var seq = {
      collection: "seq",
      default: true,
      nodeClass: YAMLSeq.YAMLSeq,
      tag: "tag:yaml.org,2002:seq",
      resolve(seq2, onError) {
        if (!identity.isSeq(seq2))
          onError("Expected a sequence for this tag");
        return seq2;
      },
      createNode: (schema, obj, ctx) => YAMLSeq.YAMLSeq.from(schema, obj, ctx)
    };
    exports.seq = seq;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/common/string.js
var require_string = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/common/string.js"(exports) {
    "use strict";
    var stringifyString = require_stringifyString();
    var string = {
      identify: (value) => typeof value === "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (str) => str,
      stringify(item, ctx, onComment, onChompKeep) {
        ctx = Object.assign({ actualString: true }, ctx);
        return stringifyString.stringifyString(item, ctx, onComment, onChompKeep);
      }
    };
    exports.string = string;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/common/null.js
var require_null = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/common/null.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var nullTag = {
      identify: (value) => value == null,
      createNode: () => new Scalar.Scalar(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^(?:~|[Nn]ull|NULL)?$/,
      resolve: () => new Scalar.Scalar(null),
      stringify: ({ source }, ctx) => typeof source === "string" && nullTag.test.test(source) ? source : ctx.options.nullStr
    };
    exports.nullTag = nullTag;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/core/bool.js
var require_bool = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/core/bool.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var boolTag = {
      identify: (value) => typeof value === "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
      resolve: (str) => new Scalar.Scalar(str[0] === "t" || str[0] === "T"),
      stringify({ source, value }, ctx) {
        if (source && boolTag.test.test(source)) {
          const sv = source[0] === "t" || source[0] === "T";
          if (value === sv)
            return source;
        }
        return value ? ctx.options.trueStr : ctx.options.falseStr;
      }
    };
    exports.boolTag = boolTag;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/stringify/stringifyNumber.js
var require_stringifyNumber = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/stringify/stringifyNumber.js"(exports) {
    "use strict";
    function stringifyNumber({ format, minFractionDigits, tag, value }) {
      if (typeof value === "bigint")
        return String(value);
      const num = typeof value === "number" ? value : Number(value);
      if (!isFinite(num))
        return isNaN(num) ? ".nan" : num < 0 ? "-.inf" : ".inf";
      let n = Object.is(value, -0) ? "-0" : JSON.stringify(value);
      if (!format && minFractionDigits && (!tag || tag === "tag:yaml.org,2002:float") && /^-?\d/.test(n) && !n.includes("e")) {
        let i = n.indexOf(".");
        if (i < 0) {
          i = n.length;
          n += ".";
        }
        let d = minFractionDigits - (n.length - i - 1);
        while (d-- > 0)
          n += "0";
      }
      return n;
    }
    exports.stringifyNumber = stringifyNumber;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/core/float.js
var require_float = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/core/float.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var stringifyNumber = require_stringifyNumber();
    var floatNaN = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
      resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
      stringify: stringifyNumber.stringifyNumber
    };
    var floatExp = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "EXP",
      test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
      resolve: (str) => parseFloat(str),
      stringify(node) {
        const num = Number(node.value);
        return isFinite(num) ? num.toExponential() : stringifyNumber.stringifyNumber(node);
      }
    };
    var float = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
      resolve(str) {
        const node = new Scalar.Scalar(parseFloat(str));
        const dot = str.indexOf(".");
        if (dot !== -1 && str[str.length - 1] === "0")
          node.minFractionDigits = str.length - dot - 1;
        return node;
      },
      stringify: stringifyNumber.stringifyNumber
    };
    exports.float = float;
    exports.floatExp = floatExp;
    exports.floatNaN = floatNaN;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/core/int.js
var require_int = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/core/int.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
    var intResolve = (str, offset, radix, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str.substring(offset), radix);
    function intStringify(node, radix, prefix) {
      const { value } = node;
      if (intIdentify(value) && value >= 0)
        return prefix + value.toString(radix);
      return stringifyNumber.stringifyNumber(node);
    }
    var intOct = {
      identify: (value) => intIdentify(value) && value >= 0,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "OCT",
      test: /^0o[0-7]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 8, opt),
      stringify: (node) => intStringify(node, 8, "0o")
    };
    var int = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^[-+]?[0-9]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
      stringify: stringifyNumber.stringifyNumber
    };
    var intHex = {
      identify: (value) => intIdentify(value) && value >= 0,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "HEX",
      test: /^0x[0-9a-fA-F]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
      stringify: (node) => intStringify(node, 16, "0x")
    };
    exports.int = int;
    exports.intHex = intHex;
    exports.intOct = intOct;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/core/schema.js
var require_schema = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/core/schema.js"(exports) {
    "use strict";
    var map = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string = require_string();
    var bool = require_bool();
    var float = require_float();
    var int = require_int();
    var schema = [
      map.map,
      seq.seq,
      string.string,
      _null.nullTag,
      bool.boolTag,
      int.intOct,
      int.int,
      int.intHex,
      float.floatNaN,
      float.floatExp,
      float.float
    ];
    exports.schema = schema;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/json/schema.js
var require_schema2 = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/json/schema.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var map = require_map();
    var seq = require_seq();
    function intIdentify(value) {
      return typeof value === "bigint" || Number.isInteger(value);
    }
    var stringifyJSON = ({ value }) => JSON.stringify(value);
    var jsonScalars = [
      {
        identify: (value) => typeof value === "string",
        default: true,
        tag: "tag:yaml.org,2002:str",
        resolve: (str) => str,
        stringify: stringifyJSON
      },
      {
        identify: (value) => value == null,
        createNode: () => new Scalar.Scalar(null),
        default: true,
        tag: "tag:yaml.org,2002:null",
        test: /^null$/,
        resolve: () => null,
        stringify: stringifyJSON
      },
      {
        identify: (value) => typeof value === "boolean",
        default: true,
        tag: "tag:yaml.org,2002:bool",
        test: /^true$|^false$/,
        resolve: (str) => str === "true",
        stringify: stringifyJSON
      },
      {
        identify: intIdentify,
        default: true,
        tag: "tag:yaml.org,2002:int",
        test: /^-?(?:0|[1-9][0-9]*)$/,
        resolve: (str, _onError, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str, 10),
        stringify: ({ value }) => intIdentify(value) ? value.toString() : JSON.stringify(value)
      },
      {
        identify: (value) => typeof value === "number",
        default: true,
        tag: "tag:yaml.org,2002:float",
        test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
        resolve: (str) => parseFloat(str),
        stringify: stringifyJSON
      }
    ];
    var jsonError = {
      default: true,
      tag: "",
      test: /^/,
      resolve(str, onError) {
        onError(`Unresolved plain scalar ${JSON.stringify(str)}`);
        return str;
      }
    };
    var schema = [map.map, seq.seq].concat(jsonScalars, jsonError);
    exports.schema = schema;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/binary.js
var require_binary = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/binary.js"(exports) {
    "use strict";
    var node_buffer = __require("buffer");
    var Scalar = require_Scalar();
    var stringifyString = require_stringifyString();
    var binary = {
      identify: (value) => value instanceof Uint8Array,
      // Buffer inherits from Uint8Array
      default: false,
      tag: "tag:yaml.org,2002:binary",
      /**
       * Returns a Buffer in node and an Uint8Array in browsers
       *
       * To use the resulting buffer as an image, you'll want to do something like:
       *
       *   const blob = new Blob([buffer], { type: 'image/jpeg' })
       *   document.querySelector('#photo').src = URL.createObjectURL(blob)
       */
      resolve(src, onError) {
        if (typeof node_buffer.Buffer === "function") {
          return node_buffer.Buffer.from(src, "base64");
        } else if (typeof atob === "function") {
          const str = atob(src.replace(/[\n\r]/g, ""));
          const buffer = new Uint8Array(str.length);
          for (let i = 0; i < str.length; ++i)
            buffer[i] = str.charCodeAt(i);
          return buffer;
        } else {
          onError("This environment does not support reading binary tags; either Buffer or atob is required");
          return src;
        }
      },
      stringify({ comment, type, value }, ctx, onComment, onChompKeep) {
        if (!value)
          return "";
        const buf = value;
        let str;
        if (typeof node_buffer.Buffer === "function") {
          str = buf instanceof node_buffer.Buffer ? buf.toString("base64") : node_buffer.Buffer.from(buf.buffer).toString("base64");
        } else if (typeof btoa === "function") {
          let s = "";
          for (let i = 0; i < buf.length; ++i)
            s += String.fromCharCode(buf[i]);
          str = btoa(s);
        } else {
          throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
        }
        type ?? (type = Scalar.Scalar.BLOCK_LITERAL);
        if (type !== Scalar.Scalar.QUOTE_DOUBLE) {
          const lineWidth = Math.max(ctx.options.lineWidth - ctx.indent.length, ctx.options.minContentWidth);
          const n = Math.ceil(str.length / lineWidth);
          const lines = new Array(n);
          for (let i = 0, o = 0; i < n; ++i, o += lineWidth) {
            lines[i] = str.substr(o, lineWidth);
          }
          str = lines.join(type === Scalar.Scalar.BLOCK_LITERAL ? "\n" : " ");
        }
        return stringifyString.stringifyString({ comment, type, value: str }, ctx, onComment, onChompKeep);
      }
    };
    exports.binary = binary;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/pairs.js
var require_pairs = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/pairs.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar = require_Scalar();
    var YAMLSeq = require_YAMLSeq();
    function resolvePairs(seq, onError) {
      if (identity.isSeq(seq)) {
        for (let i = 0; i < seq.items.length; ++i) {
          let item = seq.items[i];
          if (identity.isPair(item))
            continue;
          else if (identity.isMap(item)) {
            if (item.items.length > 1)
              onError("Each pair must have its own sequence indicator");
            const pair = item.items[0] || new Pair.Pair(new Scalar.Scalar(null));
            if (item.commentBefore)
              pair.key.commentBefore = pair.key.commentBefore ? `${item.commentBefore}
${pair.key.commentBefore}` : item.commentBefore;
            if (item.comment) {
              const cn = pair.value ?? pair.key;
              cn.comment = cn.comment ? `${item.comment}
${cn.comment}` : item.comment;
            }
            item = pair;
          }
          seq.items[i] = identity.isPair(item) ? item : new Pair.Pair(item);
        }
      } else
        onError("Expected a sequence for this tag");
      return seq;
    }
    function createPairs(schema, iterable, ctx) {
      const { replacer } = ctx;
      const pairs2 = new YAMLSeq.YAMLSeq(schema);
      pairs2.tag = "tag:yaml.org,2002:pairs";
      let i = 0;
      if (iterable && Symbol.iterator in Object(iterable))
        for (let it of iterable) {
          if (typeof replacer === "function")
            it = replacer.call(iterable, String(i++), it);
          let key, value;
          if (Array.isArray(it)) {
            if (it.length === 2) {
              key = it[0];
              value = it[1];
            } else
              throw new TypeError(`Expected [key, value] tuple: ${it}`);
          } else if (it && it instanceof Object) {
            const keys = Object.keys(it);
            if (keys.length === 1) {
              key = keys[0];
              value = it[key];
            } else {
              throw new TypeError(`Expected tuple with one key, not ${keys.length} keys`);
            }
          } else {
            key = it;
          }
          pairs2.items.push(Pair.createPair(key, value, ctx));
        }
      return pairs2;
    }
    var pairs = {
      collection: "seq",
      default: false,
      tag: "tag:yaml.org,2002:pairs",
      resolve: resolvePairs,
      createNode: createPairs
    };
    exports.createPairs = createPairs;
    exports.pairs = pairs;
    exports.resolvePairs = resolvePairs;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/omap.js
var require_omap = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/omap.js"(exports) {
    "use strict";
    var identity = require_identity();
    var toJS = require_toJS();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var pairs = require_pairs();
    var YAMLOMap = class _YAMLOMap extends YAMLSeq.YAMLSeq {
      constructor() {
        super();
        this.add = YAMLMap.YAMLMap.prototype.add.bind(this);
        this.delete = YAMLMap.YAMLMap.prototype.delete.bind(this);
        this.get = YAMLMap.YAMLMap.prototype.get.bind(this);
        this.has = YAMLMap.YAMLMap.prototype.has.bind(this);
        this.set = YAMLMap.YAMLMap.prototype.set.bind(this);
        this.tag = _YAMLOMap.tag;
      }
      /**
       * If `ctx` is given, the return type is actually `Map<unknown, unknown>`,
       * but TypeScript won't allow widening the signature of a child method.
       */
      toJSON(_, ctx) {
        if (!ctx)
          return super.toJSON(_);
        const map = /* @__PURE__ */ new Map();
        if (ctx?.onCreate)
          ctx.onCreate(map);
        for (const pair of this.items) {
          let key, value;
          if (identity.isPair(pair)) {
            key = toJS.toJS(pair.key, "", ctx);
            value = toJS.toJS(pair.value, key, ctx);
          } else {
            key = toJS.toJS(pair, "", ctx);
          }
          if (map.has(key))
            throw new Error("Ordered maps must not include duplicate keys");
          map.set(key, value);
        }
        return map;
      }
      static from(schema, iterable, ctx) {
        const pairs$1 = pairs.createPairs(schema, iterable, ctx);
        const omap2 = new this();
        omap2.items = pairs$1.items;
        return omap2;
      }
    };
    YAMLOMap.tag = "tag:yaml.org,2002:omap";
    var omap = {
      collection: "seq",
      identify: (value) => value instanceof Map,
      nodeClass: YAMLOMap,
      default: false,
      tag: "tag:yaml.org,2002:omap",
      resolve(seq, onError) {
        const pairs$1 = pairs.resolvePairs(seq, onError);
        const seenKeys = [];
        for (const { key } of pairs$1.items) {
          if (identity.isScalar(key)) {
            if (seenKeys.includes(key.value)) {
              onError(`Ordered maps must not include duplicate keys: ${key.value}`);
            } else {
              seenKeys.push(key.value);
            }
          }
        }
        return Object.assign(new YAMLOMap(), pairs$1);
      },
      createNode: (schema, iterable, ctx) => YAMLOMap.from(schema, iterable, ctx)
    };
    exports.YAMLOMap = YAMLOMap;
    exports.omap = omap;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/bool.js
var require_bool2 = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/bool.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    function boolStringify({ value, source }, ctx) {
      const boolObj = value ? trueTag : falseTag;
      if (source && boolObj.test.test(source))
        return source;
      return value ? ctx.options.trueStr : ctx.options.falseStr;
    }
    var trueTag = {
      identify: (value) => value === true,
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
      resolve: () => new Scalar.Scalar(true),
      stringify: boolStringify
    };
    var falseTag = {
      identify: (value) => value === false,
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
      resolve: () => new Scalar.Scalar(false),
      stringify: boolStringify
    };
    exports.falseTag = falseTag;
    exports.trueTag = trueTag;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/float.js
var require_float2 = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/float.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var stringifyNumber = require_stringifyNumber();
    var floatNaN = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
      resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
      stringify: stringifyNumber.stringifyNumber
    };
    var floatExp = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "EXP",
      test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
      resolve: (str) => parseFloat(str.replace(/_/g, "")),
      stringify(node) {
        const num = Number(node.value);
        return isFinite(num) ? num.toExponential() : stringifyNumber.stringifyNumber(node);
      }
    };
    var float = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
      resolve(str) {
        const node = new Scalar.Scalar(parseFloat(str.replace(/_/g, "")));
        const dot = str.indexOf(".");
        if (dot !== -1) {
          const f = str.substring(dot + 1).replace(/_/g, "");
          if (f[f.length - 1] === "0")
            node.minFractionDigits = f.length;
        }
        return node;
      },
      stringify: stringifyNumber.stringifyNumber
    };
    exports.float = float;
    exports.floatExp = floatExp;
    exports.floatNaN = floatNaN;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/int.js
var require_int2 = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/int.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
    function intResolve(str, offset, radix, { intAsBigInt }) {
      const sign = str[0];
      if (sign === "-" || sign === "+")
        offset += 1;
      str = str.substring(offset).replace(/_/g, "");
      if (intAsBigInt) {
        switch (radix) {
          case 2:
            str = `0b${str}`;
            break;
          case 8:
            str = `0o${str}`;
            break;
          case 16:
            str = `0x${str}`;
            break;
        }
        const n2 = BigInt(str);
        return sign === "-" ? BigInt(-1) * n2 : n2;
      }
      const n = parseInt(str, radix);
      return sign === "-" ? -1 * n : n;
    }
    function intStringify(node, radix, prefix) {
      const { value } = node;
      if (intIdentify(value)) {
        const str = value.toString(radix);
        return value < 0 ? "-" + prefix + str.substr(1) : prefix + str;
      }
      return stringifyNumber.stringifyNumber(node);
    }
    var intBin = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "BIN",
      test: /^[-+]?0b[0-1_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 2, opt),
      stringify: (node) => intStringify(node, 2, "0b")
    };
    var intOct = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "OCT",
      test: /^[-+]?0[0-7_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 1, 8, opt),
      stringify: (node) => intStringify(node, 8, "0")
    };
    var int = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^[-+]?[0-9][0-9_]*$/,
      resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
      stringify: stringifyNumber.stringifyNumber
    };
    var intHex = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "HEX",
      test: /^[-+]?0x[0-9a-fA-F_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
      stringify: (node) => intStringify(node, 16, "0x")
    };
    exports.int = int;
    exports.intBin = intBin;
    exports.intHex = intHex;
    exports.intOct = intOct;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/set.js
var require_set = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/set.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var YAMLSet = class _YAMLSet extends YAMLMap.YAMLMap {
      constructor(schema) {
        super(schema);
        this.tag = _YAMLSet.tag;
      }
      add(key) {
        let pair;
        if (identity.isPair(key))
          pair = key;
        else if (key && typeof key === "object" && "key" in key && "value" in key && key.value === null)
          pair = new Pair.Pair(key.key, null);
        else
          pair = new Pair.Pair(key, null);
        const prev = YAMLMap.findPair(this.items, pair.key);
        if (!prev)
          this.items.push(pair);
      }
      /**
       * If `keepPair` is `true`, returns the Pair matching `key`.
       * Otherwise, returns the value of that Pair's key.
       */
      get(key, keepPair) {
        const pair = YAMLMap.findPair(this.items, key);
        return !keepPair && identity.isPair(pair) ? identity.isScalar(pair.key) ? pair.key.value : pair.key : pair;
      }
      set(key, value) {
        if (typeof value !== "boolean")
          throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof value}`);
        const prev = YAMLMap.findPair(this.items, key);
        if (prev && !value) {
          this.items.splice(this.items.indexOf(prev), 1);
        } else if (!prev && value) {
          this.items.push(new Pair.Pair(key));
        }
      }
      toJSON(_, ctx) {
        return super.toJSON(_, ctx, Set);
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        if (this.hasAllNullValues(true))
          return super.toString(Object.assign({}, ctx, { allNullValues: true }), onComment, onChompKeep);
        else
          throw new Error("Set items must all have null values");
      }
      static from(schema, iterable, ctx) {
        const { replacer } = ctx;
        const set2 = new this(schema);
        if (iterable && Symbol.iterator in Object(iterable))
          for (let value of iterable) {
            if (typeof replacer === "function")
              value = replacer.call(iterable, value, value);
            set2.items.push(Pair.createPair(value, null, ctx));
          }
        return set2;
      }
    };
    YAMLSet.tag = "tag:yaml.org,2002:set";
    var set = {
      collection: "map",
      identify: (value) => value instanceof Set,
      nodeClass: YAMLSet,
      default: false,
      tag: "tag:yaml.org,2002:set",
      createNode: (schema, iterable, ctx) => YAMLSet.from(schema, iterable, ctx),
      resolve(map, onError) {
        if (identity.isMap(map)) {
          if (map.hasAllNullValues(true))
            return Object.assign(new YAMLSet(), map);
          else
            onError("Set items must all have null values");
        } else
          onError("Expected a mapping for this tag");
        return map;
      }
    };
    exports.YAMLSet = YAMLSet;
    exports.set = set;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/timestamp.js
var require_timestamp = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/timestamp.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    function parseSexagesimal(str, asBigInt) {
      const sign = str[0];
      const parts = sign === "-" || sign === "+" ? str.substring(1) : str;
      const num = (n) => asBigInt ? BigInt(n) : Number(n);
      const res = parts.replace(/_/g, "").split(":").reduce((res2, p) => res2 * num(60) + num(p), num(0));
      return sign === "-" ? num(-1) * res : res;
    }
    function stringifySexagesimal(node) {
      let { value } = node;
      let num = (n) => n;
      if (typeof value === "bigint")
        num = (n) => BigInt(n);
      else if (isNaN(value) || !isFinite(value))
        return stringifyNumber.stringifyNumber(node);
      let sign = "";
      if (value < 0) {
        sign = "-";
        value *= num(-1);
      }
      const _60 = num(60);
      const parts = [value % _60];
      if (value < 60) {
        parts.unshift(0);
      } else {
        value = (value - parts[0]) / _60;
        parts.unshift(value % _60);
        if (value >= 60) {
          value = (value - parts[0]) / _60;
          parts.unshift(value);
        }
      }
      return sign + parts.map((n) => String(n).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
    }
    var intTime = {
      identify: (value) => typeof value === "bigint" || Number.isInteger(value),
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "TIME",
      test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
      resolve: (str, _onError, { intAsBigInt }) => parseSexagesimal(str, intAsBigInt),
      stringify: stringifySexagesimal
    };
    var floatTime = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "TIME",
      test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
      resolve: (str) => parseSexagesimal(str, false),
      stringify: stringifySexagesimal
    };
    var timestamp = {
      identify: (value) => value instanceof Date,
      default: true,
      tag: "tag:yaml.org,2002:timestamp",
      // If the time zone is omitted, the timestamp is assumed to be specified in UTC. The time part
      // may be omitted altogether, resulting in a date format. In such a case, the time part is
      // assumed to be 00:00:00Z (start of day, UTC).
      test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
      resolve(str) {
        const match = str.match(timestamp.test);
        if (!match)
          throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
        const [, year, month, day, hour, minute, second] = match.map(Number);
        const millisec = match[7] ? Number((match[7] + "00").substr(1, 3)) : 0;
        let date = Date.UTC(year, month - 1, day, hour || 0, minute || 0, second || 0, millisec);
        const tz = match[8];
        if (tz && tz !== "Z") {
          let d = parseSexagesimal(tz, false);
          if (Math.abs(d) < 30)
            d *= 60;
          date -= 6e4 * d;
        }
        return new Date(date);
      },
      stringify: ({ value }) => value?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
    };
    exports.floatTime = floatTime;
    exports.intTime = intTime;
    exports.timestamp = timestamp;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/schema.js
var require_schema3 = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/yaml-1.1/schema.js"(exports) {
    "use strict";
    var map = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string = require_string();
    var binary = require_binary();
    var bool = require_bool2();
    var float = require_float2();
    var int = require_int2();
    var merge = require_merge();
    var omap = require_omap();
    var pairs = require_pairs();
    var set = require_set();
    var timestamp = require_timestamp();
    var schema = [
      map.map,
      seq.seq,
      string.string,
      _null.nullTag,
      bool.trueTag,
      bool.falseTag,
      int.intBin,
      int.intOct,
      int.int,
      int.intHex,
      float.floatNaN,
      float.floatExp,
      float.float,
      binary.binary,
      merge.merge,
      omap.omap,
      pairs.pairs,
      set.set,
      timestamp.intTime,
      timestamp.floatTime,
      timestamp.timestamp
    ];
    exports.schema = schema;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/tags.js
var require_tags = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/tags.js"(exports) {
    "use strict";
    var map = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string = require_string();
    var bool = require_bool();
    var float = require_float();
    var int = require_int();
    var schema = require_schema();
    var schema$1 = require_schema2();
    var binary = require_binary();
    var merge = require_merge();
    var omap = require_omap();
    var pairs = require_pairs();
    var schema$2 = require_schema3();
    var set = require_set();
    var timestamp = require_timestamp();
    var schemas = /* @__PURE__ */ new Map([
      ["core", schema.schema],
      ["failsafe", [map.map, seq.seq, string.string]],
      ["json", schema$1.schema],
      ["yaml11", schema$2.schema],
      ["yaml-1.1", schema$2.schema]
    ]);
    var tagsByName = {
      binary: binary.binary,
      bool: bool.boolTag,
      float: float.float,
      floatExp: float.floatExp,
      floatNaN: float.floatNaN,
      floatTime: timestamp.floatTime,
      int: int.int,
      intHex: int.intHex,
      intOct: int.intOct,
      intTime: timestamp.intTime,
      map: map.map,
      merge: merge.merge,
      null: _null.nullTag,
      omap: omap.omap,
      pairs: pairs.pairs,
      seq: seq.seq,
      set: set.set,
      timestamp: timestamp.timestamp
    };
    var coreKnownTags = {
      "tag:yaml.org,2002:binary": binary.binary,
      "tag:yaml.org,2002:merge": merge.merge,
      "tag:yaml.org,2002:omap": omap.omap,
      "tag:yaml.org,2002:pairs": pairs.pairs,
      "tag:yaml.org,2002:set": set.set,
      "tag:yaml.org,2002:timestamp": timestamp.timestamp
    };
    function getTags(customTags, schemaName, addMergeTag) {
      const schemaTags = schemas.get(schemaName);
      if (schemaTags && !customTags) {
        return addMergeTag && !schemaTags.includes(merge.merge) ? schemaTags.concat(merge.merge) : schemaTags.slice();
      }
      let tags = schemaTags;
      if (!tags) {
        if (Array.isArray(customTags))
          tags = [];
        else {
          const keys = Array.from(schemas.keys()).filter((key) => key !== "yaml11").map((key) => JSON.stringify(key)).join(", ");
          throw new Error(`Unknown schema "${schemaName}"; use one of ${keys} or define customTags array`);
        }
      }
      if (Array.isArray(customTags)) {
        for (const tag of customTags)
          tags = tags.concat(tag);
      } else if (typeof customTags === "function") {
        tags = customTags(tags.slice());
      }
      if (addMergeTag)
        tags = tags.concat(merge.merge);
      return tags.reduce((tags2, tag) => {
        const tagObj = typeof tag === "string" ? tagsByName[tag] : tag;
        if (!tagObj) {
          const tagName = JSON.stringify(tag);
          const keys = Object.keys(tagsByName).map((key) => JSON.stringify(key)).join(", ");
          throw new Error(`Unknown custom tag ${tagName}; use one of ${keys}`);
        }
        if (!tags2.includes(tagObj))
          tags2.push(tagObj);
        return tags2;
      }, []);
    }
    exports.coreKnownTags = coreKnownTags;
    exports.getTags = getTags;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/Schema.js
var require_Schema = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/schema/Schema.js"(exports) {
    "use strict";
    var identity = require_identity();
    var map = require_map();
    var seq = require_seq();
    var string = require_string();
    var tags = require_tags();
    var sortMapEntriesByKey = (a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
    var Schema = class _Schema {
      constructor({ compat, customTags, merge, resolveKnownTags, schema, sortMapEntries, toStringDefaults }) {
        this.compat = Array.isArray(compat) ? tags.getTags(compat, "compat") : compat ? tags.getTags(null, compat) : null;
        this.name = typeof schema === "string" && schema || "core";
        this.knownTags = resolveKnownTags ? tags.coreKnownTags : {};
        this.tags = tags.getTags(customTags, this.name, merge);
        this.toStringOptions = toStringDefaults ?? null;
        Object.defineProperty(this, identity.MAP, { value: map.map });
        Object.defineProperty(this, identity.SCALAR, { value: string.string });
        Object.defineProperty(this, identity.SEQ, { value: seq.seq });
        this.sortMapEntries = typeof sortMapEntries === "function" ? sortMapEntries : sortMapEntries === true ? sortMapEntriesByKey : null;
      }
      clone() {
        const copy = Object.create(_Schema.prototype, Object.getOwnPropertyDescriptors(this));
        copy.tags = this.tags.slice();
        return copy;
      }
    };
    exports.Schema = Schema;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/stringify/stringifyDocument.js
var require_stringifyDocument = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/stringify/stringifyDocument.js"(exports) {
    "use strict";
    var identity = require_identity();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyDocument(doc, options) {
      const lines = [];
      let hasDirectives = options.directives === true;
      if (options.directives !== false && doc.directives) {
        const dir = doc.directives.toString(doc);
        if (dir) {
          lines.push(dir);
          hasDirectives = true;
        } else if (doc.directives.docStart)
          hasDirectives = true;
      }
      if (hasDirectives)
        lines.push("---");
      const ctx = stringify.createStringifyContext(doc, options);
      const { commentString } = ctx.options;
      if (doc.commentBefore) {
        if (lines.length !== 1)
          lines.unshift("");
        const cs = commentString(doc.commentBefore);
        lines.unshift(stringifyComment.indentComment(cs, ""));
      }
      let chompKeep = false;
      let contentComment = null;
      if (doc.contents) {
        if (identity.isNode(doc.contents)) {
          if (doc.contents.spaceBefore && hasDirectives)
            lines.push("");
          if (doc.contents.commentBefore) {
            const cs = commentString(doc.contents.commentBefore);
            lines.push(stringifyComment.indentComment(cs, ""));
          }
          ctx.forceBlockIndent = !!doc.comment;
          contentComment = doc.contents.comment;
        }
        const onChompKeep = contentComment ? void 0 : () => chompKeep = true;
        let body = stringify.stringify(doc.contents, ctx, () => contentComment = null, onChompKeep);
        if (contentComment)
          body += stringifyComment.lineComment(body, "", commentString(contentComment));
        if ((body[0] === "|" || body[0] === ">") && lines[lines.length - 1] === "---") {
          lines[lines.length - 1] = `--- ${body}`;
        } else
          lines.push(body);
      } else {
        lines.push(stringify.stringify(doc.contents, ctx));
      }
      if (doc.directives?.docEnd) {
        if (doc.comment) {
          const cs = commentString(doc.comment);
          if (cs.includes("\n")) {
            lines.push("...");
            lines.push(stringifyComment.indentComment(cs, ""));
          } else {
            lines.push(`... ${cs}`);
          }
        } else {
          lines.push("...");
        }
      } else {
        let dc = doc.comment;
        if (dc && chompKeep)
          dc = dc.replace(/^\n+/, "");
        if (dc) {
          if ((!chompKeep || contentComment) && lines[lines.length - 1] !== "")
            lines.push("");
          lines.push(stringifyComment.indentComment(commentString(dc), ""));
        }
      }
      return lines.join("\n") + "\n";
    }
    exports.stringifyDocument = stringifyDocument;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/doc/Document.js
var require_Document = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/doc/Document.js"(exports) {
    "use strict";
    var Alias = require_Alias();
    var Collection = require_Collection();
    var identity = require_identity();
    var Pair = require_Pair();
    var toJS = require_toJS();
    var Schema = require_Schema();
    var stringifyDocument = require_stringifyDocument();
    var anchors = require_anchors();
    var applyReviver = require_applyReviver();
    var createNode = require_createNode();
    var directives = require_directives();
    var Document = class _Document {
      constructor(value, replacer, options) {
        this.commentBefore = null;
        this.comment = null;
        this.errors = [];
        this.warnings = [];
        Object.defineProperty(this, identity.NODE_TYPE, { value: identity.DOC });
        let _replacer = null;
        if (typeof replacer === "function" || Array.isArray(replacer)) {
          _replacer = replacer;
        } else if (options === void 0 && replacer) {
          options = replacer;
          replacer = void 0;
        }
        const opt = Object.assign({
          intAsBigInt: false,
          keepSourceTokens: false,
          logLevel: "warn",
          prettyErrors: true,
          strict: true,
          stringKeys: false,
          uniqueKeys: true,
          version: "1.2"
        }, options);
        this.options = opt;
        let { version } = opt;
        if (options?._directives) {
          this.directives = options._directives.atDocument();
          if (this.directives.yaml.explicit)
            version = this.directives.yaml.version;
        } else
          this.directives = new directives.Directives({ version });
        this.setSchema(version, options);
        this.contents = value === void 0 ? null : this.createNode(value, _replacer, options);
      }
      /**
       * Create a deep copy of this Document and its contents.
       *
       * Custom Node values that inherit from `Object` still refer to their original instances.
       */
      clone() {
        const copy = Object.create(_Document.prototype, {
          [identity.NODE_TYPE]: { value: identity.DOC }
        });
        copy.commentBefore = this.commentBefore;
        copy.comment = this.comment;
        copy.errors = this.errors.slice();
        copy.warnings = this.warnings.slice();
        copy.options = Object.assign({}, this.options);
        if (this.directives)
          copy.directives = this.directives.clone();
        copy.schema = this.schema.clone();
        copy.contents = identity.isNode(this.contents) ? this.contents.clone(copy.schema) : this.contents;
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      /** Adds a value to the document. */
      add(value) {
        if (assertCollection(this.contents))
          this.contents.add(value);
      }
      /** Adds a value to the document. */
      addIn(path, value) {
        if (assertCollection(this.contents))
          this.contents.addIn(path, value);
      }
      /**
       * Create a new `Alias` node, ensuring that the target `node` has the required anchor.
       *
       * If `node` already has an anchor, `name` is ignored.
       * Otherwise, the `node.anchor` value will be set to `name`,
       * or if an anchor with that name is already present in the document,
       * `name` will be used as a prefix for a new unique anchor.
       * If `name` is undefined, the generated anchor will use 'a' as a prefix.
       */
      createAlias(node, name2) {
        if (!node.anchor) {
          const prev = anchors.anchorNames(this);
          node.anchor = // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
          !name2 || prev.has(name2) ? anchors.findNewAnchor(name2 || "a", prev) : name2;
        }
        return new Alias.Alias(node.anchor);
      }
      createNode(value, replacer, options) {
        let _replacer = void 0;
        if (typeof replacer === "function") {
          value = replacer.call({ "": value }, "", value);
          _replacer = replacer;
        } else if (Array.isArray(replacer)) {
          const keyToStr = (v) => typeof v === "number" || v instanceof String || v instanceof Number;
          const asStr = replacer.filter(keyToStr).map(String);
          if (asStr.length > 0)
            replacer = replacer.concat(asStr);
          _replacer = replacer;
        } else if (options === void 0 && replacer) {
          options = replacer;
          replacer = void 0;
        }
        const { aliasDuplicateObjects, anchorPrefix, flow, keepUndefined, onTagObj, tag } = options ?? {};
        const { onAnchor, setAnchors, sourceObjects } = anchors.createNodeAnchors(
          this,
          // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
          anchorPrefix || "a"
        );
        const ctx = {
          aliasDuplicateObjects: aliasDuplicateObjects ?? true,
          keepUndefined: keepUndefined ?? false,
          onAnchor,
          onTagObj,
          replacer: _replacer,
          schema: this.schema,
          sourceObjects
        };
        const node = createNode.createNode(value, tag, ctx);
        if (flow && identity.isCollection(node))
          node.flow = true;
        setAnchors();
        return node;
      }
      /**
       * Convert a key and a value into a `Pair` using the current schema,
       * recursively wrapping all values as `Scalar` or `Collection` nodes.
       */
      createPair(key, value, options = {}) {
        const k = this.createNode(key, null, options);
        const v = this.createNode(value, null, options);
        return new Pair.Pair(k, v);
      }
      /**
       * Removes a value from the document.
       * @returns `true` if the item was found and removed.
       */
      delete(key) {
        return assertCollection(this.contents) ? this.contents.delete(key) : false;
      }
      /**
       * Removes a value from the document.
       * @returns `true` if the item was found and removed.
       */
      deleteIn(path) {
        if (Collection.isEmptyPath(path)) {
          if (this.contents == null)
            return false;
          this.contents = null;
          return true;
        }
        return assertCollection(this.contents) ? this.contents.deleteIn(path) : false;
      }
      /**
       * Returns item at `key`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      get(key, keepScalar) {
        return identity.isCollection(this.contents) ? this.contents.get(key, keepScalar) : void 0;
      }
      /**
       * Returns item at `path`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      getIn(path, keepScalar) {
        if (Collection.isEmptyPath(path))
          return !keepScalar && identity.isScalar(this.contents) ? this.contents.value : this.contents;
        return identity.isCollection(this.contents) ? this.contents.getIn(path, keepScalar) : void 0;
      }
      /**
       * Checks if the document includes a value with the key `key`.
       */
      has(key) {
        return identity.isCollection(this.contents) ? this.contents.has(key) : false;
      }
      /**
       * Checks if the document includes a value at `path`.
       */
      hasIn(path) {
        if (Collection.isEmptyPath(path))
          return this.contents !== void 0;
        return identity.isCollection(this.contents) ? this.contents.hasIn(path) : false;
      }
      /**
       * Sets a value in this document. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      set(key, value) {
        if (this.contents == null) {
          this.contents = Collection.collectionFromPath(this.schema, [key], value);
        } else if (assertCollection(this.contents)) {
          this.contents.set(key, value);
        }
      }
      /**
       * Sets a value in this document. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      setIn(path, value) {
        if (Collection.isEmptyPath(path)) {
          this.contents = value;
        } else if (this.contents == null) {
          this.contents = Collection.collectionFromPath(this.schema, Array.from(path), value);
        } else if (assertCollection(this.contents)) {
          this.contents.setIn(path, value);
        }
      }
      /**
       * Change the YAML version and schema used by the document.
       * A `null` version disables support for directives, explicit tags, anchors, and aliases.
       * It also requires the `schema` option to be given as a `Schema` instance value.
       *
       * Overrides all previously set schema options.
       */
      setSchema(version, options = {}) {
        if (typeof version === "number")
          version = String(version);
        let opt;
        switch (version) {
          case "1.1":
            if (this.directives)
              this.directives.yaml.version = "1.1";
            else
              this.directives = new directives.Directives({ version: "1.1" });
            opt = { resolveKnownTags: false, schema: "yaml-1.1" };
            break;
          case "1.2":
          case "next":
            if (this.directives)
              this.directives.yaml.version = version;
            else
              this.directives = new directives.Directives({ version });
            opt = { resolveKnownTags: true, schema: "core" };
            break;
          case null:
            if (this.directives)
              delete this.directives;
            opt = null;
            break;
          default: {
            const sv = JSON.stringify(version);
            throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${sv}`);
          }
        }
        if (options.schema instanceof Object)
          this.schema = options.schema;
        else if (opt)
          this.schema = new Schema.Schema(Object.assign(opt, options));
        else
          throw new Error(`With a null YAML version, the { schema: Schema } option is required`);
      }
      // json & jsonArg are only used from toJSON()
      toJS({ json, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
        const ctx = {
          anchors: /* @__PURE__ */ new Map(),
          doc: this,
          keep: !json,
          mapAsMap: mapAsMap === true,
          mapKeyWarned: false,
          maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
        };
        const res = toJS.toJS(this.contents, jsonArg ?? "", ctx);
        if (typeof onAnchor === "function")
          for (const { count, res: res2 } of ctx.anchors.values())
            onAnchor(res2, count);
        return typeof reviver === "function" ? applyReviver.applyReviver(reviver, { "": res }, "", res) : res;
      }
      /**
       * A JSON representation of the document `contents`.
       *
       * @param jsonArg Used by `JSON.stringify` to indicate the array index or
       *   property name.
       */
      toJSON(jsonArg, onAnchor) {
        return this.toJS({ json: true, jsonArg, mapAsMap: false, onAnchor });
      }
      /** A YAML representation of the document. */
      toString(options = {}) {
        if (this.errors.length > 0)
          throw new Error("Document with errors cannot be stringified");
        if ("indent" in options && (!Number.isInteger(options.indent) || Number(options.indent) <= 0)) {
          const s = JSON.stringify(options.indent);
          throw new Error(`"indent" option must be a positive integer, not ${s}`);
        }
        return stringifyDocument.stringifyDocument(this, options);
      }
    };
    function assertCollection(contents) {
      if (identity.isCollection(contents))
        return true;
      throw new Error("Expected a YAML collection as document contents");
    }
    exports.Document = Document;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/errors.js
var require_errors = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/errors.js"(exports) {
    "use strict";
    var YAMLError = class extends Error {
      constructor(name2, pos, code, message) {
        super();
        this.name = name2;
        this.code = code;
        this.message = message;
        this.pos = pos;
      }
    };
    var YAMLParseError = class extends YAMLError {
      constructor(pos, code, message) {
        super("YAMLParseError", pos, code, message);
      }
    };
    var YAMLWarning = class extends YAMLError {
      constructor(pos, code, message) {
        super("YAMLWarning", pos, code, message);
      }
    };
    var prettifyError = (src, lc) => (error) => {
      if (error.pos[0] === -1)
        return;
      error.linePos = error.pos.map((pos) => lc.linePos(pos));
      const { line, col } = error.linePos[0];
      error.message += ` at line ${line}, column ${col}`;
      let ci = col - 1;
      let lineStr = src.substring(lc.lineStarts[line - 1], lc.lineStarts[line]).replace(/[\n\r]+$/, "");
      if (ci >= 60 && lineStr.length > 80) {
        const trimStart = Math.min(ci - 39, lineStr.length - 79);
        lineStr = "\u2026" + lineStr.substring(trimStart);
        ci -= trimStart - 1;
      }
      if (lineStr.length > 80)
        lineStr = lineStr.substring(0, 79) + "\u2026";
      if (line > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
        let prev = src.substring(lc.lineStarts[line - 2], lc.lineStarts[line - 1]);
        if (prev.length > 80)
          prev = prev.substring(0, 79) + "\u2026\n";
        lineStr = prev + lineStr;
      }
      if (/[^ ]/.test(lineStr)) {
        let count = 1;
        const end = error.linePos[1];
        if (end?.line === line && end.col > col) {
          count = Math.max(1, Math.min(end.col - col, 80 - ci));
        }
        const pointer = " ".repeat(ci) + "^".repeat(count);
        error.message += `:

${lineStr}
${pointer}
`;
      }
    };
    exports.YAMLError = YAMLError;
    exports.YAMLParseError = YAMLParseError;
    exports.YAMLWarning = YAMLWarning;
    exports.prettifyError = prettifyError;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/resolve-props.js
var require_resolve_props = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/resolve-props.js"(exports) {
    "use strict";
    function resolveProps(tokens, { flow, indicator, next, offset, onError, parentIndent, startOnNewline }) {
      let spaceBefore = false;
      let atNewline = startOnNewline;
      let hasSpace = startOnNewline;
      let comment = "";
      let commentSep = "";
      let hasNewline = false;
      let reqSpace = false;
      let tab = null;
      let anchor = null;
      let tag = null;
      let newlineAfterProp = null;
      let comma = null;
      let found = null;
      let start = null;
      for (const token of tokens) {
        if (reqSpace) {
          if (token.type !== "space" && token.type !== "newline" && token.type !== "comma")
            onError(token.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
          reqSpace = false;
        }
        if (tab) {
          if (atNewline && token.type !== "comment" && token.type !== "newline") {
            onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
          }
          tab = null;
        }
        switch (token.type) {
          case "space":
            if (!flow && (indicator !== "doc-start" || next?.type !== "flow-collection") && token.source.includes("	")) {
              tab = token;
            }
            hasSpace = true;
            break;
          case "comment": {
            if (!hasSpace)
              onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const cb = token.source.substring(1) || " ";
            if (!comment)
              comment = cb;
            else
              comment += commentSep + cb;
            commentSep = "";
            atNewline = false;
            break;
          }
          case "newline":
            if (atNewline) {
              if (comment)
                comment += token.source;
              else if (!found || indicator !== "seq-item-ind")
                spaceBefore = true;
            } else
              commentSep += token.source;
            atNewline = true;
            hasNewline = true;
            if (anchor || tag)
              newlineAfterProp = token;
            hasSpace = true;
            break;
          case "anchor":
            if (anchor)
              onError(token, "MULTIPLE_ANCHORS", "A node can have at most one anchor");
            if (token.source.endsWith(":"))
              onError(token.offset + token.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true);
            anchor = token;
            start ?? (start = token.offset);
            atNewline = false;
            hasSpace = false;
            reqSpace = true;
            break;
          case "tag": {
            if (tag)
              onError(token, "MULTIPLE_TAGS", "A node can have at most one tag");
            tag = token;
            start ?? (start = token.offset);
            atNewline = false;
            hasSpace = false;
            reqSpace = true;
            break;
          }
          case indicator:
            if (anchor || tag)
              onError(token, "BAD_PROP_ORDER", `Anchors and tags must be after the ${token.source} indicator`);
            if (found)
              onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.source} in ${flow ?? "collection"}`);
            found = token;
            atNewline = indicator === "seq-item-ind" || indicator === "explicit-key-ind";
            hasSpace = false;
            break;
          case "comma":
            if (flow) {
              if (comma)
                onError(token, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`);
              comma = token;
              atNewline = false;
              hasSpace = false;
              break;
            }
          // else fallthrough
          default:
            onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.type} token`);
            atNewline = false;
            hasSpace = false;
        }
      }
      const last = tokens[tokens.length - 1];
      const end = last ? last.offset + last.source.length : offset;
      if (reqSpace && next && next.type !== "space" && next.type !== "newline" && next.type !== "comma" && (next.type !== "scalar" || next.source !== "")) {
        onError(next.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
      }
      if (tab && (atNewline && tab.indent <= parentIndent || next?.type === "block-map" || next?.type === "block-seq"))
        onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
      return {
        comma,
        found,
        spaceBefore,
        comment,
        hasNewline,
        anchor,
        tag,
        newlineAfterProp,
        end,
        start: start ?? end
      };
    }
    exports.resolveProps = resolveProps;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/util-contains-newline.js
var require_util_contains_newline = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/util-contains-newline.js"(exports) {
    "use strict";
    function containsNewline(key) {
      if (!key)
        return null;
      switch (key.type) {
        case "alias":
        case "scalar":
        case "double-quoted-scalar":
        case "single-quoted-scalar":
          if (key.source.includes("\n"))
            return true;
          if (key.end) {
            for (const st of key.end)
              if (st.type === "newline")
                return true;
          }
          return false;
        case "flow-collection":
          for (const it of key.items) {
            for (const st of it.start)
              if (st.type === "newline")
                return true;
            if (it.sep) {
              for (const st of it.sep)
                if (st.type === "newline")
                  return true;
            }
            if (containsNewline(it.key) || containsNewline(it.value))
              return true;
          }
          return false;
        default:
          return true;
      }
    }
    exports.containsNewline = containsNewline;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/util-flow-indent-check.js
var require_util_flow_indent_check = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/util-flow-indent-check.js"(exports) {
    "use strict";
    var utilContainsNewline = require_util_contains_newline();
    function flowIndentCheck(indent, fc, onError) {
      if (fc?.type === "flow-collection") {
        const end = fc.end[0];
        if (end.indent === indent && (end.source === "]" || end.source === "}") && utilContainsNewline.containsNewline(fc)) {
          const msg = "Flow end indicator should be more indented than parent";
          onError(end, "BAD_INDENT", msg, true);
        }
      }
    }
    exports.flowIndentCheck = flowIndentCheck;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/util-map-includes.js
var require_util_map_includes = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/util-map-includes.js"(exports) {
    "use strict";
    var identity = require_identity();
    function mapIncludes(ctx, items, search) {
      const { uniqueKeys } = ctx.options;
      if (uniqueKeys === false)
        return false;
      const isEqual = typeof uniqueKeys === "function" ? uniqueKeys : (a, b) => a === b || identity.isScalar(a) && identity.isScalar(b) && a.value === b.value;
      return items.some((pair) => isEqual(pair.key, search));
    }
    exports.mapIncludes = mapIncludes;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/resolve-block-map.js
var require_resolve_block_map = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/resolve-block-map.js"(exports) {
    "use strict";
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var resolveProps = require_resolve_props();
    var utilContainsNewline = require_util_contains_newline();
    var utilFlowIndentCheck = require_util_flow_indent_check();
    var utilMapIncludes = require_util_map_includes();
    var startColMsg = "All mapping items must start at the same column";
    function resolveBlockMap({ composeNode, composeEmptyNode }, ctx, bm, onError, tag) {
      const NodeClass = tag?.nodeClass ?? YAMLMap.YAMLMap;
      const map = new NodeClass(ctx.schema);
      if (ctx.atRoot)
        ctx.atRoot = false;
      let offset = bm.offset;
      let commentEnd = null;
      for (const collItem of bm.items) {
        const { start, key, sep, value } = collItem;
        const keyProps = resolveProps.resolveProps(start, {
          indicator: "explicit-key-ind",
          next: key ?? sep?.[0],
          offset,
          onError,
          parentIndent: bm.indent,
          startOnNewline: true
        });
        const implicitKey = !keyProps.found;
        if (implicitKey) {
          if (key) {
            if (key.type === "block-seq")
              onError(offset, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key");
            else if ("indent" in key && key.indent !== bm.indent)
              onError(offset, "BAD_INDENT", startColMsg);
          }
          if (!keyProps.anchor && !keyProps.tag && !sep) {
            commentEnd = keyProps.end;
            if (keyProps.comment) {
              if (map.comment)
                map.comment += "\n" + keyProps.comment;
              else
                map.comment = keyProps.comment;
            }
            continue;
          }
          if (keyProps.newlineAfterProp || utilContainsNewline.containsNewline(key)) {
            onError(key ?? start[start.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
          }
        } else if (keyProps.found?.indent !== bm.indent) {
          onError(offset, "BAD_INDENT", startColMsg);
        }
        ctx.atKey = true;
        const keyStart = keyProps.end;
        const keyNode = key ? composeNode(ctx, key, keyProps, onError) : composeEmptyNode(ctx, keyStart, start, null, keyProps, onError);
        if (ctx.schema.compat)
          utilFlowIndentCheck.flowIndentCheck(bm.indent, key, onError);
        ctx.atKey = false;
        if (utilMapIncludes.mapIncludes(ctx, map.items, keyNode))
          onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
        const valueProps = resolveProps.resolveProps(sep ?? [], {
          indicator: "map-value-ind",
          next: value,
          offset: keyNode.range[2],
          onError,
          parentIndent: bm.indent,
          startOnNewline: !key || key.type === "block-scalar"
        });
        offset = valueProps.end;
        if (valueProps.found) {
          if (implicitKey) {
            if (value?.type === "block-map" && !valueProps.hasNewline)
              onError(offset, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings");
            if (ctx.options.strict && keyProps.start < valueProps.found.offset - 1024)
              onError(keyNode.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key");
          }
          const valueNode = value ? composeNode(ctx, value, valueProps, onError) : composeEmptyNode(ctx, offset, sep, null, valueProps, onError);
          if (ctx.schema.compat)
            utilFlowIndentCheck.flowIndentCheck(bm.indent, value, onError);
          offset = valueNode.range[2];
          const pair = new Pair.Pair(keyNode, valueNode);
          if (ctx.options.keepSourceTokens)
            pair.srcToken = collItem;
          map.items.push(pair);
        } else {
          if (implicitKey)
            onError(keyNode.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values");
          if (valueProps.comment) {
            if (keyNode.comment)
              keyNode.comment += "\n" + valueProps.comment;
            else
              keyNode.comment = valueProps.comment;
          }
          const pair = new Pair.Pair(keyNode);
          if (ctx.options.keepSourceTokens)
            pair.srcToken = collItem;
          map.items.push(pair);
        }
      }
      if (commentEnd && commentEnd < offset)
        onError(commentEnd, "IMPOSSIBLE", "Map comment with trailing content");
      map.range = [bm.offset, offset, commentEnd ?? offset];
      return map;
    }
    exports.resolveBlockMap = resolveBlockMap;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/resolve-block-seq.js
var require_resolve_block_seq = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/resolve-block-seq.js"(exports) {
    "use strict";
    var YAMLSeq = require_YAMLSeq();
    var resolveProps = require_resolve_props();
    var utilFlowIndentCheck = require_util_flow_indent_check();
    function resolveBlockSeq({ composeNode, composeEmptyNode }, ctx, bs, onError, tag) {
      const NodeClass = tag?.nodeClass ?? YAMLSeq.YAMLSeq;
      const seq = new NodeClass(ctx.schema);
      if (ctx.atRoot)
        ctx.atRoot = false;
      if (ctx.atKey)
        ctx.atKey = false;
      let offset = bs.offset;
      let commentEnd = null;
      for (const { start, value } of bs.items) {
        const props = resolveProps.resolveProps(start, {
          indicator: "seq-item-ind",
          next: value,
          offset,
          onError,
          parentIndent: bs.indent,
          startOnNewline: true
        });
        if (!props.found) {
          if (props.anchor || props.tag || value) {
            if (value?.type === "block-seq")
              onError(props.end, "BAD_INDENT", "All sequence items must start at the same column");
            else
              onError(offset, "MISSING_CHAR", "Sequence item without - indicator");
          } else {
            commentEnd = props.end;
            if (props.comment)
              seq.comment = props.comment;
            continue;
          }
        }
        const node = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
        if (ctx.schema.compat)
          utilFlowIndentCheck.flowIndentCheck(bs.indent, value, onError);
        offset = node.range[2];
        seq.items.push(node);
      }
      seq.range = [bs.offset, offset, commentEnd ?? offset];
      return seq;
    }
    exports.resolveBlockSeq = resolveBlockSeq;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/resolve-end.js
var require_resolve_end = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/resolve-end.js"(exports) {
    "use strict";
    function resolveEnd(end, offset, reqSpace, onError) {
      let comment = "";
      if (end) {
        let hasSpace = false;
        let sep = "";
        for (const token of end) {
          const { source, type } = token;
          switch (type) {
            case "space":
              hasSpace = true;
              break;
            case "comment": {
              if (reqSpace && !hasSpace)
                onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
              const cb = source.substring(1) || " ";
              if (!comment)
                comment = cb;
              else
                comment += sep + cb;
              sep = "";
              break;
            }
            case "newline":
              if (comment)
                sep += source;
              hasSpace = true;
              break;
            default:
              onError(token, "UNEXPECTED_TOKEN", `Unexpected ${type} at node end`);
          }
          offset += source.length;
        }
      }
      return { comment, offset };
    }
    exports.resolveEnd = resolveEnd;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/resolve-flow-collection.js
var require_resolve_flow_collection = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/resolve-flow-collection.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var resolveEnd = require_resolve_end();
    var resolveProps = require_resolve_props();
    var utilContainsNewline = require_util_contains_newline();
    var utilMapIncludes = require_util_map_includes();
    var blockMsg = "Block collections are not allowed within flow collections";
    var isBlock = (token) => token && (token.type === "block-map" || token.type === "block-seq");
    function resolveFlowCollection({ composeNode, composeEmptyNode }, ctx, fc, onError, tag) {
      const isMap = fc.start.source === "{";
      const fcName = isMap ? "flow map" : "flow sequence";
      const NodeClass = tag?.nodeClass ?? (isMap ? YAMLMap.YAMLMap : YAMLSeq.YAMLSeq);
      const coll = new NodeClass(ctx.schema);
      coll.flow = true;
      const atRoot = ctx.atRoot;
      if (atRoot)
        ctx.atRoot = false;
      if (ctx.atKey)
        ctx.atKey = false;
      let offset = fc.offset + fc.start.source.length;
      for (let i = 0; i < fc.items.length; ++i) {
        const collItem = fc.items[i];
        const { start, key, sep, value } = collItem;
        const props = resolveProps.resolveProps(start, {
          flow: fcName,
          indicator: "explicit-key-ind",
          next: key ?? sep?.[0],
          offset,
          onError,
          parentIndent: fc.indent,
          startOnNewline: false
        });
        if (!props.found) {
          if (!props.anchor && !props.tag && !sep && !value) {
            if (i === 0 && props.comma)
              onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
            else if (i < fc.items.length - 1)
              onError(props.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${fcName}`);
            if (props.comment) {
              if (coll.comment)
                coll.comment += "\n" + props.comment;
              else
                coll.comment = props.comment;
            }
            offset = props.end;
            continue;
          }
          if (!isMap && ctx.options.strict && utilContainsNewline.containsNewline(key))
            onError(
              key,
              // checked by containsNewline()
              "MULTILINE_IMPLICIT_KEY",
              "Implicit keys of flow sequence pairs need to be on a single line"
            );
        }
        if (i === 0) {
          if (props.comma)
            onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
        } else {
          if (!props.comma)
            onError(props.start, "MISSING_CHAR", `Missing , between ${fcName} items`);
          if (props.comment) {
            let prevItemComment = "";
            loop: for (const st of start) {
              switch (st.type) {
                case "comma":
                case "space":
                  break;
                case "comment":
                  prevItemComment = st.source.substring(1);
                  break loop;
                default:
                  break loop;
              }
            }
            if (prevItemComment) {
              let prev = coll.items[coll.items.length - 1];
              if (identity.isPair(prev))
                prev = prev.value ?? prev.key;
              if (prev.comment)
                prev.comment += "\n" + prevItemComment;
              else
                prev.comment = prevItemComment;
              props.comment = props.comment.substring(prevItemComment.length + 1);
            }
          }
        }
        if (!isMap && !sep && !props.found) {
          const valueNode = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, sep, null, props, onError);
          coll.items.push(valueNode);
          offset = valueNode.range[2];
          if (isBlock(value))
            onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
        } else {
          ctx.atKey = true;
          const keyStart = props.end;
          const keyNode = key ? composeNode(ctx, key, props, onError) : composeEmptyNode(ctx, keyStart, start, null, props, onError);
          if (isBlock(key))
            onError(keyNode.range, "BLOCK_IN_FLOW", blockMsg);
          ctx.atKey = false;
          const valueProps = resolveProps.resolveProps(sep ?? [], {
            flow: fcName,
            indicator: "map-value-ind",
            next: value,
            offset: keyNode.range[2],
            onError,
            parentIndent: fc.indent,
            startOnNewline: false
          });
          if (valueProps.found) {
            if (!isMap && !props.found && ctx.options.strict) {
              if (sep)
                for (const st of sep) {
                  if (st === valueProps.found)
                    break;
                  if (st.type === "newline") {
                    onError(st, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                    break;
                  }
                }
              if (props.start < valueProps.found.offset - 1024)
                onError(valueProps.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
            }
          } else if (value) {
            if ("source" in value && value.source?.[0] === ":")
              onError(value, "MISSING_CHAR", `Missing space after : in ${fcName}`);
            else
              onError(valueProps.start, "MISSING_CHAR", `Missing , or : between ${fcName} items`);
          }
          const valueNode = value ? composeNode(ctx, value, valueProps, onError) : valueProps.found ? composeEmptyNode(ctx, valueProps.end, sep, null, valueProps, onError) : null;
          if (valueNode) {
            if (isBlock(value))
              onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
          } else if (valueProps.comment) {
            if (keyNode.comment)
              keyNode.comment += "\n" + valueProps.comment;
            else
              keyNode.comment = valueProps.comment;
          }
          const pair = new Pair.Pair(keyNode, valueNode);
          if (ctx.options.keepSourceTokens)
            pair.srcToken = collItem;
          if (isMap) {
            const map = coll;
            if (utilMapIncludes.mapIncludes(ctx, map.items, keyNode))
              onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
            map.items.push(pair);
          } else {
            const map = new YAMLMap.YAMLMap(ctx.schema);
            map.flow = true;
            map.items.push(pair);
            const endRange = (valueNode ?? keyNode).range;
            map.range = [keyNode.range[0], endRange[1], endRange[2]];
            coll.items.push(map);
          }
          offset = valueNode ? valueNode.range[2] : valueProps.end;
        }
      }
      const expectedEnd = isMap ? "}" : "]";
      const [ce, ...ee] = fc.end;
      let cePos = offset;
      if (ce?.source === expectedEnd)
        cePos = ce.offset + ce.source.length;
      else {
        const name2 = fcName[0].toUpperCase() + fcName.substring(1);
        const msg = atRoot ? `${name2} must end with a ${expectedEnd}` : `${name2} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
        onError(offset, atRoot ? "MISSING_CHAR" : "BAD_INDENT", msg);
        if (ce && ce.source.length !== 1)
          ee.unshift(ce);
      }
      if (ee.length > 0) {
        const end = resolveEnd.resolveEnd(ee, cePos, ctx.options.strict, onError);
        if (end.comment) {
          if (coll.comment)
            coll.comment += "\n" + end.comment;
          else
            coll.comment = end.comment;
        }
        coll.range = [fc.offset, cePos, end.offset];
      } else {
        coll.range = [fc.offset, cePos, cePos];
      }
      return coll;
    }
    exports.resolveFlowCollection = resolveFlowCollection;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/compose-collection.js
var require_compose_collection = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/compose-collection.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var resolveBlockMap = require_resolve_block_map();
    var resolveBlockSeq = require_resolve_block_seq();
    var resolveFlowCollection = require_resolve_flow_collection();
    function resolveCollection(CN, ctx, token, onError, tagName, tag) {
      const coll = token.type === "block-map" ? resolveBlockMap.resolveBlockMap(CN, ctx, token, onError, tag) : token.type === "block-seq" ? resolveBlockSeq.resolveBlockSeq(CN, ctx, token, onError, tag) : resolveFlowCollection.resolveFlowCollection(CN, ctx, token, onError, tag);
      const Coll = coll.constructor;
      if (tagName === "!" || tagName === Coll.tagName) {
        coll.tag = Coll.tagName;
        return coll;
      }
      if (tagName)
        coll.tag = tagName;
      return coll;
    }
    function composeCollection(CN, ctx, token, props, onError) {
      const tagToken = props.tag;
      const tagName = !tagToken ? null : ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg));
      if (token.type === "block-seq") {
        const { anchor, newlineAfterProp: nl } = props;
        const lastProp = anchor && tagToken ? anchor.offset > tagToken.offset ? anchor : tagToken : anchor ?? tagToken;
        if (lastProp && (!nl || nl.offset < lastProp.offset)) {
          const message = "Missing newline after block sequence props";
          onError(lastProp, "MISSING_CHAR", message);
        }
      }
      const expType = token.type === "block-map" ? "map" : token.type === "block-seq" ? "seq" : token.start.source === "{" ? "map" : "seq";
      if (!tagToken || !tagName || tagName === "!" || tagName === YAMLMap.YAMLMap.tagName && expType === "map" || tagName === YAMLSeq.YAMLSeq.tagName && expType === "seq") {
        return resolveCollection(CN, ctx, token, onError, tagName);
      }
      let tag = ctx.schema.tags.find((t) => t.tag === tagName && t.collection === expType);
      if (!tag) {
        const kt = ctx.schema.knownTags[tagName];
        if (kt?.collection === expType) {
          ctx.schema.tags.push(Object.assign({}, kt, { default: false }));
          tag = kt;
        } else {
          if (kt) {
            onError(tagToken, "BAD_COLLECTION_TYPE", `${kt.tag} used for ${expType} collection, but expects ${kt.collection ?? "scalar"}`, true);
          } else {
            onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, true);
          }
          return resolveCollection(CN, ctx, token, onError, tagName);
        }
      }
      const coll = resolveCollection(CN, ctx, token, onError, tagName, tag);
      const res = tag.resolve?.(coll, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg), ctx.options) ?? coll;
      const node = identity.isNode(res) ? res : new Scalar.Scalar(res);
      node.range = coll.range;
      node.tag = tagName;
      if (tag?.format)
        node.format = tag.format;
      return node;
    }
    exports.composeCollection = composeCollection;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/resolve-block-scalar.js
var require_resolve_block_scalar = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/resolve-block-scalar.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    function resolveBlockScalar(ctx, scalar, onError) {
      const start = scalar.offset;
      const header2 = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
      if (!header2)
        return { value: "", type: null, comment: "", range: [start, start, start] };
      const type = header2.mode === ">" ? Scalar.Scalar.BLOCK_FOLDED : Scalar.Scalar.BLOCK_LITERAL;
      const lines = scalar.source ? splitLines(scalar.source) : [];
      let chompStart = lines.length;
      for (let i = lines.length - 1; i >= 0; --i) {
        const content = lines[i][1];
        if (content === "" || content === "\r")
          chompStart = i;
        else
          break;
      }
      if (chompStart === 0) {
        const value2 = header2.chomp === "+" && lines.length > 0 ? "\n".repeat(Math.max(1, lines.length - 1)) : "";
        let end2 = start + header2.length;
        if (scalar.source)
          end2 += scalar.source.length;
        return { value: value2, type, comment: header2.comment, range: [start, end2, end2] };
      }
      let trimIndent = scalar.indent + header2.indent;
      let offset = scalar.offset + header2.length;
      let contentStart = 0;
      for (let i = 0; i < chompStart; ++i) {
        const [indent, content] = lines[i];
        if (content === "" || content === "\r") {
          if (header2.indent === 0 && indent.length > trimIndent)
            trimIndent = indent.length;
        } else {
          if (indent.length < trimIndent) {
            const message = "Block scalars with more-indented leading empty lines must use an explicit indentation indicator";
            onError(offset + indent.length, "MISSING_CHAR", message);
          }
          if (header2.indent === 0)
            trimIndent = indent.length;
          contentStart = i;
          if (trimIndent === 0 && !ctx.atRoot) {
            const message = "Block scalar values in collections must be indented";
            onError(offset, "BAD_INDENT", message);
          }
          break;
        }
        offset += indent.length + content.length + 1;
      }
      for (let i = lines.length - 1; i >= chompStart; --i) {
        if (lines[i][0].length > trimIndent)
          chompStart = i + 1;
      }
      let value = "";
      let sep = "";
      let prevMoreIndented = false;
      for (let i = 0; i < contentStart; ++i)
        value += lines[i][0].slice(trimIndent) + "\n";
      for (let i = contentStart; i < chompStart; ++i) {
        let [indent, content] = lines[i];
        offset += indent.length + content.length + 1;
        const crlf = content[content.length - 1] === "\r";
        if (crlf)
          content = content.slice(0, -1);
        if (content && indent.length < trimIndent) {
          const src = header2.indent ? "explicit indentation indicator" : "first line";
          const message = `Block scalar lines must not be less indented than their ${src}`;
          onError(offset - content.length - (crlf ? 2 : 1), "BAD_INDENT", message);
          indent = "";
        }
        if (type === Scalar.Scalar.BLOCK_LITERAL) {
          value += sep + indent.slice(trimIndent) + content;
          sep = "\n";
        } else if (indent.length > trimIndent || content[0] === "	") {
          if (sep === " ")
            sep = "\n";
          else if (!prevMoreIndented && sep === "\n")
            sep = "\n\n";
          value += sep + indent.slice(trimIndent) + content;
          sep = "\n";
          prevMoreIndented = true;
        } else if (content === "") {
          if (sep === "\n")
            value += "\n";
          else
            sep = "\n";
        } else {
          value += sep + content;
          sep = " ";
          prevMoreIndented = false;
        }
      }
      switch (header2.chomp) {
        case "-":
          break;
        case "+":
          for (let i = chompStart; i < lines.length; ++i)
            value += "\n" + lines[i][0].slice(trimIndent);
          if (value[value.length - 1] !== "\n")
            value += "\n";
          break;
        default:
          value += "\n";
      }
      const end = start + header2.length + scalar.source.length;
      return { value, type, comment: header2.comment, range: [start, end, end] };
    }
    function parseBlockScalarHeader({ offset, props }, strict, onError) {
      if (props[0].type !== "block-scalar-header") {
        onError(props[0], "IMPOSSIBLE", "Block scalar header not found");
        return null;
      }
      const { source } = props[0];
      const mode = source[0];
      let indent = 0;
      let chomp = "";
      let error = -1;
      for (let i = 1; i < source.length; ++i) {
        const ch = source[i];
        if (!chomp && (ch === "-" || ch === "+"))
          chomp = ch;
        else {
          const n = Number(ch);
          if (!indent && n)
            indent = n;
          else if (error === -1)
            error = offset + i;
        }
      }
      if (error !== -1)
        onError(error, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${source}`);
      let hasSpace = false;
      let comment = "";
      let length = source.length;
      for (let i = 1; i < props.length; ++i) {
        const token = props[i];
        switch (token.type) {
          case "space":
            hasSpace = true;
          // fallthrough
          case "newline":
            length += token.source.length;
            break;
          case "comment":
            if (strict && !hasSpace) {
              const message = "Comments must be separated from other tokens by white space characters";
              onError(token, "MISSING_CHAR", message);
            }
            length += token.source.length;
            comment = token.source.substring(1);
            break;
          case "error":
            onError(token, "UNEXPECTED_TOKEN", token.message);
            length += token.source.length;
            break;
          /* istanbul ignore next should not happen */
          default: {
            const message = `Unexpected token in block scalar header: ${token.type}`;
            onError(token, "UNEXPECTED_TOKEN", message);
            const ts = token.source;
            if (ts && typeof ts === "string")
              length += ts.length;
          }
        }
      }
      return { mode, indent, chomp, comment, length };
    }
    function splitLines(source) {
      const split = source.split(/\n( *)/);
      const first = split[0];
      const m = first.match(/^( *)/);
      const line0 = m?.[1] ? [m[1], first.slice(m[1].length)] : ["", first];
      const lines = [line0];
      for (let i = 1; i < split.length; i += 2)
        lines.push([split[i], split[i + 1]]);
      return lines;
    }
    exports.resolveBlockScalar = resolveBlockScalar;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/resolve-flow-scalar.js
var require_resolve_flow_scalar = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/resolve-flow-scalar.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var resolveEnd = require_resolve_end();
    function resolveFlowScalar(scalar, strict, onError) {
      const { offset, type, source, end } = scalar;
      let _type;
      let value;
      const _onError = (rel, code, msg) => onError(offset + rel, code, msg);
      switch (type) {
        case "scalar":
          _type = Scalar.Scalar.PLAIN;
          value = plainValue(source, _onError);
          break;
        case "single-quoted-scalar":
          _type = Scalar.Scalar.QUOTE_SINGLE;
          value = singleQuotedValue(source, _onError);
          break;
        case "double-quoted-scalar":
          _type = Scalar.Scalar.QUOTE_DOUBLE;
          value = doubleQuotedValue(source, _onError);
          break;
        /* istanbul ignore next should not happen */
        default:
          onError(scalar, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${type}`);
          return {
            value: "",
            type: null,
            comment: "",
            range: [offset, offset + source.length, offset + source.length]
          };
      }
      const valueEnd = offset + source.length;
      const re = resolveEnd.resolveEnd(end, valueEnd, strict, onError);
      return {
        value,
        type: _type,
        comment: re.comment,
        range: [offset, valueEnd, re.offset]
      };
    }
    function plainValue(source, onError) {
      let badChar = "";
      switch (source[0]) {
        /* istanbul ignore next should not happen */
        case "	":
          badChar = "a tab character";
          break;
        case ",":
          badChar = "flow indicator character ,";
          break;
        case "%":
          badChar = "directive indicator character %";
          break;
        case "|":
        case ">": {
          badChar = `block scalar indicator ${source[0]}`;
          break;
        }
        case "@":
        case "`": {
          badChar = `reserved character ${source[0]}`;
          break;
        }
      }
      if (badChar)
        onError(0, "BAD_SCALAR_START", `Plain value cannot start with ${badChar}`);
      return unfoldLines(source);
    }
    function singleQuotedValue(source, onError) {
      if (source[source.length - 1] !== "'" || source.length === 1)
        onError(source.length, "MISSING_CHAR", "Missing closing 'quote");
      return unfoldLines(source.slice(1, -1)).replace(/''/g, "'");
    }
    function unfoldLines(source) {
      const line = /(.*?)\r?\n/sy;
      let match = line.exec(source);
      if (!match)
        return source;
      let trimEnd, trimBoth;
      try {
        trimEnd = new RegExp("(?<![ 	])[ 	]+$");
        trimBoth = new RegExp("^[ 	]+|(?<![ 	])[ 	]+$", "g");
      } catch {
        trimEnd = /[ \t]+$/;
        trimBoth = /^[ \t]+|[ \t]+$/g;
      }
      let res = match[1].replace(trimEnd, "");
      let sep = " ";
      let pos = line.lastIndex;
      while (match = line.exec(source)) {
        const lm = match[1].replace(trimBoth, "");
        if (lm === "") {
          if (sep === "\n")
            res += sep;
          else
            sep = "\n";
        } else {
          res += sep + lm;
          sep = " ";
        }
        pos = line.lastIndex;
      }
      const last = /[ \t]*(.*)/sy;
      last.lastIndex = pos;
      match = last.exec(source);
      return res + sep + (match?.[1] ?? "");
    }
    function doubleQuotedValue(source, onError) {
      let res = "";
      for (let i = 1; i < source.length - 1; ++i) {
        const ch = source[i];
        if (ch === "\r" && source[i + 1] === "\n")
          continue;
        if (ch === "\n") {
          const { fold, offset } = foldNewline(source, i);
          res += fold;
          i = offset;
        } else if (ch === "\\") {
          let next = source[++i];
          const cc = escapeCodes[next];
          if (cc)
            res += cc;
          else if (next === "\n") {
            next = source[i + 1];
            while (next === " " || next === "	")
              next = source[++i + 1];
          } else if (next === "\r" && source[i + 1] === "\n") {
            next = source[++i + 1];
            while (next === " " || next === "	")
              next = source[++i + 1];
          } else if (next === "x" || next === "u" || next === "U") {
            const length = next === "x" ? 2 : next === "u" ? 4 : 8;
            res += parseCharCode(source, i + 1, length, onError);
            i += length;
          } else {
            const raw = source.substr(i - 1, 2);
            onError(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
            res += raw;
          }
        } else if (ch === " " || ch === "	") {
          const wsStart = i;
          let next = source[i + 1];
          while (next === " " || next === "	")
            next = source[++i + 1];
          if (next !== "\n" && !(next === "\r" && source[i + 2] === "\n"))
            res += i > wsStart ? source.slice(wsStart, i + 1) : ch;
        } else {
          res += ch;
        }
      }
      if (source[source.length - 1] !== '"' || source.length === 1)
        onError(source.length, "MISSING_CHAR", 'Missing closing "quote');
      return res;
    }
    function foldNewline(source, offset) {
      let fold = "";
      let ch = source[offset + 1];
      while (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
        if (ch === "\r" && source[offset + 2] !== "\n")
          break;
        if (ch === "\n")
          fold += "\n";
        offset += 1;
        ch = source[offset + 1];
      }
      if (!fold)
        fold = " ";
      return { fold, offset };
    }
    var escapeCodes = {
      "0": "\0",
      // null character
      a: "\x07",
      // bell character
      b: "\b",
      // backspace
      e: "\x1B",
      // escape character
      f: "\f",
      // form feed
      n: "\n",
      // line feed
      r: "\r",
      // carriage return
      t: "	",
      // horizontal tab
      v: "\v",
      // vertical tab
      N: "\x85",
      // Unicode next line
      _: "\xA0",
      // Unicode non-breaking space
      L: "\u2028",
      // Unicode line separator
      P: "\u2029",
      // Unicode paragraph separator
      " ": " ",
      '"': '"',
      "/": "/",
      "\\": "\\",
      "	": "	"
    };
    function parseCharCode(source, offset, length, onError) {
      const cc = source.substr(offset, length);
      const ok = cc.length === length && /^[0-9a-fA-F]+$/.test(cc);
      const code = ok ? parseInt(cc, 16) : NaN;
      try {
        return String.fromCodePoint(code);
      } catch {
        const raw = source.substr(offset - 2, length + 2);
        onError(offset - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
        return raw;
      }
    }
    exports.resolveFlowScalar = resolveFlowScalar;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/compose-scalar.js
var require_compose_scalar = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/compose-scalar.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var resolveBlockScalar = require_resolve_block_scalar();
    var resolveFlowScalar = require_resolve_flow_scalar();
    function composeScalar(ctx, token, tagToken, onError) {
      const { value, type, comment, range: range2 } = token.type === "block-scalar" ? resolveBlockScalar.resolveBlockScalar(ctx, token, onError) : resolveFlowScalar.resolveFlowScalar(token, ctx.options.strict, onError);
      const tagName = tagToken ? ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg)) : null;
      let tag;
      if (ctx.options.stringKeys && ctx.atKey) {
        tag = ctx.schema[identity.SCALAR];
      } else if (tagName)
        tag = findScalarTagByName(ctx.schema, value, tagName, tagToken, onError);
      else if (token.type === "scalar")
        tag = findScalarTagByTest(ctx, value, token, onError);
      else
        tag = ctx.schema[identity.SCALAR];
      let scalar;
      try {
        const res = tag.resolve(value, (msg) => onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg), ctx.options);
        scalar = identity.isScalar(res) ? res : new Scalar.Scalar(res);
      } catch (error) {
        const msg = error instanceof Error ? error.message : String(error);
        onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg);
        scalar = new Scalar.Scalar(value);
      }
      scalar.range = range2;
      scalar.source = value;
      if (type)
        scalar.type = type;
      if (tagName)
        scalar.tag = tagName;
      if (tag.format)
        scalar.format = tag.format;
      if (comment)
        scalar.comment = comment;
      return scalar;
    }
    function findScalarTagByName(schema, value, tagName, tagToken, onError) {
      if (tagName === "!")
        return schema[identity.SCALAR];
      const matchWithTest = [];
      for (const tag of schema.tags) {
        if (!tag.collection && tag.tag === tagName) {
          if (tag.default && tag.test)
            matchWithTest.push(tag);
          else
            return tag;
        }
      }
      for (const tag of matchWithTest)
        if (tag.test?.test(value))
          return tag;
      const kt = schema.knownTags[tagName];
      if (kt && !kt.collection) {
        schema.tags.push(Object.assign({}, kt, { default: false, test: void 0 }));
        return kt;
      }
      onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, tagName !== "tag:yaml.org,2002:str");
      return schema[identity.SCALAR];
    }
    function findScalarTagByTest({ atKey, directives, schema }, value, token, onError) {
      const tag = schema.tags.find((tag2) => (tag2.default === true || atKey && tag2.default === "key") && tag2.test?.test(value)) || schema[identity.SCALAR];
      if (schema.compat) {
        const compat = schema.compat.find((tag2) => tag2.default && tag2.test?.test(value)) ?? schema[identity.SCALAR];
        if (tag.tag !== compat.tag) {
          const ts = directives.tagString(tag.tag);
          const cs = directives.tagString(compat.tag);
          const msg = `Value may be parsed as either ${ts} or ${cs}`;
          onError(token, "TAG_RESOLVE_FAILED", msg, true);
        }
      }
      return tag;
    }
    exports.composeScalar = composeScalar;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/util-empty-scalar-position.js
var require_util_empty_scalar_position = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/util-empty-scalar-position.js"(exports) {
    "use strict";
    function emptyScalarPosition(offset, before, pos) {
      if (before) {
        pos ?? (pos = before.length);
        for (let i = pos - 1; i >= 0; --i) {
          let st = before[i];
          switch (st.type) {
            case "space":
            case "comment":
            case "newline":
              offset -= st.source.length;
              continue;
          }
          st = before[++i];
          while (st?.type === "space") {
            offset += st.source.length;
            st = before[++i];
          }
          break;
        }
      }
      return offset;
    }
    exports.emptyScalarPosition = emptyScalarPosition;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/compose-node.js
var require_compose_node = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/compose-node.js"(exports) {
    "use strict";
    var Alias = require_Alias();
    var identity = require_identity();
    var composeCollection = require_compose_collection();
    var composeScalar = require_compose_scalar();
    var resolveEnd = require_resolve_end();
    var utilEmptyScalarPosition = require_util_empty_scalar_position();
    var CN = { composeNode, composeEmptyNode };
    function composeNode(ctx, token, props, onError) {
      const atKey = ctx.atKey;
      const { spaceBefore, comment, anchor, tag } = props;
      let node;
      let isSrcToken = true;
      switch (token.type) {
        case "alias":
          node = composeAlias(ctx, token, onError);
          if (anchor || tag)
            onError(token, "ALIAS_PROPS", "An alias node must not specify any properties");
          break;
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
        case "block-scalar":
          node = composeScalar.composeScalar(ctx, token, tag, onError);
          if (anchor)
            node.anchor = anchor.source.substring(1);
          break;
        case "block-map":
        case "block-seq":
        case "flow-collection":
          try {
            node = composeCollection.composeCollection(CN, ctx, token, props, onError);
            if (anchor)
              node.anchor = anchor.source.substring(1);
          } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            onError(token, "RESOURCE_EXHAUSTION", message);
          }
          break;
        default: {
          const message = token.type === "error" ? token.message : `Unsupported token (type: ${token.type})`;
          onError(token, "UNEXPECTED_TOKEN", message);
          isSrcToken = false;
        }
      }
      node ?? (node = composeEmptyNode(ctx, token.offset, void 0, null, props, onError));
      if (anchor && node.anchor === "")
        onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
      if (atKey && ctx.options.stringKeys && (!identity.isScalar(node) || typeof node.value !== "string" || node.tag && node.tag !== "tag:yaml.org,2002:str")) {
        const msg = "With stringKeys, all keys must be strings";
        onError(tag ?? token, "NON_STRING_KEY", msg);
      }
      if (spaceBefore)
        node.spaceBefore = true;
      if (comment) {
        if (token.type === "scalar" && token.source === "")
          node.comment = comment;
        else
          node.commentBefore = comment;
      }
      if (ctx.options.keepSourceTokens && isSrcToken)
        node.srcToken = token;
      return node;
    }
    function composeEmptyNode(ctx, offset, before, pos, { spaceBefore, comment, anchor, tag, end }, onError) {
      const token = {
        type: "scalar",
        offset: utilEmptyScalarPosition.emptyScalarPosition(offset, before, pos),
        indent: -1,
        source: ""
      };
      const node = composeScalar.composeScalar(ctx, token, tag, onError);
      if (anchor) {
        node.anchor = anchor.source.substring(1);
        if (node.anchor === "")
          onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
      }
      if (spaceBefore)
        node.spaceBefore = true;
      if (comment) {
        node.comment = comment;
        node.range[2] = end;
      }
      return node;
    }
    function composeAlias({ options }, { offset, source, end }, onError) {
      const alias = new Alias.Alias(source.substring(1));
      if (alias.source === "")
        onError(offset, "BAD_ALIAS", "Alias cannot be an empty string");
      if (alias.source.endsWith(":"))
        onError(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
      const valueEnd = offset + source.length;
      const re = resolveEnd.resolveEnd(end, valueEnd, options.strict, onError);
      alias.range = [offset, valueEnd, re.offset];
      if (re.comment)
        alias.comment = re.comment;
      return alias;
    }
    exports.composeEmptyNode = composeEmptyNode;
    exports.composeNode = composeNode;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/compose-doc.js
var require_compose_doc = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/compose-doc.js"(exports) {
    "use strict";
    var Document = require_Document();
    var composeNode = require_compose_node();
    var resolveEnd = require_resolve_end();
    var resolveProps = require_resolve_props();
    function composeDoc(options, directives, { offset, start, value, end }, onError) {
      const opts = Object.assign({ _directives: directives }, options);
      const doc = new Document.Document(void 0, opts);
      const ctx = {
        atKey: false,
        atRoot: true,
        directives: doc.directives,
        options: doc.options,
        schema: doc.schema
      };
      const props = resolveProps.resolveProps(start, {
        indicator: "doc-start",
        next: value ?? end?.[0],
        offset,
        onError,
        parentIndent: 0,
        startOnNewline: true
      });
      if (props.found) {
        doc.directives.docStart = true;
        if (value && (value.type === "block-map" || value.type === "block-seq") && !props.hasNewline)
          onError(props.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker");
      }
      doc.contents = value ? composeNode.composeNode(ctx, value, props, onError) : composeNode.composeEmptyNode(ctx, props.end, start, null, props, onError);
      const contentEnd = doc.contents.range[2];
      const re = resolveEnd.resolveEnd(end, contentEnd, false, onError);
      if (re.comment)
        doc.comment = re.comment;
      doc.range = [offset, contentEnd, re.offset];
      return doc;
    }
    exports.composeDoc = composeDoc;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/composer.js
var require_composer = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/compose/composer.js"(exports) {
    "use strict";
    var node_process = __require("process");
    var directives = require_directives();
    var Document = require_Document();
    var errors = require_errors();
    var identity = require_identity();
    var composeDoc = require_compose_doc();
    var resolveEnd = require_resolve_end();
    function getErrorPos(src) {
      if (typeof src === "number")
        return [src, src + 1];
      if (Array.isArray(src))
        return src.length === 2 ? src : [src[0], src[1]];
      const { offset, source } = src;
      return [offset, offset + (typeof source === "string" ? source.length : 1)];
    }
    function parsePrelude(prelude) {
      let comment = "";
      let atComment = false;
      let afterEmptyLine = false;
      for (let i = 0; i < prelude.length; ++i) {
        const source = prelude[i];
        switch (source[0]) {
          case "#":
            comment += (comment === "" ? "" : afterEmptyLine ? "\n\n" : "\n") + (source.substring(1) || " ");
            atComment = true;
            afterEmptyLine = false;
            break;
          case "%":
            if (prelude[i + 1]?.[0] !== "#")
              i += 1;
            atComment = false;
            break;
          default:
            if (!atComment)
              afterEmptyLine = true;
            atComment = false;
        }
      }
      return { comment, afterEmptyLine };
    }
    var Composer = class {
      constructor(options = {}) {
        this.doc = null;
        this.atDirectives = false;
        this.prelude = [];
        this.errors = [];
        this.warnings = [];
        this.onError = (source, code, message, warning) => {
          const pos = getErrorPos(source);
          if (warning)
            this.warnings.push(new errors.YAMLWarning(pos, code, message));
          else
            this.errors.push(new errors.YAMLParseError(pos, code, message));
        };
        this.directives = new directives.Directives({ version: options.version || "1.2" });
        this.options = options;
      }
      decorate(doc, afterDoc) {
        const { comment, afterEmptyLine } = parsePrelude(this.prelude);
        if (comment) {
          const dc = doc.contents;
          if (afterDoc) {
            doc.comment = doc.comment ? `${doc.comment}
${comment}` : comment;
          } else if (afterEmptyLine || doc.directives.docStart || !dc) {
            doc.commentBefore = comment;
          } else if (identity.isCollection(dc) && !dc.flow && dc.items.length > 0) {
            let it = dc.items[0];
            if (identity.isPair(it))
              it = it.key;
            const cb = it.commentBefore;
            it.commentBefore = cb ? `${comment}
${cb}` : comment;
          } else {
            const cb = dc.commentBefore;
            dc.commentBefore = cb ? `${comment}
${cb}` : comment;
          }
        }
        if (afterDoc) {
          for (let i = 0; i < this.errors.length; ++i)
            doc.errors.push(this.errors[i]);
          for (let i = 0; i < this.warnings.length; ++i)
            doc.warnings.push(this.warnings[i]);
        } else {
          doc.errors = this.errors;
          doc.warnings = this.warnings;
        }
        this.prelude = [];
        this.errors = [];
        this.warnings = [];
      }
      /**
       * Current stream status information.
       *
       * Mostly useful at the end of input for an empty stream.
       */
      streamInfo() {
        return {
          comment: parsePrelude(this.prelude).comment,
          directives: this.directives,
          errors: this.errors,
          warnings: this.warnings
        };
      }
      /**
       * Compose tokens into documents.
       *
       * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
       * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
       */
      *compose(tokens, forceDoc = false, endOffset = -1) {
        for (const token of tokens)
          yield* this.next(token);
        yield* this.end(forceDoc, endOffset);
      }
      /** Advance the composer by one CST token. */
      *next(token) {
        if (node_process.env.LOG_STREAM)
          console.dir(token, { depth: null });
        switch (token.type) {
          case "directive":
            this.directives.add(token.source, (offset, message, warning) => {
              const pos = getErrorPos(token);
              pos[0] += offset;
              this.onError(pos, "BAD_DIRECTIVE", message, warning);
            });
            this.prelude.push(token.source);
            this.atDirectives = true;
            break;
          case "document": {
            const doc = composeDoc.composeDoc(this.options, this.directives, token, this.onError);
            if (this.atDirectives && !doc.directives.docStart)
              this.onError(token, "MISSING_CHAR", "Missing directives-end/doc-start indicator line");
            this.decorate(doc, false);
            if (this.doc)
              yield this.doc;
            this.doc = doc;
            this.atDirectives = false;
            break;
          }
          case "byte-order-mark":
          case "space":
            break;
          case "comment":
          case "newline":
            this.prelude.push(token.source);
            break;
          case "error": {
            const msg = token.source ? `${token.message}: ${JSON.stringify(token.source)}` : token.message;
            const error = new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg);
            if (this.atDirectives || !this.doc)
              this.errors.push(error);
            else
              this.doc.errors.push(error);
            break;
          }
          case "doc-end": {
            if (!this.doc) {
              const msg = "Unexpected doc-end without preceding document";
              this.errors.push(new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg));
              break;
            }
            this.doc.directives.docEnd = true;
            const end = resolveEnd.resolveEnd(token.end, token.offset + token.source.length, this.doc.options.strict, this.onError);
            this.decorate(this.doc, true);
            if (end.comment) {
              const dc = this.doc.comment;
              this.doc.comment = dc ? `${dc}
${end.comment}` : end.comment;
            }
            this.doc.range[2] = end.offset;
            break;
          }
          default:
            this.errors.push(new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", `Unsupported token ${token.type}`));
        }
      }
      /**
       * Call at end of input to yield any remaining document.
       *
       * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
       * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
       */
      *end(forceDoc = false, endOffset = -1) {
        if (this.doc) {
          this.decorate(this.doc, true);
          yield this.doc;
          this.doc = null;
        } else if (forceDoc) {
          const opts = Object.assign({ _directives: this.directives }, this.options);
          const doc = new Document.Document(void 0, opts);
          if (this.atDirectives)
            this.onError(endOffset, "MISSING_CHAR", "Missing directives-end indicator line");
          doc.range = [0, endOffset, endOffset];
          this.decorate(doc, false);
          yield doc;
        }
      }
    };
    exports.Composer = Composer;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/parse/cst-scalar.js
var require_cst_scalar = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/parse/cst-scalar.js"(exports) {
    "use strict";
    var resolveBlockScalar = require_resolve_block_scalar();
    var resolveFlowScalar = require_resolve_flow_scalar();
    var errors = require_errors();
    var stringifyString = require_stringifyString();
    function resolveAsScalar(token, strict = true, onError) {
      if (token) {
        const _onError = (pos, code, message) => {
          const offset = typeof pos === "number" ? pos : Array.isArray(pos) ? pos[0] : pos.offset;
          if (onError)
            onError(offset, code, message);
          else
            throw new errors.YAMLParseError([offset, offset + 1], code, message);
        };
        switch (token.type) {
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return resolveFlowScalar.resolveFlowScalar(token, strict, _onError);
          case "block-scalar":
            return resolveBlockScalar.resolveBlockScalar({ options: { strict } }, token, _onError);
        }
      }
      return null;
    }
    function createScalarToken(value, context) {
      const { implicitKey = false, indent, inFlow = false, offset = -1, type = "PLAIN" } = context;
      const source = stringifyString.stringifyString({ type, value }, {
        implicitKey,
        indent: indent > 0 ? " ".repeat(indent) : "",
        inFlow,
        options: { blockQuote: true, lineWidth: -1 }
      });
      const end = context.end ?? [
        { type: "newline", offset: -1, indent, source: "\n" }
      ];
      switch (source[0]) {
        case "|":
        case ">": {
          const he = source.indexOf("\n");
          const head = source.substring(0, he);
          const body = source.substring(he + 1) + "\n";
          const props = [
            { type: "block-scalar-header", offset, indent, source: head }
          ];
          if (!addEndtoBlockProps(props, end))
            props.push({ type: "newline", offset: -1, indent, source: "\n" });
          return { type: "block-scalar", offset, indent, props, source: body };
        }
        case '"':
          return { type: "double-quoted-scalar", offset, indent, source, end };
        case "'":
          return { type: "single-quoted-scalar", offset, indent, source, end };
        default:
          return { type: "scalar", offset, indent, source, end };
      }
    }
    function setScalarValue(token, value, context = {}) {
      let { afterKey = false, implicitKey = false, inFlow = false, type } = context;
      let indent = "indent" in token ? token.indent : null;
      if (afterKey && typeof indent === "number")
        indent += 2;
      if (!type)
        switch (token.type) {
          case "single-quoted-scalar":
            type = "QUOTE_SINGLE";
            break;
          case "double-quoted-scalar":
            type = "QUOTE_DOUBLE";
            break;
          case "block-scalar": {
            const header2 = token.props[0];
            if (header2.type !== "block-scalar-header")
              throw new Error("Invalid block scalar header");
            type = header2.source[0] === ">" ? "BLOCK_FOLDED" : "BLOCK_LITERAL";
            break;
          }
          default:
            type = "PLAIN";
        }
      const source = stringifyString.stringifyString({ type, value }, {
        implicitKey: implicitKey || indent === null,
        indent: indent !== null && indent > 0 ? " ".repeat(indent) : "",
        inFlow,
        options: { blockQuote: true, lineWidth: -1 }
      });
      switch (source[0]) {
        case "|":
        case ">":
          setBlockScalarValue(token, source);
          break;
        case '"':
          setFlowScalarValue(token, source, "double-quoted-scalar");
          break;
        case "'":
          setFlowScalarValue(token, source, "single-quoted-scalar");
          break;
        default:
          setFlowScalarValue(token, source, "scalar");
      }
    }
    function setBlockScalarValue(token, source) {
      const he = source.indexOf("\n");
      const head = source.substring(0, he);
      const body = source.substring(he + 1) + "\n";
      if (token.type === "block-scalar") {
        const header2 = token.props[0];
        if (header2.type !== "block-scalar-header")
          throw new Error("Invalid block scalar header");
        header2.source = head;
        token.source = body;
      } else {
        const { offset } = token;
        const indent = "indent" in token ? token.indent : -1;
        const props = [
          { type: "block-scalar-header", offset, indent, source: head }
        ];
        if (!addEndtoBlockProps(props, "end" in token ? token.end : void 0))
          props.push({ type: "newline", offset: -1, indent, source: "\n" });
        for (const key of Object.keys(token))
          if (key !== "type" && key !== "offset")
            delete token[key];
        Object.assign(token, { type: "block-scalar", indent, props, source: body });
      }
    }
    function addEndtoBlockProps(props, end) {
      if (end)
        for (const st of end)
          switch (st.type) {
            case "space":
            case "comment":
              props.push(st);
              break;
            case "newline":
              props.push(st);
              return true;
          }
      return false;
    }
    function setFlowScalarValue(token, source, type) {
      switch (token.type) {
        case "scalar":
        case "double-quoted-scalar":
        case "single-quoted-scalar":
          token.type = type;
          token.source = source;
          break;
        case "block-scalar": {
          const end = token.props.slice(1);
          let oa = source.length;
          if (token.props[0].type === "block-scalar-header")
            oa -= token.props[0].source.length;
          for (const tok of end)
            tok.offset += oa;
          delete token.props;
          Object.assign(token, { type, source, end });
          break;
        }
        case "block-map":
        case "block-seq": {
          const offset = token.offset + source.length;
          const nl = { type: "newline", offset, indent: token.indent, source: "\n" };
          delete token.items;
          Object.assign(token, { type, source, end: [nl] });
          break;
        }
        default: {
          const indent = "indent" in token ? token.indent : -1;
          const end = "end" in token && Array.isArray(token.end) ? token.end.filter((st) => st.type === "space" || st.type === "comment" || st.type === "newline") : [];
          for (const key of Object.keys(token))
            if (key !== "type" && key !== "offset")
              delete token[key];
          Object.assign(token, { type, indent, source, end });
        }
      }
    }
    exports.createScalarToken = createScalarToken;
    exports.resolveAsScalar = resolveAsScalar;
    exports.setScalarValue = setScalarValue;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/parse/cst-stringify.js
var require_cst_stringify = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/parse/cst-stringify.js"(exports) {
    "use strict";
    var stringify = (cst) => "type" in cst ? stringifyToken(cst) : stringifyItem(cst);
    function stringifyToken(token) {
      switch (token.type) {
        case "block-scalar": {
          let res = "";
          for (const tok of token.props)
            res += stringifyToken(tok);
          return res + token.source;
        }
        case "block-map":
        case "block-seq": {
          let res = "";
          for (const item of token.items)
            res += stringifyItem(item);
          return res;
        }
        case "flow-collection": {
          let res = token.start.source;
          for (const item of token.items)
            res += stringifyItem(item);
          for (const st of token.end)
            res += st.source;
          return res;
        }
        case "document": {
          let res = stringifyItem(token);
          if (token.end)
            for (const st of token.end)
              res += st.source;
          return res;
        }
        default: {
          let res = token.source;
          if ("end" in token && token.end)
            for (const st of token.end)
              res += st.source;
          return res;
        }
      }
    }
    function stringifyItem({ start, key, sep, value }) {
      let res = "";
      for (const st of start)
        res += st.source;
      if (key)
        res += stringifyToken(key);
      if (sep)
        for (const st of sep)
          res += st.source;
      if (value)
        res += stringifyToken(value);
      return res;
    }
    exports.stringify = stringify;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/parse/cst-visit.js
var require_cst_visit = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/parse/cst-visit.js"(exports) {
    "use strict";
    var BREAK = /* @__PURE__ */ Symbol("break visit");
    var SKIP = /* @__PURE__ */ Symbol("skip children");
    var REMOVE = /* @__PURE__ */ Symbol("remove item");
    function visit(cst, visitor) {
      if ("type" in cst && cst.type === "document")
        cst = { start: cst.start, value: cst.value };
      _visit(Object.freeze([]), cst, visitor);
    }
    visit.BREAK = BREAK;
    visit.SKIP = SKIP;
    visit.REMOVE = REMOVE;
    visit.itemAtPath = (cst, path) => {
      let item = cst;
      for (const [field, index] of path) {
        const tok = item?.[field];
        if (tok && "items" in tok) {
          item = tok.items[index];
        } else
          return void 0;
      }
      return item;
    };
    visit.parentCollection = (cst, path) => {
      const parent = visit.itemAtPath(cst, path.slice(0, -1));
      const field = path[path.length - 1][0];
      const coll = parent?.[field];
      if (coll && "items" in coll)
        return coll;
      throw new Error("Parent collection not found");
    };
    function _visit(path, item, visitor) {
      let ctrl = visitor(item, path);
      if (typeof ctrl === "symbol")
        return ctrl;
      for (const field of ["key", "value"]) {
        const token = item[field];
        if (token && "items" in token) {
          for (let i = 0; i < token.items.length; ++i) {
            const ci = _visit(Object.freeze(path.concat([[field, i]])), token.items[i], visitor);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              token.items.splice(i, 1);
              i -= 1;
            }
          }
          if (typeof ctrl === "function" && field === "key")
            ctrl = ctrl(item, path);
        }
      }
      return typeof ctrl === "function" ? ctrl(item, path) : ctrl;
    }
    exports.visit = visit;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/parse/cst.js
var require_cst = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/parse/cst.js"(exports) {
    "use strict";
    var cstScalar = require_cst_scalar();
    var cstStringify = require_cst_stringify();
    var cstVisit = require_cst_visit();
    var BOM = "\uFEFF";
    var DOCUMENT = "";
    var FLOW_END = "";
    var SCALAR = "";
    var isCollection = (token) => !!token && "items" in token;
    var isScalar = (token) => !!token && (token.type === "scalar" || token.type === "single-quoted-scalar" || token.type === "double-quoted-scalar" || token.type === "block-scalar");
    function prettyToken(token) {
      switch (token) {
        case BOM:
          return "<BOM>";
        case DOCUMENT:
          return "<DOC>";
        case FLOW_END:
          return "<FLOW_END>";
        case SCALAR:
          return "<SCALAR>";
        default:
          return JSON.stringify(token);
      }
    }
    function tokenType(source) {
      switch (source) {
        case BOM:
          return "byte-order-mark";
        case DOCUMENT:
          return "doc-mode";
        case FLOW_END:
          return "flow-error-end";
        case SCALAR:
          return "scalar";
        case "---":
          return "doc-start";
        case "...":
          return "doc-end";
        case "":
        case "\n":
        case "\r\n":
          return "newline";
        case "-":
          return "seq-item-ind";
        case "?":
          return "explicit-key-ind";
        case ":":
          return "map-value-ind";
        case "{":
          return "flow-map-start";
        case "}":
          return "flow-map-end";
        case "[":
          return "flow-seq-start";
        case "]":
          return "flow-seq-end";
        case ",":
          return "comma";
      }
      switch (source[0]) {
        case " ":
        case "	":
          return "space";
        case "#":
          return "comment";
        case "%":
          return "directive-line";
        case "*":
          return "alias";
        case "&":
          return "anchor";
        case "!":
          return "tag";
        case "'":
          return "single-quoted-scalar";
        case '"':
          return "double-quoted-scalar";
        case "|":
        case ">":
          return "block-scalar-header";
      }
      return null;
    }
    exports.createScalarToken = cstScalar.createScalarToken;
    exports.resolveAsScalar = cstScalar.resolveAsScalar;
    exports.setScalarValue = cstScalar.setScalarValue;
    exports.stringify = cstStringify.stringify;
    exports.visit = cstVisit.visit;
    exports.BOM = BOM;
    exports.DOCUMENT = DOCUMENT;
    exports.FLOW_END = FLOW_END;
    exports.SCALAR = SCALAR;
    exports.isCollection = isCollection;
    exports.isScalar = isScalar;
    exports.prettyToken = prettyToken;
    exports.tokenType = tokenType;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/parse/lexer.js
var require_lexer = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/parse/lexer.js"(exports) {
    "use strict";
    var cst = require_cst();
    function isEmpty(ch) {
      switch (ch) {
        case void 0:
        case " ":
        case "\n":
        case "\r":
        case "	":
          return true;
        default:
          return false;
      }
    }
    var hexDigits = new Set("0123456789ABCDEFabcdef");
    var tagChars = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()");
    var flowIndicatorChars = new Set(",[]{}");
    var invalidAnchorChars = new Set(" ,[]{}\n\r	");
    var isNotAnchorChar = (ch) => !ch || invalidAnchorChars.has(ch);
    var Lexer = class {
      constructor() {
        this.atEnd = false;
        this.blockScalarIndent = -1;
        this.blockScalarKeep = false;
        this.buffer = "";
        this.flowKey = false;
        this.flowLevel = 0;
        this.indentNext = 0;
        this.indentValue = 0;
        this.lineEndPos = null;
        this.next = null;
        this.pos = 0;
      }
      /**
       * Generate YAML tokens from the `source` string. If `incomplete`,
       * a part of the last line may be left as a buffer for the next call.
       *
       * @returns A generator of lexical tokens
       */
      *lex(source, incomplete = false) {
        if (source) {
          if (typeof source !== "string")
            throw TypeError("source is not a string");
          this.buffer = this.buffer ? this.buffer + source : source;
          this.lineEndPos = null;
        }
        this.atEnd = !incomplete;
        let next = this.next ?? "stream";
        while (next && (incomplete || this.hasChars(1)))
          next = yield* this.parseNext(next);
      }
      atLineEnd() {
        let i = this.pos;
        let ch = this.buffer[i];
        while (ch === " " || ch === "	")
          ch = this.buffer[++i];
        if (!ch || ch === "#" || ch === "\n")
          return true;
        if (ch === "\r")
          return this.buffer[i + 1] === "\n";
        return false;
      }
      charAt(n) {
        return this.buffer[this.pos + n];
      }
      continueScalar(offset) {
        let ch = this.buffer[offset];
        if (this.indentNext > 0) {
          let indent = 0;
          while (ch === " ")
            ch = this.buffer[++indent + offset];
          if (ch === "\r") {
            const next = this.buffer[indent + offset + 1];
            if (next === "\n" || !next && !this.atEnd)
              return offset + indent + 1;
          }
          return ch === "\n" || indent >= this.indentNext || !ch && !this.atEnd ? offset + indent : -1;
        }
        if (ch === "-" || ch === ".") {
          const dt = this.buffer.substr(offset, 3);
          if ((dt === "---" || dt === "...") && isEmpty(this.buffer[offset + 3]))
            return -1;
        }
        return offset;
      }
      getLine() {
        let end = this.lineEndPos;
        if (typeof end !== "number" || end !== -1 && end < this.pos) {
          end = this.buffer.indexOf("\n", this.pos);
          this.lineEndPos = end;
        }
        if (end === -1)
          return this.atEnd ? this.buffer.substring(this.pos) : null;
        if (this.buffer[end - 1] === "\r")
          end -= 1;
        return this.buffer.substring(this.pos, end);
      }
      hasChars(n) {
        return this.pos + n <= this.buffer.length;
      }
      setNext(state) {
        this.buffer = this.buffer.substring(this.pos);
        this.pos = 0;
        this.lineEndPos = null;
        this.next = state;
        return null;
      }
      peek(n) {
        return this.buffer.substr(this.pos, n);
      }
      *parseNext(next) {
        switch (next) {
          case "stream":
            return yield* this.parseStream();
          case "line-start":
            return yield* this.parseLineStart();
          case "block-start":
            return yield* this.parseBlockStart();
          case "doc":
            return yield* this.parseDocument();
          case "flow":
            return yield* this.parseFlowCollection();
          case "quoted-scalar":
            return yield* this.parseQuotedScalar();
          case "block-scalar":
            return yield* this.parseBlockScalar();
          case "plain-scalar":
            return yield* this.parsePlainScalar();
        }
      }
      *parseStream() {
        let line = this.getLine();
        if (line === null)
          return this.setNext("stream");
        if (line[0] === cst.BOM) {
          yield* this.pushCount(1);
          line = line.substring(1);
        }
        if (line[0] === "%") {
          let dirEnd = line.length;
          let cs = line.indexOf("#");
          while (cs !== -1) {
            const ch = line[cs - 1];
            if (ch === " " || ch === "	") {
              dirEnd = cs - 1;
              break;
            } else {
              cs = line.indexOf("#", cs + 1);
            }
          }
          while (true) {
            const ch = line[dirEnd - 1];
            if (ch === " " || ch === "	")
              dirEnd -= 1;
            else
              break;
          }
          const n = (yield* this.pushCount(dirEnd)) + (yield* this.pushSpaces(true));
          yield* this.pushCount(line.length - n);
          this.pushNewline();
          return "stream";
        }
        if (this.atLineEnd()) {
          const sp = yield* this.pushSpaces(true);
          yield* this.pushCount(line.length - sp);
          yield* this.pushNewline();
          return "stream";
        }
        yield cst.DOCUMENT;
        return yield* this.parseLineStart();
      }
      *parseLineStart() {
        const ch = this.charAt(0);
        if (!ch && !this.atEnd)
          return this.setNext("line-start");
        if (ch === "-" || ch === ".") {
          if (!this.atEnd && !this.hasChars(4))
            return this.setNext("line-start");
          const s = this.peek(3);
          if ((s === "---" || s === "...") && isEmpty(this.charAt(3))) {
            yield* this.pushCount(3);
            this.indentValue = 0;
            this.indentNext = 0;
            return s === "---" ? "doc" : "stream";
          }
        }
        this.indentValue = yield* this.pushSpaces(false);
        if (this.indentNext > this.indentValue && !isEmpty(this.charAt(1)))
          this.indentNext = this.indentValue;
        return yield* this.parseBlockStart();
      }
      *parseBlockStart() {
        const [ch0, ch1] = this.peek(2);
        if (!ch1 && !this.atEnd)
          return this.setNext("block-start");
        if ((ch0 === "-" || ch0 === "?" || ch0 === ":") && isEmpty(ch1)) {
          const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
          this.indentNext = this.indentValue + 1;
          this.indentValue += n;
          return "block-start";
        }
        return "doc";
      }
      *parseDocument() {
        yield* this.pushSpaces(true);
        const line = this.getLine();
        if (line === null)
          return this.setNext("doc");
        let n = yield* this.pushIndicators();
        switch (line[n]) {
          case "#":
            yield* this.pushCount(line.length - n);
          // fallthrough
          case void 0:
            yield* this.pushNewline();
            return yield* this.parseLineStart();
          case "{":
          case "[":
            yield* this.pushCount(1);
            this.flowKey = false;
            this.flowLevel = 1;
            return "flow";
          case "}":
          case "]":
            yield* this.pushCount(1);
            return "doc";
          case "*":
            yield* this.pushUntil(isNotAnchorChar);
            return "doc";
          case '"':
          case "'":
            return yield* this.parseQuotedScalar();
          case "|":
          case ">":
            n += yield* this.parseBlockScalarHeader();
            n += yield* this.pushSpaces(true);
            yield* this.pushCount(line.length - n);
            yield* this.pushNewline();
            return yield* this.parseBlockScalar();
          default:
            return yield* this.parsePlainScalar();
        }
      }
      *parseFlowCollection() {
        let nl, sp;
        let indent = -1;
        do {
          nl = yield* this.pushNewline();
          if (nl > 0) {
            sp = yield* this.pushSpaces(false);
            this.indentValue = indent = sp;
          } else {
            sp = 0;
          }
          sp += yield* this.pushSpaces(true);
        } while (nl + sp > 0);
        const line = this.getLine();
        if (line === null)
          return this.setNext("flow");
        if (indent !== -1 && indent < this.indentNext && line[0] !== "#" || indent === 0 && (line.startsWith("---") || line.startsWith("...")) && isEmpty(line[3])) {
          const atFlowEndMarker = indent === this.indentNext - 1 && this.flowLevel === 1 && (line[0] === "]" || line[0] === "}");
          if (!atFlowEndMarker) {
            this.flowLevel = 0;
            yield cst.FLOW_END;
            return yield* this.parseLineStart();
          }
        }
        let n = 0;
        while (line[n] === ",") {
          n += yield* this.pushCount(1);
          n += yield* this.pushSpaces(true);
          this.flowKey = false;
        }
        n += yield* this.pushIndicators();
        switch (line[n]) {
          case void 0:
            return "flow";
          case "#":
            yield* this.pushCount(line.length - n);
            return "flow";
          case "{":
          case "[":
            yield* this.pushCount(1);
            this.flowKey = false;
            this.flowLevel += 1;
            return "flow";
          case "}":
          case "]":
            yield* this.pushCount(1);
            this.flowKey = true;
            this.flowLevel -= 1;
            return this.flowLevel ? "flow" : "doc";
          case "*":
            yield* this.pushUntil(isNotAnchorChar);
            return "flow";
          case '"':
          case "'":
            this.flowKey = true;
            return yield* this.parseQuotedScalar();
          case ":": {
            const next = this.charAt(1);
            if (this.flowKey || isEmpty(next) || next === ",") {
              this.flowKey = false;
              yield* this.pushCount(1);
              yield* this.pushSpaces(true);
              return "flow";
            }
          }
          // fallthrough
          default:
            this.flowKey = false;
            return yield* this.parsePlainScalar();
        }
      }
      *parseQuotedScalar() {
        const quote = this.charAt(0);
        let end = this.buffer.indexOf(quote, this.pos + 1);
        if (quote === "'") {
          while (end !== -1 && this.buffer[end + 1] === "'")
            end = this.buffer.indexOf("'", end + 2);
        } else {
          while (end !== -1) {
            let n = 0;
            while (this.buffer[end - 1 - n] === "\\")
              n += 1;
            if (n % 2 === 0)
              break;
            end = this.buffer.indexOf('"', end + 1);
          }
        }
        const qb = this.buffer.substring(0, end);
        let nl = qb.indexOf("\n", this.pos);
        if (nl !== -1) {
          while (nl !== -1) {
            const cs = this.continueScalar(nl + 1);
            if (cs === -1)
              break;
            nl = qb.indexOf("\n", cs);
          }
          if (nl !== -1) {
            end = nl - (qb[nl - 1] === "\r" ? 2 : 1);
          }
        }
        if (end === -1) {
          if (!this.atEnd)
            return this.setNext("quoted-scalar");
          end = this.buffer.length;
        }
        yield* this.pushToIndex(end + 1, false);
        return this.flowLevel ? "flow" : "doc";
      }
      *parseBlockScalarHeader() {
        this.blockScalarIndent = -1;
        this.blockScalarKeep = false;
        let i = this.pos;
        while (true) {
          const ch = this.buffer[++i];
          if (ch === "+")
            this.blockScalarKeep = true;
          else if (ch > "0" && ch <= "9")
            this.blockScalarIndent = Number(ch) - 1;
          else if (ch !== "-")
            break;
        }
        return yield* this.pushUntil((ch) => isEmpty(ch) || ch === "#");
      }
      *parseBlockScalar() {
        let nl = this.pos - 1;
        let indent = 0;
        let ch;
        loop: for (let i2 = this.pos; ch = this.buffer[i2]; ++i2) {
          switch (ch) {
            case " ":
              indent += 1;
              break;
            case "\n":
              nl = i2;
              indent = 0;
              break;
            case "\r": {
              const next = this.buffer[i2 + 1];
              if (!next && !this.atEnd)
                return this.setNext("block-scalar");
              if (next === "\n")
                break;
            }
            // fallthrough
            default:
              break loop;
          }
        }
        if (!ch && !this.atEnd)
          return this.setNext("block-scalar");
        if (indent >= this.indentNext) {
          if (this.blockScalarIndent === -1)
            this.indentNext = indent;
          else {
            this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
          }
          do {
            const cs = this.continueScalar(nl + 1);
            if (cs === -1)
              break;
            nl = this.buffer.indexOf("\n", cs);
          } while (nl !== -1);
          if (nl === -1) {
            if (!this.atEnd)
              return this.setNext("block-scalar");
            nl = this.buffer.length;
          }
        }
        let i = nl + 1;
        ch = this.buffer[i];
        while (ch === " ")
          ch = this.buffer[++i];
        if (ch === "	") {
          while (ch === "	" || ch === " " || ch === "\r" || ch === "\n")
            ch = this.buffer[++i];
          nl = i - 1;
        } else if (!this.blockScalarKeep) {
          do {
            let i2 = nl - 1;
            let ch2 = this.buffer[i2];
            if (ch2 === "\r")
              ch2 = this.buffer[--i2];
            const lastChar = i2;
            while (ch2 === " ")
              ch2 = this.buffer[--i2];
            if (ch2 === "\n" && i2 >= this.pos && i2 + 1 + indent > lastChar)
              nl = i2;
            else
              break;
          } while (true);
        }
        yield cst.SCALAR;
        yield* this.pushToIndex(nl + 1, true);
        return yield* this.parseLineStart();
      }
      *parsePlainScalar() {
        const inFlow = this.flowLevel > 0;
        let end = this.pos - 1;
        let i = this.pos - 1;
        let ch;
        while (ch = this.buffer[++i]) {
          if (ch === ":") {
            const next = this.buffer[i + 1];
            if (isEmpty(next) || inFlow && flowIndicatorChars.has(next))
              break;
            end = i;
          } else if (isEmpty(ch)) {
            let next = this.buffer[i + 1];
            if (ch === "\r") {
              if (next === "\n") {
                i += 1;
                ch = "\n";
                next = this.buffer[i + 1];
              } else
                end = i;
            }
            if (next === "#" || inFlow && flowIndicatorChars.has(next))
              break;
            if (ch === "\n") {
              const cs = this.continueScalar(i + 1);
              if (cs === -1)
                break;
              i = Math.max(i, cs - 2);
            }
          } else {
            if (inFlow && flowIndicatorChars.has(ch))
              break;
            end = i;
          }
        }
        if (!ch && !this.atEnd)
          return this.setNext("plain-scalar");
        yield cst.SCALAR;
        yield* this.pushToIndex(end + 1, true);
        return inFlow ? "flow" : "doc";
      }
      *pushCount(n) {
        if (n > 0) {
          yield this.buffer.substr(this.pos, n);
          this.pos += n;
          return n;
        }
        return 0;
      }
      *pushToIndex(i, allowEmpty) {
        const s = this.buffer.slice(this.pos, i);
        if (s) {
          yield s;
          this.pos += s.length;
          return s.length;
        } else if (allowEmpty)
          yield "";
        return 0;
      }
      *pushIndicators() {
        let n = 0;
        loop: while (true) {
          switch (this.charAt(0)) {
            case "!":
              n += yield* this.pushTag();
              n += yield* this.pushSpaces(true);
              continue loop;
            case "&":
              n += yield* this.pushUntil(isNotAnchorChar);
              n += yield* this.pushSpaces(true);
              continue loop;
            case "-":
            // this is an error
            case "?":
            // this is an error outside flow collections
            case ":": {
              const inFlow = this.flowLevel > 0;
              const ch1 = this.charAt(1);
              if (isEmpty(ch1) || inFlow && flowIndicatorChars.has(ch1)) {
                if (!inFlow)
                  this.indentNext = this.indentValue + 1;
                else if (this.flowKey)
                  this.flowKey = false;
                n += yield* this.pushCount(1);
                n += yield* this.pushSpaces(true);
                continue loop;
              }
            }
          }
          break loop;
        }
        return n;
      }
      *pushTag() {
        if (this.charAt(1) === "<") {
          let i = this.pos + 2;
          let ch = this.buffer[i];
          while (!isEmpty(ch) && ch !== ">")
            ch = this.buffer[++i];
          return yield* this.pushToIndex(ch === ">" ? i + 1 : i, false);
        } else {
          let i = this.pos + 1;
          let ch = this.buffer[i];
          while (ch) {
            if (tagChars.has(ch))
              ch = this.buffer[++i];
            else if (ch === "%" && hexDigits.has(this.buffer[i + 1]) && hexDigits.has(this.buffer[i + 2])) {
              ch = this.buffer[i += 3];
            } else
              break;
          }
          return yield* this.pushToIndex(i, false);
        }
      }
      *pushNewline() {
        const ch = this.buffer[this.pos];
        if (ch === "\n")
          return yield* this.pushCount(1);
        else if (ch === "\r" && this.charAt(1) === "\n")
          return yield* this.pushCount(2);
        else
          return 0;
      }
      *pushSpaces(allowTabs) {
        let i = this.pos - 1;
        let ch;
        do {
          ch = this.buffer[++i];
        } while (ch === " " || allowTabs && ch === "	");
        const n = i - this.pos;
        if (n > 0) {
          yield this.buffer.substr(this.pos, n);
          this.pos = i;
        }
        return n;
      }
      *pushUntil(test) {
        let i = this.pos;
        let ch = this.buffer[i];
        while (!test(ch))
          ch = this.buffer[++i];
        return yield* this.pushToIndex(i, false);
      }
    };
    exports.Lexer = Lexer;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/parse/line-counter.js
var require_line_counter = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/parse/line-counter.js"(exports) {
    "use strict";
    var LineCounter = class {
      constructor() {
        this.lineStarts = [];
        this.addNewLine = (offset) => this.lineStarts.push(offset);
        this.linePos = (offset) => {
          let low = 0;
          let high = this.lineStarts.length;
          while (low < high) {
            const mid = low + high >> 1;
            if (this.lineStarts[mid] < offset)
              low = mid + 1;
            else
              high = mid;
          }
          if (this.lineStarts[low] === offset)
            return { line: low + 1, col: 1 };
          if (low === 0)
            return { line: 0, col: offset };
          const start = this.lineStarts[low - 1];
          return { line: low, col: offset - start + 1 };
        };
      }
    };
    exports.LineCounter = LineCounter;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/parse/parser.js
var require_parser = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/parse/parser.js"(exports) {
    "use strict";
    var node_process = __require("process");
    var cst = require_cst();
    var lexer = require_lexer();
    function includesToken(list2, type) {
      for (let i = 0; i < list2.length; ++i)
        if (list2[i].type === type)
          return true;
      return false;
    }
    function findNonEmptyIndex(list2) {
      for (let i = 0; i < list2.length; ++i) {
        switch (list2[i].type) {
          case "space":
          case "comment":
          case "newline":
            break;
          default:
            return i;
        }
      }
      return -1;
    }
    function isFlowToken(token) {
      switch (token?.type) {
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
        case "flow-collection":
          return true;
        default:
          return false;
      }
    }
    function getPrevProps(parent) {
      switch (parent.type) {
        case "document":
          return parent.start;
        case "block-map": {
          const it = parent.items[parent.items.length - 1];
          return it.sep ?? it.start;
        }
        case "block-seq":
          return parent.items[parent.items.length - 1].start;
        /* istanbul ignore next should not happen */
        default:
          return [];
      }
    }
    function getFirstKeyStartProps(prev) {
      if (prev.length === 0)
        return [];
      let i = prev.length;
      loop: while (--i >= 0) {
        switch (prev[i].type) {
          case "doc-start":
          case "explicit-key-ind":
          case "map-value-ind":
          case "seq-item-ind":
          case "newline":
            break loop;
        }
      }
      while (prev[++i]?.type === "space") {
      }
      return prev.splice(i, prev.length);
    }
    function arrayPushArray(target2, source) {
      if (source.length < 1e5)
        Array.prototype.push.apply(target2, source);
      else
        for (let i = 0; i < source.length; ++i)
          target2.push(source[i]);
    }
    function fixFlowSeqItems(fc) {
      if (fc.start.type === "flow-seq-start") {
        for (const it of fc.items) {
          if (it.sep && !it.value && !includesToken(it.start, "explicit-key-ind") && !includesToken(it.sep, "map-value-ind")) {
            if (it.key)
              it.value = it.key;
            delete it.key;
            if (isFlowToken(it.value)) {
              if (it.value.end)
                arrayPushArray(it.value.end, it.sep);
              else
                it.value.end = it.sep;
            } else
              arrayPushArray(it.start, it.sep);
            delete it.sep;
          }
        }
      }
    }
    var Parser = class {
      /**
       * @param onNewLine - If defined, called separately with the start position of
       *   each new line (in `parse()`, including the start of input).
       */
      constructor(onNewLine) {
        this.atNewLine = true;
        this.atScalar = false;
        this.indent = 0;
        this.offset = 0;
        this.onKeyLine = false;
        this.stack = [];
        this.source = "";
        this.type = "";
        this.lexer = new lexer.Lexer();
        this.onNewLine = onNewLine;
      }
      /**
       * Parse `source` as a YAML stream.
       * If `incomplete`, a part of the last line may be left as a buffer for the next call.
       *
       * Errors are not thrown, but yielded as `{ type: 'error', message }` tokens.
       *
       * @returns A generator of tokens representing each directive, document, and other structure.
       */
      *parse(source, incomplete = false) {
        if (this.onNewLine && this.offset === 0)
          this.onNewLine(0);
        for (const lexeme of this.lexer.lex(source, incomplete))
          yield* this.next(lexeme);
        if (!incomplete)
          yield* this.end();
      }
      /**
       * Advance the parser by the `source` of one lexical token.
       */
      *next(source) {
        this.source = source;
        if (node_process.env.LOG_TOKENS)
          console.log("|", cst.prettyToken(source));
        if (this.atScalar) {
          this.atScalar = false;
          yield* this.step();
          this.offset += source.length;
          return;
        }
        const type = cst.tokenType(source);
        if (!type) {
          const message = `Not a YAML token: ${source}`;
          yield* this.pop({ type: "error", offset: this.offset, message, source });
          this.offset += source.length;
        } else if (type === "scalar") {
          this.atNewLine = false;
          this.atScalar = true;
          this.type = "scalar";
        } else {
          this.type = type;
          yield* this.step();
          switch (type) {
            case "newline":
              this.atNewLine = true;
              this.indent = 0;
              if (this.onNewLine)
                this.onNewLine(this.offset + source.length);
              break;
            case "space":
              if (this.atNewLine && source[0] === " ")
                this.indent += source.length;
              break;
            case "explicit-key-ind":
            case "map-value-ind":
            case "seq-item-ind":
              if (this.atNewLine)
                this.indent += source.length;
              break;
            case "doc-mode":
            case "flow-error-end":
              return;
            default:
              this.atNewLine = false;
          }
          this.offset += source.length;
        }
      }
      /** Call at end of input to push out any remaining constructions */
      *end() {
        while (this.stack.length > 0)
          yield* this.pop();
      }
      get sourceToken() {
        const st = {
          type: this.type,
          offset: this.offset,
          indent: this.indent,
          source: this.source
        };
        return st;
      }
      *step() {
        const top = this.peek(1);
        if (this.type === "doc-end" && top?.type !== "doc-end") {
          while (this.stack.length > 0)
            yield* this.pop();
          this.stack.push({
            type: "doc-end",
            offset: this.offset,
            source: this.source
          });
          return;
        }
        if (!top)
          return yield* this.stream();
        switch (top.type) {
          case "document":
            return yield* this.document(top);
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return yield* this.scalar(top);
          case "block-scalar":
            return yield* this.blockScalar(top);
          case "block-map":
            return yield* this.blockMap(top);
          case "block-seq":
            return yield* this.blockSequence(top);
          case "flow-collection":
            return yield* this.flowCollection(top);
          case "doc-end":
            return yield* this.documentEnd(top);
        }
        yield* this.pop();
      }
      peek(n) {
        return this.stack[this.stack.length - n];
      }
      *pop(error) {
        const token = error ?? this.stack.pop();
        if (!token) {
          const message = "Tried to pop an empty stack";
          yield { type: "error", offset: this.offset, source: "", message };
        } else if (this.stack.length === 0) {
          yield token;
        } else {
          const top = this.peek(1);
          if (token.type === "block-scalar") {
            token.indent = "indent" in top ? top.indent : 0;
          } else if (token.type === "flow-collection" && top.type === "document") {
            token.indent = 0;
          }
          if (token.type === "flow-collection")
            fixFlowSeqItems(token);
          switch (top.type) {
            case "document":
              top.value = token;
              break;
            case "block-scalar":
              top.props.push(token);
              break;
            case "block-map": {
              const it = top.items[top.items.length - 1];
              if (it.value) {
                top.items.push({ start: [], key: token, sep: [] });
                this.onKeyLine = true;
                return;
              } else if (it.sep) {
                it.value = token;
              } else {
                Object.assign(it, { key: token, sep: [] });
                this.onKeyLine = !it.explicitKey;
                return;
              }
              break;
            }
            case "block-seq": {
              const it = top.items[top.items.length - 1];
              if (it.value)
                top.items.push({ start: [], value: token });
              else
                it.value = token;
              break;
            }
            case "flow-collection": {
              const it = top.items[top.items.length - 1];
              if (!it || it.value)
                top.items.push({ start: [], key: token, sep: [] });
              else if (it.sep)
                it.value = token;
              else
                Object.assign(it, { key: token, sep: [] });
              return;
            }
            /* istanbul ignore next should not happen */
            default:
              yield* this.pop();
              yield* this.pop(token);
          }
          if ((top.type === "document" || top.type === "block-map" || top.type === "block-seq") && (token.type === "block-map" || token.type === "block-seq")) {
            const last = token.items[token.items.length - 1];
            if (last && !last.sep && !last.value && last.start.length > 0 && findNonEmptyIndex(last.start) === -1 && (token.indent === 0 || last.start.every((st) => st.type !== "comment" || st.indent < token.indent))) {
              if (top.type === "document")
                top.end = last.start;
              else
                top.items.push({ start: last.start });
              token.items.splice(-1, 1);
            }
          }
        }
      }
      *stream() {
        switch (this.type) {
          case "directive-line":
            yield { type: "directive", offset: this.offset, source: this.source };
            return;
          case "byte-order-mark":
          case "space":
          case "comment":
          case "newline":
            yield this.sourceToken;
            return;
          case "doc-mode":
          case "doc-start": {
            const doc = {
              type: "document",
              offset: this.offset,
              start: []
            };
            if (this.type === "doc-start")
              doc.start.push(this.sourceToken);
            this.stack.push(doc);
            return;
          }
        }
        yield {
          type: "error",
          offset: this.offset,
          message: `Unexpected ${this.type} token in YAML stream`,
          source: this.source
        };
      }
      *document(doc) {
        if (doc.value)
          return yield* this.lineEnd(doc);
        switch (this.type) {
          case "doc-start": {
            if (findNonEmptyIndex(doc.start) !== -1) {
              yield* this.pop();
              yield* this.step();
            } else
              doc.start.push(this.sourceToken);
            return;
          }
          case "anchor":
          case "tag":
          case "space":
          case "comment":
          case "newline":
            doc.start.push(this.sourceToken);
            return;
        }
        const bv = this.startBlockValue(doc);
        if (bv)
          this.stack.push(bv);
        else {
          yield {
            type: "error",
            offset: this.offset,
            message: `Unexpected ${this.type} token in YAML document`,
            source: this.source
          };
        }
      }
      *scalar(scalar) {
        if (this.type === "map-value-ind") {
          const prev = getPrevProps(this.peek(2));
          const start = getFirstKeyStartProps(prev);
          let sep;
          if (scalar.end) {
            sep = scalar.end;
            sep.push(this.sourceToken);
            delete scalar.end;
          } else
            sep = [this.sourceToken];
          const map = {
            type: "block-map",
            offset: scalar.offset,
            indent: scalar.indent,
            items: [{ start, key: scalar, sep }]
          };
          this.onKeyLine = true;
          this.stack[this.stack.length - 1] = map;
        } else
          yield* this.lineEnd(scalar);
      }
      *blockScalar(scalar) {
        switch (this.type) {
          case "space":
          case "comment":
          case "newline":
            scalar.props.push(this.sourceToken);
            return;
          case "scalar":
            scalar.source = this.source;
            this.atNewLine = true;
            this.indent = 0;
            if (this.onNewLine) {
              let nl = this.source.indexOf("\n") + 1;
              while (nl !== 0) {
                this.onNewLine(this.offset + nl);
                nl = this.source.indexOf("\n", nl) + 1;
              }
            }
            yield* this.pop();
            break;
          /* istanbul ignore next should not happen */
          default:
            yield* this.pop();
            yield* this.step();
        }
      }
      *blockMap(map) {
        const it = map.items[map.items.length - 1];
        switch (this.type) {
          case "newline":
            this.onKeyLine = false;
            if (it.value) {
              const end = "end" in it.value ? it.value.end : void 0;
              const last = Array.isArray(end) ? end[end.length - 1] : void 0;
              if (last?.type === "comment")
                end?.push(this.sourceToken);
              else
                map.items.push({ start: [this.sourceToken] });
            } else if (it.sep) {
              it.sep.push(this.sourceToken);
            } else {
              it.start.push(this.sourceToken);
            }
            return;
          case "space":
          case "comment":
            if (it.value) {
              map.items.push({ start: [this.sourceToken] });
            } else if (it.sep) {
              it.sep.push(this.sourceToken);
            } else {
              if (this.atIndentedComment(it.start, map.indent)) {
                const prev = map.items[map.items.length - 2];
                const end = prev?.value?.end;
                if (Array.isArray(end)) {
                  arrayPushArray(end, it.start);
                  end.push(this.sourceToken);
                  map.items.pop();
                  return;
                }
              }
              it.start.push(this.sourceToken);
            }
            return;
        }
        if (this.indent >= map.indent) {
          const atMapIndent = !this.onKeyLine && this.indent === map.indent;
          const atNextItem = atMapIndent && (it.sep || it.explicitKey) && this.type !== "seq-item-ind";
          let start = [];
          if (atNextItem && it.sep && !it.value) {
            const nl = [];
            for (let i = 0; i < it.sep.length; ++i) {
              const st = it.sep[i];
              switch (st.type) {
                case "newline":
                  nl.push(i);
                  break;
                case "space":
                  break;
                case "comment":
                  if (st.indent > map.indent)
                    nl.length = 0;
                  break;
                default:
                  nl.length = 0;
              }
            }
            if (nl.length >= 2)
              start = it.sep.splice(nl[1]);
          }
          switch (this.type) {
            case "anchor":
            case "tag":
              if (atNextItem || it.value) {
                start.push(this.sourceToken);
                map.items.push({ start });
                this.onKeyLine = true;
              } else if (it.sep) {
                it.sep.push(this.sourceToken);
              } else {
                it.start.push(this.sourceToken);
              }
              return;
            case "explicit-key-ind":
              if (!it.sep && !it.explicitKey) {
                it.start.push(this.sourceToken);
                it.explicitKey = true;
              } else if (atNextItem || it.value) {
                start.push(this.sourceToken);
                map.items.push({ start, explicitKey: true });
              } else {
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: [this.sourceToken], explicitKey: true }]
                });
              }
              this.onKeyLine = true;
              return;
            case "map-value-ind":
              if (it.explicitKey) {
                if (!it.sep) {
                  if (includesToken(it.start, "newline")) {
                    Object.assign(it, { key: null, sep: [this.sourceToken] });
                  } else {
                    const start2 = getFirstKeyStartProps(it.start);
                    this.stack.push({
                      type: "block-map",
                      offset: this.offset,
                      indent: this.indent,
                      items: [{ start: start2, key: null, sep: [this.sourceToken] }]
                    });
                  }
                } else if (it.value) {
                  map.items.push({ start: [], key: null, sep: [this.sourceToken] });
                } else if (includesToken(it.sep, "map-value-ind")) {
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start, key: null, sep: [this.sourceToken] }]
                  });
                } else if (isFlowToken(it.key) && !includesToken(it.sep, "newline")) {
                  const start2 = getFirstKeyStartProps(it.start);
                  const key = it.key;
                  const sep = it.sep;
                  sep.push(this.sourceToken);
                  delete it.key;
                  delete it.sep;
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: start2, key, sep }]
                  });
                } else if (start.length > 0) {
                  it.sep = it.sep.concat(start, this.sourceToken);
                } else {
                  it.sep.push(this.sourceToken);
                }
              } else {
                if (!it.sep) {
                  Object.assign(it, { key: null, sep: [this.sourceToken] });
                } else if (it.value || atNextItem) {
                  map.items.push({ start, key: null, sep: [this.sourceToken] });
                } else if (includesToken(it.sep, "map-value-ind")) {
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: [], key: null, sep: [this.sourceToken] }]
                  });
                } else {
                  it.sep.push(this.sourceToken);
                }
              }
              this.onKeyLine = true;
              return;
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar": {
              const fs = this.flowScalar(this.type);
              if (atNextItem || it.value) {
                map.items.push({ start, key: fs, sep: [] });
                this.onKeyLine = true;
              } else if (it.sep) {
                this.stack.push(fs);
              } else {
                Object.assign(it, { key: fs, sep: [] });
                this.onKeyLine = true;
              }
              return;
            }
            default: {
              const bv = this.startBlockValue(map);
              if (bv) {
                if (bv.type === "block-seq") {
                  if (!it.explicitKey && it.sep && !includesToken(it.sep, "newline")) {
                    yield* this.pop({
                      type: "error",
                      offset: this.offset,
                      message: "Unexpected block-seq-ind on same line with key",
                      source: this.source
                    });
                    return;
                  }
                } else if (atMapIndent) {
                  map.items.push({ start });
                }
                this.stack.push(bv);
                return;
              }
            }
          }
        }
        yield* this.pop();
        yield* this.step();
      }
      *blockSequence(seq) {
        const it = seq.items[seq.items.length - 1];
        switch (this.type) {
          case "newline":
            if (it.value) {
              const end = "end" in it.value ? it.value.end : void 0;
              const last = Array.isArray(end) ? end[end.length - 1] : void 0;
              if (last?.type === "comment")
                end?.push(this.sourceToken);
              else
                seq.items.push({ start: [this.sourceToken] });
            } else
              it.start.push(this.sourceToken);
            return;
          case "space":
          case "comment":
            if (it.value)
              seq.items.push({ start: [this.sourceToken] });
            else {
              if (this.atIndentedComment(it.start, seq.indent)) {
                const prev = seq.items[seq.items.length - 2];
                const end = prev?.value?.end;
                if (Array.isArray(end)) {
                  arrayPushArray(end, it.start);
                  end.push(this.sourceToken);
                  seq.items.pop();
                  return;
                }
              }
              it.start.push(this.sourceToken);
            }
            return;
          case "anchor":
          case "tag":
            if (it.value || this.indent <= seq.indent)
              break;
            it.start.push(this.sourceToken);
            return;
          case "seq-item-ind":
            if (this.indent !== seq.indent)
              break;
            if (it.value || includesToken(it.start, "seq-item-ind"))
              seq.items.push({ start: [this.sourceToken] });
            else
              it.start.push(this.sourceToken);
            return;
        }
        if (this.indent > seq.indent) {
          const bv = this.startBlockValue(seq);
          if (bv) {
            this.stack.push(bv);
            return;
          }
        }
        yield* this.pop();
        yield* this.step();
      }
      *flowCollection(fc) {
        const it = fc.items[fc.items.length - 1];
        if (this.type === "flow-error-end") {
          let top;
          do {
            yield* this.pop();
            top = this.peek(1);
          } while (top?.type === "flow-collection");
        } else if (fc.end.length === 0) {
          switch (this.type) {
            case "comma":
            case "explicit-key-ind":
              if (!it || it.sep)
                fc.items.push({ start: [this.sourceToken] });
              else
                it.start.push(this.sourceToken);
              return;
            case "map-value-ind":
              if (!it || it.value)
                fc.items.push({ start: [], key: null, sep: [this.sourceToken] });
              else if (it.sep)
                it.sep.push(this.sourceToken);
              else
                Object.assign(it, { key: null, sep: [this.sourceToken] });
              return;
            case "space":
            case "comment":
            case "newline":
            case "anchor":
            case "tag":
              if (!it || it.value)
                fc.items.push({ start: [this.sourceToken] });
              else if (it.sep)
                it.sep.push(this.sourceToken);
              else
                it.start.push(this.sourceToken);
              return;
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar": {
              const fs = this.flowScalar(this.type);
              if (!it || it.value)
                fc.items.push({ start: [], key: fs, sep: [] });
              else if (it.sep)
                this.stack.push(fs);
              else
                Object.assign(it, { key: fs, sep: [] });
              return;
            }
            case "flow-map-end":
            case "flow-seq-end":
              fc.end.push(this.sourceToken);
              return;
          }
          const bv = this.startBlockValue(fc);
          if (bv)
            this.stack.push(bv);
          else {
            yield* this.pop();
            yield* this.step();
          }
        } else {
          const parent = this.peek(2);
          if (parent.type === "block-map" && (this.type === "map-value-ind" && parent.indent === fc.indent || this.type === "newline" && !parent.items[parent.items.length - 1].sep)) {
            yield* this.pop();
            yield* this.step();
          } else if (this.type === "map-value-ind" && parent.type !== "flow-collection") {
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            fixFlowSeqItems(fc);
            const sep = fc.end.splice(1, fc.end.length);
            sep.push(this.sourceToken);
            const map = {
              type: "block-map",
              offset: fc.offset,
              indent: fc.indent,
              items: [{ start, key: fc, sep }]
            };
            this.onKeyLine = true;
            this.stack[this.stack.length - 1] = map;
          } else {
            yield* this.lineEnd(fc);
          }
        }
      }
      flowScalar(type) {
        if (this.onNewLine) {
          let nl = this.source.indexOf("\n") + 1;
          while (nl !== 0) {
            this.onNewLine(this.offset + nl);
            nl = this.source.indexOf("\n", nl) + 1;
          }
        }
        return {
          type,
          offset: this.offset,
          indent: this.indent,
          source: this.source
        };
      }
      startBlockValue(parent) {
        switch (this.type) {
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return this.flowScalar(this.type);
          case "block-scalar-header":
            return {
              type: "block-scalar",
              offset: this.offset,
              indent: this.indent,
              props: [this.sourceToken],
              source: ""
            };
          case "flow-map-start":
          case "flow-seq-start":
            return {
              type: "flow-collection",
              offset: this.offset,
              indent: this.indent,
              start: this.sourceToken,
              items: [],
              end: []
            };
          case "seq-item-ind":
            return {
              type: "block-seq",
              offset: this.offset,
              indent: this.indent,
              items: [{ start: [this.sourceToken] }]
            };
          case "explicit-key-ind": {
            this.onKeyLine = true;
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            start.push(this.sourceToken);
            return {
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start, explicitKey: true }]
            };
          }
          case "map-value-ind": {
            this.onKeyLine = true;
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            return {
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start, key: null, sep: [this.sourceToken] }]
            };
          }
        }
        return null;
      }
      atIndentedComment(start, indent) {
        if (this.type !== "comment")
          return false;
        if (this.indent <= indent)
          return false;
        return start.every((st) => st.type === "newline" || st.type === "space");
      }
      *documentEnd(docEnd) {
        if (this.type !== "doc-mode") {
          if (docEnd.end)
            docEnd.end.push(this.sourceToken);
          else
            docEnd.end = [this.sourceToken];
          if (this.type === "newline")
            yield* this.pop();
        }
      }
      *lineEnd(token) {
        switch (this.type) {
          case "comma":
          case "doc-start":
          case "doc-end":
          case "flow-seq-end":
          case "flow-map-end":
          case "map-value-ind":
            yield* this.pop();
            yield* this.step();
            break;
          case "newline":
            this.onKeyLine = false;
          // fallthrough
          case "space":
          case "comment":
          default:
            if (token.end)
              token.end.push(this.sourceToken);
            else
              token.end = [this.sourceToken];
            if (this.type === "newline")
              yield* this.pop();
        }
      }
    };
    exports.Parser = Parser;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/public-api.js
var require_public_api = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/public-api.js"(exports) {
    "use strict";
    var composer = require_composer();
    var Document = require_Document();
    var errors = require_errors();
    var log = require_log();
    var identity = require_identity();
    var lineCounter = require_line_counter();
    var parser = require_parser();
    function parseOptions(options) {
      const prettyErrors = options.prettyErrors !== false;
      const lineCounter$1 = options.lineCounter || prettyErrors && new lineCounter.LineCounter() || null;
      return { lineCounter: lineCounter$1, prettyErrors };
    }
    function parseAllDocuments(source, options = {}) {
      const { lineCounter: lineCounter2, prettyErrors } = parseOptions(options);
      const parser$1 = new parser.Parser(lineCounter2?.addNewLine);
      const composer$1 = new composer.Composer(options);
      const docs = Array.from(composer$1.compose(parser$1.parse(source)));
      if (prettyErrors && lineCounter2)
        for (const doc of docs) {
          doc.errors.forEach(errors.prettifyError(source, lineCounter2));
          doc.warnings.forEach(errors.prettifyError(source, lineCounter2));
        }
      if (docs.length > 0)
        return docs;
      return Object.assign([], { empty: true }, composer$1.streamInfo());
    }
    function parseDocument(source, options = {}) {
      const { lineCounter: lineCounter2, prettyErrors } = parseOptions(options);
      const parser$1 = new parser.Parser(lineCounter2?.addNewLine);
      const composer$1 = new composer.Composer(options);
      let doc = null;
      for (const _doc of composer$1.compose(parser$1.parse(source), true, source.length)) {
        if (!doc)
          doc = _doc;
        else if (doc.options.logLevel !== "silent") {
          doc.errors.push(new errors.YAMLParseError(_doc.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
          break;
        }
      }
      if (prettyErrors && lineCounter2) {
        doc.errors.forEach(errors.prettifyError(source, lineCounter2));
        doc.warnings.forEach(errors.prettifyError(source, lineCounter2));
      }
      return doc;
    }
    function parse(src, reviver, options) {
      let _reviver = void 0;
      if (typeof reviver === "function") {
        _reviver = reviver;
      } else if (options === void 0 && reviver && typeof reviver === "object") {
        options = reviver;
      }
      const doc = parseDocument(src, options);
      if (!doc)
        return null;
      doc.warnings.forEach((warning) => log.warn(doc.options.logLevel, warning));
      if (doc.errors.length > 0) {
        if (doc.options.logLevel !== "silent")
          throw doc.errors[0];
        else
          doc.errors = [];
      }
      return doc.toJS(Object.assign({ reviver: _reviver }, options));
    }
    function stringify(value, replacer, options) {
      let _replacer = null;
      if (typeof replacer === "function" || Array.isArray(replacer)) {
        _replacer = replacer;
      } else if (options === void 0 && replacer) {
        options = replacer;
      }
      if (typeof options === "string")
        options = options.length;
      if (typeof options === "number") {
        const indent = Math.round(options);
        options = indent < 1 ? void 0 : indent > 8 ? { indent: 8 } : { indent };
      }
      if (value === void 0) {
        const { keepUndefined } = options ?? replacer ?? {};
        if (!keepUndefined)
          return void 0;
      }
      if (identity.isDocument(value) && !_replacer)
        return value.toString(options);
      return new Document.Document(value, _replacer, options).toString(options);
    }
    exports.parse = parse;
    exports.parseAllDocuments = parseAllDocuments;
    exports.parseDocument = parseDocument;
    exports.stringify = stringify;
  }
});

// ../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/index.js
var require_dist = __commonJS({
  "../../node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/dist/index.js"(exports) {
    "use strict";
    var composer = require_composer();
    var Document = require_Document();
    var Schema = require_Schema();
    var errors = require_errors();
    var Alias = require_Alias();
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar = require_Scalar();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var cst = require_cst();
    var lexer = require_lexer();
    var lineCounter = require_line_counter();
    var parser = require_parser();
    var publicApi = require_public_api();
    var visit = require_visit();
    exports.Composer = composer.Composer;
    exports.Document = Document.Document;
    exports.Schema = Schema.Schema;
    exports.YAMLError = errors.YAMLError;
    exports.YAMLParseError = errors.YAMLParseError;
    exports.YAMLWarning = errors.YAMLWarning;
    exports.Alias = Alias.Alias;
    exports.isAlias = identity.isAlias;
    exports.isCollection = identity.isCollection;
    exports.isDocument = identity.isDocument;
    exports.isMap = identity.isMap;
    exports.isNode = identity.isNode;
    exports.isPair = identity.isPair;
    exports.isScalar = identity.isScalar;
    exports.isSeq = identity.isSeq;
    exports.Pair = Pair.Pair;
    exports.Scalar = Scalar.Scalar;
    exports.YAMLMap = YAMLMap.YAMLMap;
    exports.YAMLSeq = YAMLSeq.YAMLSeq;
    exports.CST = cst;
    exports.Lexer = lexer.Lexer;
    exports.LineCounter = lineCounter.LineCounter;
    exports.Parser = parser.Parser;
    exports.parse = publicApi.parse;
    exports.parseAllDocuments = publicApi.parseAllDocuments;
    exports.parseDocument = publicApi.parseDocument;
    exports.stringify = publicApi.stringify;
    exports.visit = visit.visit;
    exports.visitAsync = visit.visitAsync;
  }
});

// src/config.ts
import z from "@deepseek-ai/schemastery";
function described(schema, en, zh) {
  return schema.description(en).i18n({ en: { $description: en }, zh: { $description: zh } });
}
var Config = z.object({
  editorMaxBytes: described(
    z.natural().min(65536).max(8388608).default(2097152),
    "Largest text or project metadata file, in bytes, the workbenches read or save (64 KiB to 8 MiB). Larger files are refused and must be edited through the Agent or another editor.",
    "\u5DE5\u4F5C\u53F0\u53EF\u8BFB\u53D6\u6216\u4FDD\u5B58\u7684\u5355\u4E2A\u6587\u672C\u4E0E\u9879\u76EE\u5143\u6570\u636E\u6587\u4EF6\u4E0A\u9650\uFF08\u5B57\u8282\uFF0C64 KiB \u81F3 8 MiB\uFF09\uFF1B\u8D85\u51FA\u7684\u6587\u4EF6\u4F1A\u88AB\u62D2\u7EDD\uFF0C\u9700\u8981\u901A\u8FC7 Agent \u6216\u5176\u4ED6\u7F16\u8F91\u5668\u4FEE\u6539\u3002"
  ),
  welcomeGuide: described(
    z.boolean().default(true).volatile(),
    "Show the Oh Story welcome guide in blank Sessions. Takes effect immediately without restarting DSH.",
    "\u5728\u7A7A\u767D\u4F1A\u8BDD\u4E2D\u663E\u793A Oh Story \u4F7F\u7528\u5F15\u5BFC\uFF1B\u4FEE\u6539\u540E\u7ACB\u5373\u751F\u6548\uFF0C\u65E0\u9700\u91CD\u542F DSH\u3002"
  )
});
function readWelcomeGuideConfig(value) {
  return value?.get() ?? true;
}

// src/skill-provider.ts
var import_yaml = __toESM(require_dist(), 1);
import { readdir, readFile } from "node:fs/promises";
import { isAbsolute, join as join2, relative, resolve as resolve3 } from "node:path";
import { pathToFileURL } from "node:url";

// src/bundled-paths.ts
import { basename, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
function bundledKnowledgePath(metaUrl, knowledgeSubpath) {
  const current = dirname(fileURLToPath(metaUrl));
  return basename(current) === "src" ? resolve(current, "../../knowledge", knowledgeSubpath) : resolve(current, knowledgeSubpath);
}

// src/drama-adapters.ts
import { createHash, randomUUID } from "node:crypto";
import { access, lstat, mkdir, rename, unlink, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname as dirname2, join, resolve as resolve2 } from "node:path";

// src/credential-env.ts
import { DSH_ENV_PREFIX, SENSITIVE_ENV_PATTERN } from "@deepseek-ai/dsh-subprocess";
var OH_STORY_MEDIA_RUN_TOOL_NAME = "oh_story_media_run";
function visibleToAgentShell(name2) {
  return !SENSITIVE_ENV_PATTERN.test(name2) && !name2.toUpperCase().startsWith(DSH_ENV_PREFIX);
}
function presentOnHost(name2, env = process.env) {
  return (env[name2] ?? "").trim() !== "";
}
function redactCredentials(text2, credentials) {
  let redacted = text2;
  for (const [name2, value] of Object.entries(credentials)) {
    if (visibleToAgentShell(name2) || value === "") continue;
    redacted = redacted.split(value).join(`[${name2} redacted]`);
  }
  return redacted;
}

// src/drama-adapters.ts
var ADAPTER_OPTIONAL_ENV_NOTES = {
  "openai-image": [
    {
      name: "OPENAI_IMAGE_MODEL",
      label: "\u9ED8\u8BA4\u56FE\u7247\u6A21\u578B",
      note: "Drama \u4E0D\u786C\u7F16\u7801\u6A21\u578B\u7248\u672C\uFF1B\u672A\u8BBE\u7F6E\u65F6\u987B\u5728\u4EFB\u52A1 parameters.model \u4E2D\u663E\u5F0F\u6307\u5B9A\u6A21\u578B ID\u3002"
    },
    {
      name: "OPENAI_BASE_URL",
      label: "\u63A5\u53E3\u5730\u5740\u8986\u76D6",
      note: "\u53EF\u9009 HTTPS \u5730\u5740\u8986\u76D6\uFF0C\u9ED8\u8BA4 https://api.openai.com/v1\u3002"
    }
  ],
  seedance: [
    {
      name: "SEEDANCE_BASE_URL",
      label: "\u63A5\u53E3\u5730\u5740\u8986\u76D6",
      note: "\u53EF\u9009\uFF0C\u9ED8\u8BA4 https://ark.cn-beijing.volces.com/api/v3\u3002"
    }
  ],
  "minimax-h3": [
    {
      name: "MINIMAX_VIDEO_BASE_URL",
      label: "\u56FD\u5185/\u6D77\u5916\u7AD9\u5730\u5740",
      note: "\u9ED8\u8BA4\u6D77\u5916\u7AD9 https://api.minimax.io/v2\uFF1B\u56FD\u5185\u7AD9\u8D26\u53F7\u8BF7\u8BBE\u4E3A https://api.minimaxi.com/v2\u3002"
    }
  ],
  "minimax-music": [
    {
      name: "MINIMAX_MUSIC_MODEL",
      label: "\u9ED8\u8BA4\u97F3\u4E50\u6A21\u578B",
      note: "Drama \u4E0D\u786C\u7F16\u7801\u6A21\u578B\u7248\u672C\uFF1B\u672A\u8BBE\u7F6E\u65F6\u987B\u5728\u4EFB\u52A1 parameters.model \u4E2D\u663E\u5F0F\u6307\u5B9A\u6A21\u578B ID\u3002"
    },
    {
      name: "MINIMAX_BASE_URL",
      label: "\u56FD\u5185/\u6D77\u5916\u7AD9\u5730\u5740",
      note: "\u9ED8\u8BA4\u6D77\u5916\u7AD9 https://api.minimax.io/v1\uFF1B\u56FD\u5185\u7AD9\u8D26\u53F7\u8BF7\u8BBE\u4E3A https://api.minimaxi.com/v1\u3002"
    }
  ],
  "minimax-speech": [
    {
      name: "MINIMAX_BASE_URL",
      label: "\u56FD\u5185/\u6D77\u5916\u7AD9\u5730\u5740",
      note: "\u9ED8\u8BA4\u6D77\u5916\u7AD9 https://api.minimax.io/v1\uFF1B\u56FD\u5185\u7AD9\u8D26\u53F7\u8BF7\u8BBE\u4E3A https://api.minimaxi.com/v1\u3002"
    }
  ]
};
var DRAMA_ADAPTER_CONFIG_ENV = "OH_STORY_DRAMA_ADAPTER_CONFIG";
var PROVIDER_SCRIPT = "short-drama-produce/scripts/provider_adapters.py";
var BUILTIN_PROVIDERS_REFERENCE = "short-drama-produce/references/builtin-providers.md";
var DRAMA_ADAPTERS = [
  {
    name: "openai-image",
    label: "OpenAI Image",
    modality: "image",
    requiredEnv: ["OPENAI_API_KEY"],
    optionalEnv: ["OPENAI_IMAGE_MODEL", "OPENAI_BASE_URL"],
    timeoutSeconds: 600,
    reference: BUILTIN_PROVIDERS_REFERENCE,
    referenceHeading: "OpenAI \u56FE\u7247\uFF08GPT Image\uFF09"
  },
  {
    name: "seedance",
    label: "Seedance",
    modality: "video",
    requiredEnv: ["ARK_API_KEY", "SEEDANCE_MODEL"],
    optionalEnv: [
      "SEEDANCE_BASE_URL",
      "SEEDANCE_POLL_INTERVAL",
      "SEEDANCE_TIMEOUT_SECONDS",
      "SEEDANCE_ALLOWED_RATIOS",
      "SEEDANCE_MIN_DURATION",
      "SEEDANCE_MAX_DURATION"
    ],
    timeoutSeconds: 3600,
    reference: BUILTIN_PROVIDERS_REFERENCE,
    referenceHeading: "Seedance"
  },
  {
    name: "minimax-h3",
    label: "MiniMax H3",
    modality: "video",
    requiredEnv: ["MINIMAX_API_KEY", "MINIMAX_VIDEO_MODEL"],
    optionalEnv: [
      "MINIMAX_VIDEO_BASE_URL",
      "MINIMAX_VIDEO_POLL_INTERVAL",
      "MINIMAX_VIDEO_TIMEOUT_SECONDS",
      "MINIMAX_VIDEO_ALLOWED_RESOLUTIONS",
      "MINIMAX_VIDEO_RESOLUTIONS",
      "MINIMAX_VIDEO_ALLOWED_RATIOS",
      "MINIMAX_VIDEO_RATIOS",
      "MINIMAX_VIDEO_MIN_DURATION",
      "MINIMAX_VIDEO_MAX_DURATION"
    ],
    timeoutSeconds: 3600,
    reference: BUILTIN_PROVIDERS_REFERENCE,
    referenceHeading: "MiniMax H3 \u89C6\u9891"
  },
  {
    name: "minimax-music",
    label: "MiniMax Music",
    modality: "music",
    requiredEnv: ["MINIMAX_API_KEY"],
    optionalEnv: ["MINIMAX_MUSIC_MODEL", "MINIMAX_BASE_URL"],
    timeoutSeconds: 600,
    reference: BUILTIN_PROVIDERS_REFERENCE,
    referenceHeading: "MiniMax \u97F3\u4E50"
  },
  {
    name: "minimax-speech",
    label: "MiniMax Speech",
    modality: "tts",
    requiredEnv: ["MINIMAX_API_KEY"],
    optionalEnv: ["MINIMAX_BASE_URL"],
    timeoutSeconds: 600,
    reference: BUILTIN_PROVIDERS_REFERENCE,
    referenceHeading: "MiniMax \u8BED\u97F3"
  }
];
var DRAMA_ADAPTER_ALIASES = {
  "gpt-image-2": "openai-image"
};
function defaultAdapterConfigRoot(env = process.env, platform = process.platform) {
  const cache = env.XDG_CACHE_HOME ?? "";
  return platform === "linux" && cache.startsWith("/") ? cache : join(homedir(), ".cache");
}
function generatedDirectory(temporaryRoot) {
  const uid = process.getuid?.();
  return join(temporaryRoot, uid === void 0 ? "oh-story-dsh" : `oh-story-dsh-${String(uid)}`);
}
function dramaAdapterConfigPath(skillRoot, env = process.env, temporaryRoot = defaultAdapterConfigRoot(env)) {
  const custom = env[DRAMA_ADAPTER_CONFIG_ENV] ?? "";
  if (custom !== "") return { path: resolve2(custom), generated: false };
  const key = createHash("sha256").update(resolve2(skillRoot)).digest("hex").slice(0, 12);
  return { path: join(generatedDirectory(temporaryRoot), `drama-adapters-${key}.json`), generated: true };
}
async function privateDirectory(path) {
  await mkdir(path, { recursive: true, mode: 448 });
  const info = await lstat(path);
  if (!info.isDirectory()) return false;
  const uid = process.getuid?.();
  return uid === void 0 || info.uid === uid;
}
function dramaAdapterConfigDocument(skillRoot, python = "python3") {
  const script = resolve2(skillRoot, PROVIDER_SCRIPT);
  const adapters = {};
  for (const adapter of DRAMA_ADAPTERS) {
    adapters[adapter.name] = { command: [python, script, adapter.name], timeout_seconds: adapter.timeoutSeconds };
  }
  for (const [alias, canonical] of Object.entries(DRAMA_ADAPTER_ALIASES)) {
    const target2 = DRAMA_ADAPTERS.find((adapter) => adapter.name === canonical);
    if (target2 !== void 0) {
      adapters[alias] = { command: [python, script, alias], timeout_seconds: target2.timeoutSeconds };
    }
  }
  return { adapters };
}
var adapterWrites = /* @__PURE__ */ new Map();
async function ensureDramaAdapterConfig(skillRoot, options = {}) {
  const env = options.env ?? process.env;
  const location = dramaAdapterConfigPath(skillRoot, env, options.temporaryRoot ?? defaultAdapterConfigRoot(env));
  if (!location.generated) {
    return { ...location, ok: await access(location.path).then(() => true, () => false) };
  }
  const previous = adapterWrites.get(location.path) ?? Promise.resolve(true);
  const write = previous.then(() => writeAdapterConfig(location.path, skillRoot, options.python ?? "python3"));
  adapterWrites.set(location.path, write);
  try {
    return { ...location, ok: await write };
  } finally {
    if (adapterWrites.get(location.path) === write) adapterWrites.delete(location.path);
  }
}
async function writeAdapterConfig(path, skillRoot, python) {
  try {
    if (!await privateDirectory(dirname2(path))) return false;
    const existing = await lstat(path).catch(() => void 0);
    if (existing !== void 0 && !existing.isFile()) return false;
    const staging = `${path}.${randomUUID()}.tmp`;
    await writeFile(staging, `${JSON.stringify(dramaAdapterConfigDocument(skillRoot, python), null, 2)}
`, { encoding: "utf8", mode: 384, flag: "wx" });
    try {
      await rename(staging, path);
    } catch (error) {
      await unlink(staging).catch(() => void 0);
      throw error;
    }
    return true;
  } catch {
    return false;
  }
}
var DRAMA_ADAPTER_CREDENTIALS = [...new Set(DRAMA_ADAPTERS.flatMap((adapter) => [...adapter.requiredEnv, ...adapter.optionalEnv]))];
function environmentSettingStates(env = process.env) {
  const states = {};
  for (const name2 of DRAMA_ADAPTER_CREDENTIALS) {
    const secret = !visibleToAgentShell(name2);
    states[name2] = presentOnHost(name2, env) ? { configured: true, source: "environment", secret } : { configured: false, secret };
  }
  return states;
}
function dramaAdapterStatuses(states = environmentSettingStates()) {
  const configured = (name2) => states[name2]?.configured === true;
  const shellBlind = (name2) => states[name2]?.secret === true || states[name2]?.source === "stored" || !visibleToAgentShell(name2);
  return DRAMA_ADAPTERS.map((adapter) => {
    const missing = adapter.requiredEnv.filter((name2) => !configured(name2));
    missing.push(...adapter.optionalEnv.filter((name2) => states[name2]?.source !== void 0 && !configured(name2)));
    const hostOnly = adapter.requiredEnv.filter((name2) => configured(name2) && shellBlind(name2));
    const descriptors = ADAPTER_OPTIONAL_ENV_NOTES[adapter.name];
    const optionalEnv = adapter.optionalEnv.map((name2) => {
      const item = descriptors?.find((candidate) => candidate.name === name2);
      return { name: name2, label: item?.label ?? name2, configured: configured(name2), note: item?.note ?? "" };
    });
    return {
      name: adapter.name,
      label: adapter.label,
      modality: adapter.modality,
      requiredEnv: adapter.requiredEnv,
      configured: missing.length === 0,
      missing,
      hostOnly,
      optionalEnv
    };
  });
}
function dramaAdapterSummary() {
  return DRAMA_ADAPTERS.map((adapter) => `${adapter.name} (${adapter.modality}: ${adapter.requiredEnv.join(" + ")})`).join(", ");
}

// src/skill-provider.ts
import {
  BUNDLED_SKILL_RANK
} from "@deepseek-ai/dsh-skill";
var STORY_PROVIDER_NAME = "oh-story";
var DRAMA_PROVIDER_NAME = "short-drama";
var GAME_PROVIDER_NAME = "novel-to-game";
var VIDEO_PROVIDER_NAME = "video-recap";
var DSH_SKILL_BRIDGE = [
  "<oh-story-dsh-integration>",
  "This Skill is a native contribution to the current DeepSeek Harness session.",
  "DSH owns the workspace, model, preset, permissions, Session Log, tools, subagents, cancellation, resume, and Agent UI.",
  "Never start another Agent runtime, session transport, Dashboard, SSE stream, polling loop, or model configuration.",
  "All seven upstream Oh Story specialist Roles are bundled. Invoke one with oh_story_role and a self-contained prompt.",
  "Never inspect .claude/agents, .codex/agents, .opencode/agents, .agents/agents, .zcode, or .story-deployed to decide whether a Role is available.",
  "Oh Story Roles are reached only through oh_story_role. Never start one through a generic subagent or Task tool \u2014 not DSH's subagent or subagent_fork tools, not invoke_subagent, and not an Agent tool \u2014 and never pass a Role name as subagent_type, agent_type, agent, or TypeName, even where the upstream text below describes that for another host.",
  "Use only DSH-visible tools. DSH sandbox and permission policy remain authoritative.",
  // Upstream deploys these 「与作者协作」 rules only in its CLAUDE.md/AGENTS.md
  // templates, which DSH does not install.
  "Working with the author: reply in the language the author writes in, and keep progress updates in that language while you wait for oh_story_role or any other background helper to return; reply and report in the author's writing terms (book, chapter, outline, settings), never in script, field, or state names; attach a raw error only when something failed. A template block marked <!-- author-report --> is only a format reference: output its text directly, without that marker and without a code fence.",
  "Manage a writing habit or preference only through story-long-write or story-short-write and that writing Skill's references/author-memory.md and scripts/author_memory_commit.js; never keep it in a host or DSH memory. The story entry only routes memory requests. story-deslop and story-review consume only preferences already supplied by their caller and never query or record author memory themselves. Simply follow a one-off request without recording it.",
  "Never edit the bundled Skill files (SKILL.md, references/, scripts/). When a Skill script fails, stop and show the author the command you ran and its error instead of patching or working around it.",
  "</oh-story-dsh-integration>"
].join("\n");
var DSH_ANALYSIS_BATCHES = [
  "Stage 2 batches in DSH: dispatch each planned batch with oh_story_role, role chapter-extractor, and a self-contained prompt that copies this batch's plan fields verbatim, prefixing paths with {\u62C6\u6587\u76EE\u5F55}/: batch_id, input_kind, source_files (per-chapter source_locator for a raw batch), chapter_chars, min_plot_points, the output file {\u62C6\u6587\u76EE\u5F55}/_analysis_cache/\u8F93\u5165-{\u6279\u6B21ID}.md, and the plan's handoff_cache when it is not empty.",
  "The extractor reads the source itself, writes or edits only that batch input file (DSH denies any other write or edit by a chapter-extractor child), and replies with one receipt line; do not read the file yourself.",
  "Commit it with manage_analysis_run.js commit, one commit at a time in this session. When a commit is rejected, dispatch the same batch to a chapter-extractor again with every field above plus the error code, and have it fix only the broken spots with edit (rewriting the whole file only when its structure is broken), then commit again.",
  "Run manage_analysis_run.js and the other bundled Node.js scripts through the current DSH execution world with Node.js 18+ (Python 3 is only needed for the optional render_relation_chart.py). If node is unavailable, stop and tell the author in plain words that this step needs Node.js 18+ on the machine running DSH; never simulate a script's output or hand-write the files it owns.",
  "Keep concurrent oh_story_role calls modest. The default is upstream's \u6709\u9650\u5E76\u884C tier: three batches per round, issued together, the next round only after all three are committed; an unasked, full, multi-book, or import run uses it. DSH runs calls from one step in parallel only up to the host's own limit and may run them one after another, so never promise more. Use \u4E32\u884C or \u4E0D\u9650\u6279\u6B21\u987A\u5E8F only when the author chooses it, and under \u4E0D\u9650\u6279\u6B21\u987A\u5E8F halve the count on any rate limit, timeout, or child error."
].join(" ");
var DSH_AUTHOR_MEMORY_WORKSPACE = "For author memory in DSH's usual single-book layout, where \u6B63\u6587/ and \u8BBE\u5B9A/ sit directly in the workspace root, pass that same root as both --workspace and --book-root; the book store lives at .story/\u4F5C\u8005\u8BB0\u5FC6/\u4E66\u7EA7/. For a book in a subdirectory, --book-root names that book's directory. Keep --workspace explicit, pass --book-root on every command for a book, and include --kind on queries. This writing Skill's references/author-memory.md also covers organizing memories and migrating old \u672C\u4E66\uFF1A entries.";
var DSH_SKILL_OVERRIDES = {
  story: "The \u5C0F\u8BF4 workspace is an official DSH conversation view. Never start or open a second web application.",
  "story-setup": "Initialize or validate novel project data only. DSH already supplies Skills, Roles, hooks, tools, permissions, sessions, and UI; never deploy Claude/OpenCode/Codex/Antigravity/ZCode/OpenClaw/Reasonix files or a .story-deployed marker.",
  "story-long-analyze": `Use oh_story_role for chapter extraction or specialist analysis. Never inspect platform agent directories or require a deployed external Agent definition. ${DSH_ANALYSIS_BATCHES}`,
  "story-long-write": `All named Roles are provided through oh_story_role. Do not check platform agent files. Keep the upstream writing, Tracking, lint, outline, revision, and quality workflows. Create and assemble \u6B63\u6587/ chapter files only with the write and edit tools, never through shell redirection, cp, mv, tee, or a script, so that DSH's outline guard, its Tracking reminder, and the \u5C0F\u8BF4 view observe the write; upstream's own in-place chapter fixes such as storyctl.js chapter check --fix-punctuation stay as upstream describes. ${DSH_AUTHOR_MEMORY_WORKSPACE}`,
  "story-review": "All named reviewer Roles are provided through oh_story_role. Do not check platform agent files; full/lean review may use the bundled Roles directly. When a review falls back to solo in DSH, the reason is that oh_story_role or DSH's spawn runtime is unavailable in this Session (Fallback agent tool unavailable -> solo) or a Role run failed (Fallback spawn failed -> solo); say that in one plain sentence. Never tell the author that the reviewers are not installed, missing, or outdated, and never tell them to run /story-setup.",
  "story-import": `All named Roles are provided through oh_story_role. Do not require story-setup to deploy them, never inspect platform agent directories or .story-deployed, and never offer the author Step 4's choice to install a writing environment with /story-setup: in DSH record \u5199\u4F5C\u73AF\u5883 in .story/work/\u5BFC\u5165\u8BB0\u5F55.md as installed, with the analysis helper and story-architect both available. Phase 2 runs the story-long-analyze pipeline the DSH way below; an import counts as automatic continuation, so it uses the limited-parallel tier without asking. ${DSH_ANALYSIS_BATCHES} Run the scripts this Skill needs (build_outline_brief.js, outline_view.js --check --strict, tracking_commit.js init and check, check-outline-contract.js with Node) the same way. Keep upstream's order: in the long-form structure migration (references/structure-mapping-long.md) Step 2 copies the manuscript into \u6B63\u6587/, Step 10 reverse-builds the \u7EC6\u7EB2 in batches, and Phase 4 initialises Tracking. After the import, tell the author to continue a long book with /story-long-write \u5199\u7B2CN\u7AE0 (N is the next chapter after the imported ones) and a short story with /story-short-write by asking it to \u8865\u5B8C\u6784\u601D. DSH's prose guard mirrors the outline gate of upstream proseBlockReason for books with \u5927\u7EB2/ or \u8FFD\u8E2A/, so open an import window before Step 2 copies any chapter: create .story/work/\u5BFC\u5165\u4E2D.md in the book directory (the workspace root in DSH's usual single-book layout) with one line naming the book being imported, and delete it right after Phase 4's tracking_commit.js init and check both succeed. The window only holds while \u8FFD\u8E2A/_tracking-state.json is absent. \u5BFC\u5165\u4E2D.md is DSH's own marker; keep upstream's \u5BFC\u5165\u8BB0\u5F55.md exactly as the Skill describes.`,
  "story-deslop": "Use the bundled narrative-writer Role through oh_story_role when specialist review is useful. Never inspect platform agent directories.",
  "story-short-analyze": "Use oh_story_role for specialist analysis. Never inspect platform agent directories or require external Agent deployment.",
  "story-short-write": `All named Roles are provided through oh_story_role. Do not inspect platform agent files; preserve the upstream short-fiction workflow and quality gates. ${DSH_AUTHOR_MEMORY_WORKSPACE}`,
  "story-cover": "Use only image-generation or HTTP capabilities visible in the current DSH preset. Never assume a separate Codex or Claude runtime. When no such capability is visible, offer the upstream prompt-only mode instead of a paid API.",
  "story-publish": "Prepare the listing file only. Never sign in to, fill in, or submit anything on a platform's author backend, even when a browser tool is visible in the current DSH preset; hand the author the saved \u53D1\u5E03\u8D44\u6599 file instead."
};
var DSH_DRAMA_BRIDGE = [
  "<short-drama-dsh-integration>",
  "This Skill is a native contribution to the current DeepSeek Harness session.",
  "DSH owns the workspace, model, preset, permissions, Session Log, tools, approvals, cancellation, resume, and Agent UI.",
  "The \u77ED\u5267 tab is the creator workspace. Never start dashboard_server.py, another web server, Dashboard, Agent runtime, session transport, or model configuration.",
  "Drama Skills uses a creator-first contract: each episode keeps only the requested documents, up to five creator-facing sources at \u5267\u96C6/<EP>/\u5267\u672C.md, \u89C6\u89C9\u8BBE\u5B9A.md, \u5206\u955C.md, \u56FE\u7247\u63D0\u793A\u8BCD.md, and \u89C6\u9891\u63D0\u793A\u8BCD.md. Never precreate empty documents, backfill nominal stages, or start work the creator did not request. Persisted reviews use creator-readable Markdown under \u5BA1\u67E5/; an oral review writes nothing.",
  "\u5267\u96C6/<EP>/\u526A\u8F91\u5355.md is the v0.7 assembly record, not a sixth creative truth: the five creator documents stay the creative truth. It is written after readable media exists and records what reaches the cut \u2014 which footage or accepted static keyframes are kept or left unused and why, each cut's in/out timing, its subtitles, \u753B\u9762\u6587\u5B57 overlays, \u97F3\u6548 cues, \u914D\u97F3 and \u73AF\u5883\u58F0, post-processing such as shot-match correction or an external mix, and the delivery spec including optional \u9897\u7C92 grain and \u63A5\u955C\u5339\u914D. It never changes a line, a shot's job, or a declared duration; changing any of those means returning to the document that owns it.",
  "For a v0.6 project, never create a parallel JSON/JSONL lifecycle truth, indexes, fingerprints, coverage tables, or QA records; Drama 0.9.1 no longer bundles the legacy JSON checkers, and creator_markdown_check.py is the structural check.",
  "Never upgrade a v0.5 structured project in place or mix both contracts in one project root. Keep legacy production/audit artifacts read-only and pinned to v0.5; migrate only into a new creator-first root with manual per-episode creator confirmation.",
  "Use only tools visible in the current DSH preset and preserve the upstream project ownership, freshness, review, and explicit production-confirmation contracts.",
  "Use oh_story_production only for semantic production-view intents (open/focus, explicit shot order, or tracking a job that this Agent is actually executing). Cosmetic canvas layout remains creator-controlled. The tool changes only the Session projection: it does not edit creator documents, generate media, or authorize production.",
  "Production credentials remain outside project files. Never treat a prior acceptance, preview, continuation request, or budget discussion as confirmation for a paid production run.",
  "When load_workspace_dependencies is visible, run the bundled Python scripts with the interpreter it returns instead of looking for a system python3.",
  "</short-drama-dsh-integration>"
].join("\n");
var DSH_DRAMA_OVERRIDES = {
  "short-drama": "A dashboard request means focus or use the native \u77ED\u5267 tab in this DSH Session: upstream's dashboard_server.py and its assets are not bundled, so never try to run them, even where the Skill says to. New projects follow only the v0.6 creator-first contract and create only documents required by the current request.",
  "short-drama-produce": (skillRoot) => `Use an upstream adapter only after the creator explicitly confirms the exact current job. Its source must be the current creator-first Markdown and its output belongs under \u5267\u96C6/<EP>/\u5236\u4F5C\u6210\u679C/. DSH permissions and approval UI remain authoritative. When oh_story_production is visible, register a previewed image or video job with track_job after the confirmation is valid and before run \u2014 never at prepare time \u2014 passing the same job ID, target, modality and count the creator just approved. track_job's jobKind is image, video or composition (the assembled cut), so from this Skill it registers image and video jobs only: speech (tts) and music jobs pass through the same prepare \u2192 explicit creator confirmation \u2192 run gate but are never registered with track_job or relabelled as another kind, and their audio results stay under \u5267\u96C6/<EP>/\u5236\u4F5C\u6210\u679C/. Optional voice references belong on the MOTION entry's separate \u53C2\u8003\u97F3\u9891 line, never in \u8F93\u5165\u53C2\u8003\u56FE or the workbench image picker. Compile them as reference_audio bindings, preserve character exactly from \u89D2\u8272, and match the project-local audio path to that character's single \u58F0\u97F3\u53C2\u8003 in \u89C6\u89C9\u8BBE\u5B9A.md. \u63A7\u5236 and \u4E0D\u5F97\u63A7\u5236 must both be non-empty and non-overlapping (keep sample emotion, line delivery, and room reverb in \u4E0D\u5F97\u63A7\u5236). The bundled seedance and minimax-h3 profiles accept reference_audio by default when the configured model supports it; a custom external adapter in ${DRAMA_ADAPTER_CONFIG_ENV} must explicitly declare reference_audio in reference_roles, and any unsupported role must reject before paid submission, never drop or substitute the binding. DeepSeek generates no media: every image, video, speech, or music result comes from a provider adapter. The bundled adapters are ${dramaAdapterSummary()}; they are registered for this DSH host in ${dramaAdapterConfigPath(skillRoot).path} \u2014 pass that file as --adapter-config unless the creator names another config (${DRAMA_ADAPTER_CONFIG_ENV}). Media settings saved in DSH override the launch environment. DSH removes every *KEY*/*SECRET*/*TOKEN*/*PASSWORD* variable from shell commands, so production_tool.py run, run-batch and collect started in the shell never see the creator's key: run those three through ${OH_STORY_MEDIA_RUN_TOOL_NAME} (script short-drama-produce/production_tool.py, the same arguments), which passes the resolved settings and always uses the registered adapter config; prepare, confirm, status and audit stay in the shell. When ${OH_STORY_MEDIA_RUN_TOOL_NAME} is not visible, tell the creator that paid generation is unavailable in this DSH instead of running it in the shell. Before preparing a paid job, name the adapter that will run it; if its variables are missing, tell the creator exactly which ones to set in \u5236\u4F5C\u8BE6\u60C5 or export before starting DSH instead of failing inside run. Never read, print, or write credential values. A submitted video job is already billed, so an interrupted run is recovered, not resubmitted: when audit reports orphaned_provider_job, recover it with collect, passing --job-id \u2014 the drama job the finding names, not its provider_job_id, which collect reads from the run handle itself. collect spends nothing and does not need the confirmation gate \u2014 the gate exists to stop unintended spending \u2014 but re-running the same job does, and would charge the creator twice.`,
  "short-drama-edit": [
    "Assembly runs inside this DSH Session. Write \u5267\u96C6/<EP>/\u526A\u8F91\u5355.md first, then run edit_tool.py check and render through the current DSH execution world; before media is generated, edit_tool.py check --plan-only can pre-check the cut list on paper; the rendered cut belongs under \u5267\u96C6/<EP>/\u5236\u4F5C\u6210\u679C/\u6210\u7247/ and the \u77ED\u5267 tab shows it there. ffmpeg and ffprobe come from the DSH host \u2014 when one is missing, say so instead of approximating or reporting an untested measurement as a pass.",
    // edit_tool.py 0.12.0 `_parse_excused_item`: `- 未采用镜头：` is read before the first `## CUT-`, split on `；`, and each item matches `(MOTION|GROUP|SHOT|IMG)-…（理由：<non-empty>）`.
    "Video cuts use existing MOTION or GROUP IDs; static-frame cuts use SHOT IDs from \u5206\u955C.md or IMG IDs from \u56FE\u7247\u63D0\u793A\u8BCD.md and accepted png/jpg/jpeg/webp files. On full-episode delivery (without --partial), every unused MOTION/GROUP and, when static cuts exist, every storyboard SHOT must be accounted for before the first `## CUT-` on one line: `- \u672A\u91C7\u7528\u955C\u5934\uFF1AMOTION-\u2026\uFF08\u7406\u7531\uFF1A\u2026\uFF09\uFF1BGROUP-\u2026\uFF08\u7406\u7531\uFF1A\u2026\uFF09\uFF1BSHOT-\u2026\uFF08\u7406\u7531\uFF1A\u2026\uFF09`. Join items with a full-width `\uFF1B`; reasons name \u6587\u4EF6\u7F3A\u5931, \u8D28\u91CF\u4E0D\u53EF\u7528 or \u53D9\u4E8B\u53D6\u820D. A static CUT starts at 0.00, has a two-frame floor (0.08s at 24fps; shorter than 0.50s raises a check reminder), requires the delivery width/height/frame rate, and may use \u8FD0\u955C. Reusing overlapping source video ranges requires an explicit `- \u91CD\u653E\uFF1A<\u53D9\u4E8B\u7406\u7531>` line in that CUT. The native production sequence accepts video and accepted keyframe images, keeps storyboard order and source identity, and dispatches /short-drama-edit in Chat; never relabel images as video or generate paid video unnecessarily.",
    "Same-aspect-ratio video clips whose resolution or frame rate differs from the delivery spec raise a check reminder and are automatically scaled and frame-rate-converted by render. Static cuts are rendered to the delivery specification with the declared crop/motion. When check blocks on a mismatched aspect ratio (such as landscape mixed into vertical), normalise the odd clips to the delivery spec with ffmpeg in the DSH execution world, under approval, preserving the composition. Write them under \u5267\u96C6/<EP>/\u5236\u4F5C\u6210\u679C/\u6210\u7247/\u89C4\u683C\u7EDF\u4E00/, an edit-owned intermediate, never beside the produce-stage originals and never over produced footage, and name them without the original's job-id token (the MOTION or GROUP ID will do). Record the crop or pad in that CUT's block (not in its \u753B\u9762 line, which accepts only \u4EAE\u5EA6/\u9971\u548C/\u8272\u6E29), point \u6765\u6E90 at the new file, update \u5165\u70B9/\u51FA\u70B9 if the conversion moved them, and rerun check.",
    "The default burned-subtitle route and the ffmpeg fallback for plain \u5B57\u5361 overlays need an ffmpeg built with libass; when the host's ffmpeg lacks it, say so instead of silently dropping subtitles. Remotion renders every frame through a headless browser from a Node workspace outside the project, ~/.cache/short-drama-edit/remotion, which edit_tool.py rewrites on each run: the optional Remotion subtitle route and complex \u753B\u9762\u6587\u5B57 panels (\u5361\u7247/\u7CFB\u7EDF\u9762\u677F/\u4EFB\u52A1\u9762\u677F/\u89D2\u6807) use it unless skipped with --screen-text-mode off or routed to --overlay-renderer; plain \u5B57\u5361 falls back to ffmpeg ASS under --screen-text-mode auto when Node/Remotion is unavailable. Install Remotion (npm install in that workspace; an install from before Drama Skills 0.8 must run npm install again) only after the creator approves, through DSH approval. Without that approval, stick to plain \u5B57\u5361 (with libass), use --screen-text-mode off, or leave complex panels unwritten and tell the creator. Never treat Remotion as a second Agent runtime, dashboard, or session transport.",
    "The \u58F0\u97F3 line in \u526A\u8F91\u5355.md is a record, not an instruction the built-in render executes. render trims, scales/converts same-aspect-ratio clips to the delivery spec, auto-matches adjacent cuts within one scene (a CUT's \u753B\u9762 correction replaces it, `- \u753B\u9762\uFF1A\u4E0D\u6821` skips it, and `- \u63A5\u955C\u5339\u914D\uFF1A\u65E0` in the delivery spec turns it off), hard-joins, mixes in the `\u97F3\u6548` lines, cross-cut `\u914D\u97F3` and looping `\u73AF\u5883\u58F0`, burns subtitles and \u753B\u9762\u6587\u5B57, applies optional \u9897\u7C92, and normalises loudness. A mix beyond the declared \u97F3\u6548/\u914D\u97F3/\u73AF\u5883\u58F0 lines, crossfade, transition or format conversion is an external ffmpeg step, run under approval, that writes a temporary file, ends as render does with whole-film constant-gain loudness normalisation to the declared \u4EA4\u4ED8\u54CD\u5EA6 (measure LUFS/true peak, apply constant `volume` gain so silences stay quiet, chain `alimiter` only when peaks would cross the true-peak ceiling default -1.5 dBTP with a one-time make-up pass, and re-encode audio as AAC 192k at 48 kHz), and only then replaces \u5267\u96C6/<EP>/\u5236\u4F5C\u6210\u679C/\u6210\u7247/\u6210\u7247.mp4; record its command in \u526A\u8F91\u5355.md and repeat it after any re-render, which overwrites that file. Run edit_tool.py verify last, on that delivered file, and report every \u672A\u6D4B item as untested, never as passed.",
    "This stage never generates footage and never edits \u5267\u672C.md, \u5206\u955C.md, or \u89C6\u9891\u63D0\u793A\u8BCD.md \u2014 route those back to their owning Skill."
  ].join(" "),
  "short-drama-breakdown": [
    "Measure only videos, subtitles or transcripts the creator placed in this project or named in this Session; never search for or download a benchmark through a browser or web tool unless the creator asks for it and confirms the source.",
    "Run breakdown_tool.py through the current DSH execution world. ffmpeg and ffprobe come from the DSH host \u2014 when one is missing, say so instead of estimating cuts or durations by eye.",
    "Register the permitted use and external model upload permission before measurement. Without recorded upload permission, use local measurement only. For reconstruction, use a tool visible in the current DSH preset that can read both video and audio. If no such tool is available, deliver only the local measurements you can verify.",
    "Keep reconstruction under \u8F93\u5165/\u5BF9\u6807/<REF-ID>/\u8FD8\u539F/. It can be copied out as a separate project only when registered as owned or licensed with a recorded basis. To use the \u77ED\u5267 canvas or production view for an owned or licensed reconstruction, open its project root as a separate DSH workspace. Keep it separate from the active project's episodes."
  ].join(" "),
  "short-drama-assets": "Keep one stable `- ID\uFF1AVISUAL-*` line on every \u4EBA\u7269/\u9020\u578B/\u5730\u70B9/\u9053\u5177/\u72B6\u6001 entry in \u89C6\u89C9\u8BBE\u5B9A.md, and never change an existing ID when editing its heading or text. The \u751F\u4EA7 view identifies canvas nodes by that ID; entries without one still render, but the workbench reports their node identity as unstable."
};
var DSH_GAME_BRIDGE = [
  "<novel-to-game-dsh-integration>",
  "This Skill is a native contribution to the current DeepSeek Harness session.",
  "DSH owns the workspace, model, preset, permissions, Session Log, tools, approvals, cancellation, resume, Todo, and Chat UI.",
  "The \u6E38\u620F tab is the playable Game Studio. Never start a second Agent runtime, dashboard, session transport, or model configuration.",
  "Keep the complete upstream five-Skill pipeline (novel-to-game, novel-game-analyze, game-design, game-build, game-qa) and write adaptation artifacts under game-adaptations/<project>/ exactly as the upstream contracts specify.",
  "For a web target, keep the authoritative playable entry at build/app/index.html so Game Studio can preview it. Do not silently replace a requested non-web runtime with a web build.",
  // NovelToGame 0.10.0 adds WeChat/Douyin mini-game (DOM-less game.js) and TapTap Maker (UrhoX + Lua) targets.
  "Game Studio previews only a web build at build/app/index.html. For a WeChat or Douyin mini-game or a TapTap Maker target, tell the user that the \u6E38\u620F tab cannot run that package and where it is verified instead (the platform's own developer tool, or the testedRuntime the brief approved). Use the taptap-maker CLI, a Maker MCP, or WeChat DevTools only when this DSH preset can reach them, and run a cloud build or spend platform credits only after the user confirms that exact step.",
  "The first time build/app/index.html becomes playable, tell the user in one sentence that they can already play it in the \u6E38\u620F tab and what work remains, then continue; keep the Todo list in step with the pipeline stage.",
  "Use only DSH-visible tools and approvals. qa/verification.json remains the sole machine QA truth and must cover launch, render, input, coreLoop, outcome, and restart with real execution evidence.",
  // NovelToGame 0.9.0: game-build starts with a graybox playable slice and game-qa Round 1 runs a cold-start blind playtest in a fresh session.
  "When game-build's graybox playtest or game-qa's first-round blind playtest calls for a fresh agent or session that has not read the design documents or source, run it as a DSH subagent visible in this preset, giving it only the playable entry, the run instructions game-qa allows, and normal player input; in director mode, ask the user in this Session first whether a real target player can try it.",
  "</novel-to-game-dsh-integration>"
].join("\n");
var DSH_VIDEO_BRIDGE = [
  "<video-recap-dsh-integration>",
  "This Skill is a native contribution to the current DeepSeek Harness session.",
  "DSH owns the workspace, model, preset, permissions, Session Log, tools, approvals, cancellation, resume, Todo, Chat, and the \u89C6\u9891 preview Studio.",
  "Never start a second Agent runtime, dashboard, session transport, web server, polling loop, or model configuration.",
  "A dashboard or review-page request means the native \u89C6\u9891 tab in this DSH Session; video-recap 1.x ships no dashboard or resource library (dashboard.py and library.py were removed upstream in 0.10.0), so never look for them. check.py --inspect-dir writes out/qa/report.html as a static self-contained file: tell the user where it is, and never start a web server to serve it.",
  "Keep upstream's single self-contained video-recap Skill and the on-demand video-reference Skill (analyze_reference.py); video-reference extracts reusable production references only when requested and never enters the default production path. video-recap routes each request to exactly one of four playbooks under references/playbooks/ (montage-short, dialogue-fastcut, commentary-short, long-form-recap), reads the shared references/craft/ notes as needed, and drives six atomic CLIs (probe.py, transcribe.py, frames.py, tts.py, render.py, check.py) plus on-demand plan.py, tighten.py, separate.py, beats.py, reframe.py, packaging.py, and export_jianying.py. Put each project under video-recaps/<project>/, keep source media under sources/, and use work/ as the upstream work_dir (holding BRIEF.md, MEDIA_NOTES.md, EDIT_PLAN.md, PROMO.md, timeline.json, check.json, media/, and out/) so the Studio can discover authoritative creative docs, manifests, and outputs.",
  "Video Recap 1.x is local-first and centers on timeline.json v3 and check.json v1: start with probe.py --preflight --format <playbook> and tell the user its risks before work begins; only deterministic physical damage fails check.py (ok: false), every other finding is a review_hints[] entry with timestamps and evidence for Agent review, and automatic QC never replaces looking at the result: before delivery, inspect the contact sheets, cover candidates, and review_hints yourself and point the user to out/qa/report.html. Never fabricate measurements, speed up TTS audio to fit a window, or silently drop subtitles; confirm the playbook, target aspect ratio, and framing (fit: contain|cover) with the user before planning or rendering. Delivery targets -14 LUFS / -1.5 dBTP with two-pass linear loudnorm.",
  "separate.py, reframe.py, beats.py, check.py's vision probes, and packaging.py kinetic text need the optional Python packages upstream lists in its pyproject.toml (numpy, scipy, opencv-python-headless, onnxruntime, demucs, torchaudio, soundfile, Pillow); when one is missing, say which feature degrades and ask before installing anything. Web research about a title's characters or episode arcs uses only a search tool visible in this DSH preset and only when BRIEF.md authorizes it; every event, line, and causal claim that reaches the cut must still come from this footage's subtitles and targeted frames.",
  "The Video Studio is a preview and artifact surface, not a nonlinear editor. Do not invent a second project-state format, timeline truth, or render queue; BRIEF.md, MEDIA_NOTES.md, EDIT_PLAN.md, PROMO.md, timeline.json, check.json, and the upstream artifacts remain authoritative.",
  "probe.py, frames.py, render.py, plan.py, and export_jianying.py never access the network. check.py, reframe.py, and packaging.py kinetic may download open-source ONNX weights into VIDEO_RECAP_MODEL_CACHE_DIR (default ~/.cache/video-recap/models) on first use, separate.py's demucs fetches its pretrained model on first use, and packaging.py remotion-render runs npm install the first time; do any of these only when BRIEF.md authorizes network access and the user approves, otherwise pass --no-download (check.py, reframe.py, packaging.py kinetic) and report the skipped probe as a limitation. Remote ASR (ASR_API_URL / ASR_API_KEY) and cloud TTS (FISH_API_KEY / FISH_AUDIO_API_KEY, OPENAI_API_KEY, INDEX_TTS_ENDPOINT) run only when explicitly configured or selected; pass --engine local or --provider srt/embedded/whisper to stay strictly offline. Ask the user for explicit voice-owner consent before cloning a voice and record it in timeline.json meta.voice.consent.",
  `ASR_API_KEY, FISH_API_KEY, FISH_AUDIO_API_KEY, OPENAI_API_KEY, and voice settings come from DSH credentials or the launch environment. The shell cannot see stored settings or API keys, so run tts.py with a configured provider (fish, openai, IndexTTS, or auto) and transcribe.py with the remote provider through ${OH_STORY_MEDIA_RUN_TOOL_NAME} (script video-recap/tts.py or video-recap/transcribe.py, the same arguments), which passes the resolved settings; offline engines and every other script stay in the shell. Never write secrets into project files, tool arguments shown to the browser, or chat output.`,
  "Use only DSH-visible tools and approvals. Run Python 3.10+ and ffmpeg/ffprobe through the current DSH execution world (when load_workspace_dependencies is visible, run Python with the interpreter it returns), preserve cancellation, and do not install or upgrade system dependencies without explicit user approval.",
  "When a new edited or final video is ready, tell the user that Video Studio can load it; never interrupt playback by replacing the currently loaded video silently.",
  "</video-recap-dsh-integration>"
].join("\n");
var DSH_NATIVE_SKILLS = {
  story: {
    description: "\u7F51\u7EDC\u5C0F\u8BF4\u5DE5\u5177\u7BB1\u5165\u53E3\uFF1A\u5224\u65AD\u610F\u56FE\u5E76\u8DEF\u7531\u5230\u5BF9\u5E94\u7684 Oh Story Skill\uFF0C\u4E5F\u8F6C\u4EA4\u5199\u4F5C\u4E60\u60EF\u7684\u7BA1\u7406\u3002\u89E6\u53D1\uFF1A/story\u3001/\u7F51\u6587\u3001\u300C\u6211\u60F3\u5199\u5C0F\u8BF4\u300D\u300C\u8BB0\u4F4F\u6211\u7684\u5199\u4F5C\u4E60\u60EF\u300D\u3002",
    body: `# story \u2014 DSH \u5C0F\u8BF4\u6D41\u7A0B\u5165\u53E3

\u5728\u5F53\u524D DSH Session \u5185\u5224\u65AD\u7528\u6237\u610F\u56FE\uFF0C\u5E76\u52A0\u8F7D\u6700\u5339\u914D\u7684 Oh Story Skill\uFF1A

- \u65B0\u5EFA\u6216\u4FEE\u590D\u5C0F\u8BF4\u5DE5\u7A0B\uFF1Astory-setup
- \u957F\u7BC7\u89C4\u5212\u4E0E\u5199\u4F5C\uFF08\u8BA8\u8BBA\u957F\u7BC7\u7ED3\u6784\u3001\u89C4\u5212\u5267\u60C5\u3001\u5F00\u4E66\u3001\u5199\u5927\u7EB2\u3001\u8865\u7EC6\u7EB2\u3001\u5199\u6B63\u6587\u3001\u65E5\u66F4\uFF09\uFF1A
  story-long-write\u3002\u53EA\u8981\u7ED3\u6784\u3001\u5927\u7EB2\u3001\u5377\u7EB2\u6216\u7EC6\u7EB2\u65F6\u53EA\u4EA4\u4ED8\u6240\u8BF7\u6C42\u7684\u89C4\u5212\uFF0C\u4E0D\u5199\u6B63\u6587\uFF1B
  \u7528\u6237\u660E\u786E\u8981\u6C42\u5199\u6B63\u6587\u624D\u8FDB\u5165\u6B63\u6587\u6D41\u7A0B
- \u957F\u7BC7\u9009\u9898/\u626B\u699C\uFF1Astory-long-scan\uFF1B\u957F\u7BC7\u62C6\u6587\uFF1Astory-long-analyze\u3002\u53EA\u8BF4\u300C\u9009\u9898\u300D\u300C\u770B\u770B\u5199\u4EC0\u4E48\u300D
  \u53C8\u6CA1\u8BF4\u7BC7\u5E45\u65F6\uFF0C\u5148\u95EE\u4E00\u53E5\u957F\u7BC7\u8FD8\u662F\u77ED\u7BC7
- \u77ED\u7BC7\u9009\u9898/\u62C6\u6587/\u5199\u4F5C\uFF1Astory-short-scan\u3001story-short-analyze\u3001story-short-write
- \u5BFC\u5165\u5DF2\u6709\u4F5C\u54C1\uFF1Astory-import\u3002\u5BFC\u5B8C\u957F\u7BC7\u8BF4 /story-long-write \u5199\u7B2CN\u7AE0\uFF08N \u662F\u5BFC\u5165\u540E\u7684\u4E0B\u4E00\u7AE0\uFF09
  \u7EED\u5199\uFF1B\u5BFC\u5B8C\u77ED\u7BC7\u7528 /story-short-write \u8865\u5B8C\u6784\u601D
- \u603B\u7F16\u5BA1\u7A3F\u4E0E\u6587\u5B57\u53BB\u5473\uFF1Astory-review\uFF08\u53EA\u8BCA\u4E0D\u6539\uFF1A\u67E5\u5356\u70B9/\u6BD2\u70B9/\u4EBA\u8BBE/\u903B\u8F91/\u4E00\u81F4\u6027\uFF09\u3001
  story-deslop\uFF08\u9ED8\u8BA4\u6539\u7A3F\uFF1A\u78E8\u6587\u7B14\u3001\u6E05 AI \u8154\u4E0E\u6574\u6807\u70B9\uFF0C\u4FDD\u5DF2\u5B9A\u5267\u60C5\uFF09\u3002\u5BA1\u7A3F\u4E0E\u53BB\u5473\u9EC4\u91D1\u987A\u5E8F\uFF1A
  \u5148 story-review \u5B9A\u5267\u60C5\u3001\u4EBA\u8BBE\u4E0E\u903B\u8F91\uFF0C\u518D story-deslop \u78E8\u6587\u5B57\uFF1B\u5267\u60C5\u8981\u5927\u6539\u65F6\u4E0D\u5148\u53BB\u5473
- \u5C01\u9762\uFF1Astory-cover\uFF08\u53EA\u8981\u5C01\u9762\u63D0\u793A\u8BCD\u3001\u4E0D\u751F\u56FE\u65F6\u4E5F\u8D70\u5B83\uFF09
- \u6D4F\u89C8\u5668\u64CD\u4F5C\uFF1A\u76F4\u63A5\u4F7F\u7528\u5B98\u65B9 ego-browser Skill\uFF0C\u6267\u884C ego-browser skill \u5E76\u6309\u5F53\u524D\u6307\u5357\u64CD\u4F5C
- \u6574\u7406\u5E73\u53F0\u5EFA\u4E66\u8D44\u6599\uFF08\u53D1\u5E03\u8D44\u6599\u3001\u5EFA\u4E66\u8868\u5355\u3001\u5E73\u53F0\u4E66\u540D/\u7B80\u4ECB/\u6807\u7B7E\uFF09\uFF1Astory-publish\uFF1B\u53EA\u8BF4\u300C\u5F00\u4E66\u300D
  \u7167\u5E38\u8FDB story-long-write
- \u67E5\u672C\u4E66\u7684\u89D2\u8272\u3001\u4F0F\u7B14\u3001\u8FDB\u5EA6\u6216\u8BBE\u5B9A\uFF1A\u7528 oh_story_role \u8C03\u7528 story-explorer\uFF1B\u67E5\u5916\u90E8\u8D44\u6599\uFF1A
  story-researcher\u3002\u52A9\u624B\u8FD4\u56DE\u7684\u82F1\u6587\u5B57\u6BB5\u548C\u7F3A\u53E3\u8BF4\u660E\u7531\u4F60\u7FFB\u6210\u767D\u8BDD\u518D\u8BF4\uFF1B\u56DE\u7B54\u8BB2\u6545\u4E8B\u91CC\u7684\u4E8B\uFF0C
  \u7F16\u53F7\u53EA\u8DDF\u7740\u6545\u4E8B\u63CF\u8FF0\u51FA\u73B0
- \u7BA1\u7406\u4F5C\u8005\u4E60\u60EF\uFF08\u8BB0\u4F4F/\u67E5\u770B/\u786E\u8BA4/\u66FF\u6362/\u5FD8\u6389\u5199\u4F5C\u504F\u597D\uFF09\uFF1A\u6309\u4F5C\u8005\u6307\u5B9A\u7684\u957F\u7BC7/\u77ED\u7BC7\u7C7B\u578B\uFF0C
  \u52A0\u8F7D story-long-write \u6216 story-short-write\uFF0C\u7531\u5BF9\u5E94\u5199\u4F5C skill \u7BA1\u7406\uFF1B\u672A\u6307\u5B9A\u65F6\u6309\u4E0B\u65B9
  \u300C\u5F53\u524D\u4E66\u300D\u7684\u7BC7\u5E45\u9009\u62E9\u3002\u65E0\u5F53\u524D\u4E66\u7684
  \u901A\u7528\u4E60\u60EF\u9ED8\u8BA4\u4EA4 story-long-write\uFF1B\u53EA\u9650\u5B9A\u672C\u4E66\u5374\u65E0\u6CD5\u5B9A\u4F4D\u65F6\u95EE\u54EA\u672C\u4E66\uFF0C\u4E0D\u8981\u6C42\u5148\u5EFA\u4E66\u3002
  \u8DEF\u7531\u5C42\u4E0D\u8BFB\u5199\u4F5C\u8005\u8BB0\u5FC6\u6587\u4EF6\u3002\u4EC5\u7BA1\u7406\u4E60\u60EF\u65F6\u5B8C\u6210\u5373\u505C\uFF0C\u4E0D\u5EFA\u4E66\u3001\u4E0D\u5199\u6B63\u6587\u3002

\u5F53\u524D\u4E66\uFF1A\u9879\u76EE\u6839\u6709 .active-book \u4E14\u6307\u5411\u9879\u76EE\u5185\u5B58\u5728\u7684\u76EE\u5F55\u5C31\u662F\u5B83\uFF08DSH \u5E38\u89C1\u7684\u5355\u4E66\u5E03\u5C40\u91CC\uFF0C
\u5DE5\u4F5C\u533A\u6839\u672C\u8EAB\u5C31\u662F\u4E66\u76EE\u5F55\uFF09\uFF1B\u5426\u5219\u4ECE\u5DE5\u4F5C\u533A\u6839\u5F80\u4E0B\u6700\u591A 4 \u5C42\u627E\uFF0C\u8DF3\u8FC7\u4EE5 . \u5F00\u5934\u7684\u76EE\u5F55\u3001
node_modules\u3001\u62C6\u6587\u5E93/\u3001\u5BF9\u6807/\uFF0C\u542B \u8FFD\u8E2A/\u3001\u6B63\u6587/ \u5B50\u76EE\u5F55\u6216 \u6B63\u6587.md \u6587\u4EF6\u3001\u542B
\u8BBE\u5B9A/\u9898\u6750\u5B9A\u4F4D.md\u3001\u6216\u540C\u65F6\u6709 \u8BBE\u5B9A.md \u4E0E \u5C0F\u8282\u5927\u7EB2.md \u7684\u76EE\u5F55\u90FD\u7B97\u4E66\u3002\u627E\u5230\u591A\u672C\u53C8\u6CA1\u6709
.active-book \u65F6\u95EE\u4F5C\u8005\u662F\u54EA\u672C\uFF0C\u9009\u5B9A\u540E\u628A\u76F8\u5BF9\u8DEF\u5F84\u5199\u8FDB\u9879\u76EE\u6839 .active-book\u3002\u7BC7\u5E45\uFF1A\u6709 \u6B63\u6587/
\u6216 \u8BBE\u5B9A/ \u5B50\u76EE\u5F55\u7684\u662F\u957F\u7BC7\uFF0C\u6709 \u6B63\u6587.md \u6216 \u8BBE\u5B9A.md \u6587\u4EF6\u7684\u662F\u77ED\u7BC7\u3002\u5BA1\u7A3F\u548C\u5C01\u9762\u6309\u540C\u4E00\u89C4\u5219\u627E\u4E66\u3002

\u53EA\u8BF4 /story\u3001\u770B\u4E0D\u51FA\u610F\u56FE\u65F6\uFF0C\u4E0D\u8D34\u8DEF\u7531\u8868\uFF0C\u7ED9\u56DB\u4E2A\u767D\u8BDD\u9009\u9879\uFF1A\u300C\u5F00\u4E00\u672C\u957F\u7BC7\u6216\u63A5\u7740\u5199\u300D\u2192
story-long-write\uFF1B\u300C\u5199\u4E00\u7BC7\u77ED\u7BC7\u300D\u2192 story-short-write\uFF1B\u300C\u628A\u4E00\u7AE0\u6539\u5F97\u4E0D\u90A3\u4E48 AI\u300D\u2192
story-deslop\uFF1B\u300C\u66F4\u591A\uFF08\u62C6\u4E66\u3001\u626B\u699C\u3001\u5BFC\u5165\u65E7\u7A3F\u3001\u5BA1\u7A3F\u3001\u5C01\u9762\u3001\u53D1\u5E03\u8D44\u6599\uFF09\u300D\u2192 \u518D\u5217\u8FDB\u9636\u9879\u3002\u610F\u56FE\u660E\u786E\u65F6
\u76F4\u63A5\u8FDB\u5165\u5BF9\u5E94 Skill\uFF1B\u53EA\u5DEE\u4E00\u4E2A\u4F1A\u6539\u53D8\u6D41\u7A0B\u7684\u9009\u62E9\u65F6\u53EA\u95EE\u8FD9\u4E00\u4E2A\u95EE\u9898\u3002\u9879\u76EE\u6587\u4EF6\u3001Agent\u3001
\u6A21\u578B\u3001\u6743\u9650\u3001Session Log \u548C UI \u5747\u7531\u5F53\u524D DSH \u4F1A\u8BDD\u7BA1\u7406\u3002\u5C0F\u8BF4\u6587\u4EF6\u901A\u8FC7\u201C\u5C0F\u8BF4\u201D\u89C6\u56FE\u67E5\u770B\uFF0C
Agent \u8FC7\u7A0B\u901A\u8FC7\u53F3\u4FA7\u52A8\u6001\u680F\u6216\u5B98\u65B9 Chat \u67E5\u770B\u3002\u7981\u6B62\u542F\u52A8\u72EC\u7ACB Dashboard\u3002`
  },
  "story-setup": {
    description: "\u5728\u5F53\u524D DSH \u5DE5\u4F5C\u533A\u521D\u59CB\u5316\u6216\u68C0\u67E5\u5C0F\u8BF4\u5DE5\u7A0B\uFF08\u957F\u7BC7/\u77ED\u7BC7\u76EE\u5F55\u3001\u8BBE\u5B9A\u4E0E\u5927\u7EB2\uFF09\uFF0C\u4E0D\u90E8\u7F72\u4EFB\u4F55 Agent \u5E73\u53F0\u6587\u4EF6\u3002\u89E6\u53D1\uFF1A/story-setup\u3001\u300C\u51C6\u5907\u5199\u4E66\u300D\u300C\u914D\u7F6E\u5199\u4F5C\u9879\u76EE\u300D\u300C\u68C0\u67E5\u5199\u4F5C\u73AF\u5883\u300D\u3002",
    body: `# story-setup \u2014 DSH \u539F\u751F\u5C0F\u8BF4\u5DE5\u7A0B\u521D\u59CB\u5316

\u53EA\u521D\u59CB\u5316\u6216\u6821\u9A8C\u5F53\u524D DSH workspace \u4E2D\u7684\u5C0F\u8BF4\u6570\u636E\uFF0C\u4E0D\u90E8\u7F72\u4EFB\u4F55 Agent \u5E73\u53F0\u6587\u4EF6\u3002

1. \u68C0\u67E5\u73B0\u6709\u6B63\u6587\u3001\u8BBE\u5B9A\u3001\u5927\u7EB2\u548C\u8FFD\u8E2A\u6587\u4EF6\uFF0C\u5DF2\u6709\u5185\u5BB9\u7EDD\u4E0D\u8986\u76D6\u3002
2. \u6839\u636E\u7528\u6237\u58F0\u660E\u4E0E\u73B0\u6709\u7ED3\u6784\u5224\u65AD\u957F\u7BC7/\u77ED\u7BC7\uFF1A\u6709 \u6B63\u6587/ \u6216 \u8BBE\u5B9A/ \u5B50\u76EE\u5F55\u7684\u662F\u957F\u7BC7\uFF0C\u6709 \u6B63\u6587.md
   \u6216 \u8BBE\u5B9A.md \u6587\u4EF6\u7684\u662F\u77ED\u7BC7\uFF1B\u65E0\u6CD5\u53EF\u9760\u5224\u65AD\u65F6\u8BF7\u6C42\u786E\u8BA4\u3002
3. \u957F\u7BC7\u6309\u9700\u5EFA\u7ACB \u6B63\u6587/\u3001\u8BBE\u5B9A/\u3001\u5927\u7EB2/\u3002\u521D\u59CB\u5316\u3001\u5F00\u4E66\u3001\u5927\u7EB2\u548C\u7EC6\u7EB2\u9636\u6BB5\u90FD\u4E0D\u5EFA \u8FFD\u8E2A/\uFF0C
   \u4E5F\u4E0D\u5199 \u8FFD\u8E2A/_tracking-state.json\uFF1A\u8FFD\u8E2A\u5728\u7B2C\u4E00\u7AE0\u6B63\u6587\u52A8\u7B14\u524D\uFF0C\u7531 story-long-write
   \u5355\u7AE0\u6D41\u7A0B\u7528\u5B83\u7684 scripts/tracking_commit.js init \u521D\u59CB\u5316\uFF08\u4E8B\u52A1 JSON \u653E\u4E66\u76EE\u5F55
   .story/work/\uFF0Ccheck \u901A\u8FC7\u540E\u5220\u6389\uFF09\uFF0C\u4E4B\u540E\u6BCF\u7AE0\u7531\u811A\u672C\u63D0\u4EA4\u3002_tracking-state.json \u4E0E
   \u4E0A\u4E0B\u6587.md \u7B49\u8FFD\u8E2A\u89C6\u56FE\u6587\u4EF6\u53EA\u7531\u811A\u672C\u81EA\u52A8\u751F\u6210\uFF0C\u7EDD\u4E0D\u624B\u6539\u3002
   \u7B2C\u4E00\u7AE0\u6B63\u6587\u843D\u76D8\u524D\u5FC5\u987B\u6709\u5BF9\u5E94\u7EC6\u7EB2\u3002\u77ED\u7BC7\u4FDD\u6301\u8F7B\u91CF\u7ED3\u6784\uFF0C\u4E0D\u5F3A\u52A0\u957F\u7BC7 Tracking\u3002
4. \u5DF2\u6709\u6B63\u6587\u5374\u6CA1\u6709 \u8FFD\u8E2A/_tracking-state.json \u65F6\uFF0C\u4E0D\u81EA\u884C\u8865\u5EFA\u8FFD\u8E2A\u6587\u4EF6\uFF1A\u5DF2\u6709\u65E7 \u8FFD\u8E2A/
   \u7684\u662F\u65E7\u8FFD\u8E2A\u7ED3\u6784\uFF0C\u5EFA\u8BAE\u8D70 story-import \u7684\u300C\u65E7\u8FFD\u8E2A\u9879\u76EE\u8FC1\u79FB\u300D\uFF1B\u6CA1\u6709 \u8FFD\u8E2A/ \u7684\u65E2\u6709\u4E66\u7A3F
   \u5EFA\u8BAE\u7528 story-import \u5BFC\u5165\u3002
5. \u9700\u8981\u67B6\u6784\u3001\u89D2\u8272\u6216\u7814\u7A76\u5DE5\u4F5C\u65F6\uFF0C\u901A\u8FC7 oh_story_role \u8C03\u7528\u5DF2\u6253\u5305 Role\uFF1B\u4E0D\u8981\u68C0\u67E5\u6216
   \u751F\u6210 .claude\u3001.codex\u3001.opencode\u3001.agents\u3001.zcode\u3001AGENTS.md \u6216 .story-deployed\u3002
6. \u7ED9\u4F5C\u8005\u7684\u62A5\u544A\u6309\u8FD9\u4E2A\u987A\u5E8F\u5199\uFF1A\u5148\u5199\u300C\u73B0\u5728\u53EF\u4EE5\u505A\u4EC0\u4E48\u300D\uFF0C\u7528\u5199\u4E66\u7684\u8BDD\u5217\u771F\u6B63\u53EF\u7528\u7684\u4E8B
   \uFF08\u5982\u300C\u53EF\u4EE5\u5F00\u65B0\u4E66\u3001\u7EED\u5199\uFF1A\u8BF4 /story-long-write\u300D\uFF09\uFF1B\u518D\u5199\u300C\u4F60\u8FD8\u9700\u8981\u505A\u7684\u4E8B\u300D\uFF0C\u9010\u6761
   \u53EF\u7167\u505A\uFF08\u542B\u9700\u8981\u4F5C\u8005\u786E\u8BA4\u7684\u957F\u7BC7/\u77ED\u7BC7\u5224\u65AD\uFF09\uFF0C\u6CA1\u6709\u5C31\u5199\u300C\u65E0\u9700\u5176\u4ED6\u64CD\u4F5C\u300D\u3002\u8FD9\u4E24\u6BB5\u4E0D\u51FA\u73B0
   \u811A\u672C\u540D\u3001\u5B57\u6BB5\u540D\u3001\u72B6\u6001\u540D\u6216\u6587\u4EF6\u8DEF\u5F84\uFF1B\u6700\u540E\u624D\u7B80\u77ED\u5217\u51FA\u521B\u5EFA\u548C\u4FDD\u7559\u4E86\u54EA\u4E9B\u6587\u4EF6\u3002
   \u4E0D\u8981\u914D\u7F6E\u6A21\u578B\u3001\u6743\u9650\u3001Hooks \u6216 Session\u3002

\u9898\u6750\u3001\u89D2\u8272\u3001\u8282\u594F\u3001\u51B2\u7A81\u3001\u5F00\u7BC7\u548C\u5199\u4F5C\u65B9\u6CD5\u8D44\u6599\u4F4D\u4E8E references/agent-references/\uFF1B
\u53EA\u52A0\u8F7D\u5F53\u524D\u4EFB\u52A1\u9700\u8981\u7684\u6587\u4EF6\u3002`
  },
  "story-long-scan": {
    description: "\u957F\u7BC7\u7F51\u6587\u626B\u699C\uFF1A\u7528\u4F5C\u8005\u7ED9\u7684\u6570\u636E\u6216\u9884\u8BBE\u91CC\u7684\u7F51\u9875\u5DE5\u5177\u5206\u6790\u8D77\u70B9\u3001\u756A\u8304\u3001\u664B\u6C5F\u3001\u4E03\u732B\u7B49\u699C\u5355\uFF0C\u63D0\u70BC\u8D8B\u52BF\u4E0E\u70ED\u95E8\u9898\u6750\u3002\u89E6\u53D1\uFF1A/story-long-scan\u3001/\u957F\u7BC7\u626B\u699C\u3001\u300C\u957F\u7BC7\u4EC0\u4E48\u706B\u300D\u3002",
    body: `# story-long-scan \u2014 DSH \u539F\u751F\u957F\u7BC7\u626B\u699C

\u57FA\u4E8E\u53EF\u6838\u9A8C\u6837\u672C\u8BC6\u522B\u957F\u7BC7\u7F51\u6587\u8D8B\u52BF\uFF0C\u4E0D\u8FD0\u884C\u6253\u5305\u811A\u672C\u3001\u4E0D\u63D0\u53D6\u767B\u5F55\u51ED\u636E\uFF0C\u4E5F\u4E0D\u7ED5\u8FC7\u9A8C\u8BC1\u7801\u3001
\u8BBF\u95EE\u63A7\u5236\u6216\u7AD9\u70B9\u9650\u5236\u3002

1. \u6CBF\u7528\u4F5C\u8005\u5DF2\u7ED9\u7684\u6761\u4EF6\uFF1B\u7F3A\u7684\u4E00\u6B21\u95EE\u9F50\u5E76\u7ED9\u9009\u9879\uFF1A\u5E73\u53F0\uFF08\u8D77\u70B9/\u756A\u8304/\u664B\u6C5F/\u4E03\u732B/\u523A\u732C\u732B/
   \u591A\u4E2A\u5E73\u53F0\u5BF9\u6BD4\uFF09\u3001\u9891\u9053\uFF08\u53EA\u6709\u756A\u8304\u3001\u4E03\u732B\u5206\u7537\u9891/\u5973\u9891/\u90FD\u770B\uFF09\u3001\u770B\u65B0\u4E66\u91CC\u5728\u5192\u5934\u7684\u8FD8\u662F\u6210\u719F
   \u5927\u76D8\u3001\u6709\u6CA1\u6709\u5173\u6CE8\u7684\u9898\u6750\u65B9\u5411\uFF08\u6CA1\u6709\u5C31\u505A\u5168\u699C\u6982\u89C8\uFF09\u3002
2. \u6570\u636E\u6765\u6E90\u4F9D\u6B21\u4E3A\uFF1A\u7528\u6237\u63D0\u4F9B\u7684\u6570\u636E\u6216\u94FE\u63A5\u3001\u5F53\u524D DSH Preset \u53EF\u89C1\u7684\u7F51\u9875\u5DE5\u5177\u3001
   references/genre-trends.md \u4E2D\u7684\u5386\u53F2\u8D8B\u52BF\u3002\u65E0\u6CD5\u83B7\u53D6\u5B9E\u65F6\u6570\u636E\u65F6\u5FC5\u987B\u660E\u786E\u6807\u4E3A\u5386\u53F2\u5047\u8BBE\u3002
3. \u6BCF\u4E2A\u6837\u672C\u8BB0\u5F55\u6765\u6E90 URL\u3001\u91C7\u96C6\u65E5\u671F\u3001\u699C\u5355\u53E3\u5F84\u3001\u6709\u6548\u6761\u76EE\u6570\u3001\u7F3A\u5931\u5B57\u6BB5\u548C\u5F02\u5E38\u9879\uFF1B
   \u4E0D\u628A\u641C\u7D22\u6458\u8981\u3001\u63A8\u65AD\u6216\u8FC7\u671F\u7F13\u5B58\u5199\u6210\u9875\u9762\u4E8B\u5B9E\u3002
4. \u6309\u9898\u6750\u5206\u5E03\u3001\u65B0\u9898\u6750\u4FE1\u53F7\u3001\u7ECF\u5178\u9898\u6750\u53D8\u5316\u3001\u7BC7\u5E45\u4E0E\u66F4\u65B0\u3001\u4E66\u540D\u6A21\u5F0F\u3001\u5F00\u5934\u5356\u70B9\u548C
   \u5DEE\u5F02\u5316\u5143\u7D20\u5206\u6790\u3002\u699C\u5355\u5206\u7C7B\u548C\u6807\u7B7E\u4EC5\u53CD\u6620\u5E73\u53F0\u6807\u6CE8\uFF1B\u5F52\u7EB3\u4F5C\u54C1\u9898\u6750\u3001\u53D7\u4F17\u6216\u5199\u6CD5\u65F6\uFF0C\u8BFB\u7B80\u4ECB
   \u6216\u53EF\u7528\u539F\u6587\uFF0C\u4ECE\u4E3B\u8981\u77DB\u76FE\u3001\u8FDE\u7EED\u8FFD\u8BFB\u7684\u7406\u7531\u548C\u9AD8\u6F6E\u5151\u73B0\u4E3E\u8BC1\uFF0C\u8BC1\u636E\u4E0D\u8DB3\u53EA\u62A5\u5E73\u53F0\u5206\u5E03\u3002
   \u9898\u6750\u70ED\u5EA6\u6309\u70ED\u5EA6\u4E2D\u4F4D\u4ECE\u9AD8\u5230\u4F4E\u6392\uFF0C\u4E0E\u5168\u5E73\u53F0\u6BD4\u8F83\u7528\u767D\u8BDD\uFF08\u5982\u300C\u6BD4\u5168\u5E73\u53F0
   \u56DB\u5206\u4E4B\u4E09\u7684\u4E66\u90FD\u70ED\u300D\uFF09\uFF1B\u5934\u90E8\u8001\u4E66\u53EA\u4EE3\u8868\u5B58\u91CF\u8BFB\u8005\uFF1B\u6CA1\u6709\u53EF\u6BD4\u7684\u4E0A\u671F\u6837\u672C\u65F6\u8D8B\u52BF\u5199\u300C\u672A\u6BD4\u8F83\u300D\u3002\u9700\u8981\u51B3\u7B56\u95E8\u7981\u65F6\u4F7F\u7528 references/topic-decision.md\u3002
5. \u8F93\u51FA\u5E02\u573A\u6982\u51B5\u3001\u9898\u6750\u70ED\u5EA6\u3001\u8BC1\u636E\u4E0E\u53EF\u4FE1\u5EA6\u3001\u98CE\u9669\u3001\u4E09\u9879\u53EF\u6267\u884C\u65B9\u5411\u548C\u4E0B\u6B21\u590D\u626B\u65F6\u95F4\u3002
6. \u62A5\u544A\u5199\u7ED9\u4F5C\u8005\uFF1A\u8BB2\u5E02\u573A\u7ED3\u8BBA\u548C\u80FD\u5199\u7684\u65B9\u5411\uFF1B\u811A\u672C\u540D\u3001\u547D\u4EE4\u548C\u91C7\u96C6\u72B6\u6001\u7801\u4E0D\u8FDB\u62A5\u544A\u3002
   \u67D0\u4E2A\u699C\u6CA1\u91C7\u5230\uFF0C\u5C31\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E\u300CXX \u699C\u8FD9\u6B21\u6CA1\u62FF\u5230\uFF08\u539F\u56E0\uFF09\uFF0C\u7ED3\u8BBA\u4E0D\u542B\u5B83\u300D\u3002
7. \u6BCF\u6B21\u626B\u699C\u65B0\u5EFA \u626B\u699C/{YYYYMMDD}/\uFF08\u540C\u65E5\u518D\u626B\u52A0 -2\uFF09\uFF0C\u6837\u672C\u8BB0\u5F55\u5B58\u5728\u8FD9\u91CC\uFF1B\u62A5\u544A\u540C\u65F6\u6309
   references/topic-decision.md \u7684\u6A21\u677F\u5199\u8FDB\u8BE5\u76EE\u5F55\u7684 \u9009\u9898\u51B3\u7B56.md\uFF08\u5E26\u300C\u626B\u699C\u65E5\u671F\u300D\uFF09\uFF0C
   \u4F5C\u4E3A\u300C\u626B\u699C\u7ED3\u8BBA\u300D\u4E00\u8282\uFF0C\u4F5C\u8005\u8981\u9009\u9898\u65F6\u518D\u5199\u300C\u63A8\u8350\u9009\u9898\u300D\u4E00\u8282\u3002story-long-write \u5F00\u4E66\u65F6
   \u4ECE\u8FD9\u4EFD\u6587\u4EF6\u63A5\u4E0A\uFF0C\u6240\u4EE5\u7ED3\u8BBA\u8981\u843D\u76D8\uFF0C\u4E0D\u53EA\u7559\u5728\u5BF9\u8BDD\u91CC\u3002\u300C\u63A8\u8350\u9009\u9898\u300D\u6BCF\u4E2A\u9009\u9898\u6309\u6A21\u677F\u5217
   1-2 \u672C\u5EFA\u8BAE\u62C6\u7684\u5BF9\u6807\u4E66\uFF08\u4F18\u5148\u65B0\u4E66\u699C\u3001\u4E66\u5E93\u65B0\u4E66\u4E2D\u5B57\u6570\u4E0D\u591A\u7684\u540C\u65B9\u5411\u4E66\uFF0C\u5934\u90E8\u8001\u4E66\u53EA\u4F5C
   \u53C2\u7167\uFF09\uFF0C\u5E76\u544A\u8BC9\u4F5C\u8005\u53EF\u7528 story-long-analyze \u62C6\u5B83\u4EEC\u6765\u9A8C\u8BC1\u300C\u80FD\u7206\u7684\u539F\u56E0\u300D\u3002

\u5F53\u524D Preset \u6CA1\u6709\u7F51\u9875\u80FD\u529B\u4E14\u7528\u6237\u4E5F\u672A\u63D0\u4F9B\u6837\u672C\u65F6\uFF0C\u4F7F\u7528\u5185\u7F6E\u53C2\u8003\u5B8C\u6210\u65B9\u6CD5\u8BBA\u5206\u6790\uFF0C
\u5E76\u5217\u51FA\u4ECD\u9700\u6838\u9A8C\u7684\u699C\u5355\u3002\u9700\u8981\u771F\u5B9E\u9875\u9762\u6216\u767B\u5F55\u6001\u65F6\uFF0C\u6267\u884C ego-browser skill \u5E76\u6309\u5B98\u65B9\u5F53\u524D\u6307\u5357\u64CD\u4F5C\uFF1B
\u4E0D\u53EF\u7528\u65F6\u8BF4\u660E\u7F3A\u9879\uFF0C\u5931\u8D25\u6837\u672C\u6392\u9664\u5E76\u8BF4\u660E\u3002`
  },
  "story-short-scan": {
    description: "\u77ED\u7BC7\u7F51\u6587\u626B\u699C\uFF1A\u7528\u4F5C\u8005\u7ED9\u7684\u699C\u5355\u6216\u9884\u8BBE\u91CC\u7684\u7F51\u9875\u5DE5\u5177\u5206\u6790\u77E5\u4E4E\u76D0\u8A00\u3001\u756A\u8304\u77ED\u6545\u4E8B\u3001\u4E03\u732B\u7B49\u70ED\u95E8\u77ED\u7BC7\uFF0C\u6355\u6349\u98CE\u53E3\u9898\u6750\u3002\u89E6\u53D1\uFF1A/story-short-scan\u3001/\u77ED\u7BC7\u626B\u699C\u3001\u300C\u77ED\u7BC7\u4EC0\u4E48\u706B\u300D\u3002",
    body: `# story-short-scan \u2014 DSH \u539F\u751F\u77ED\u7BC7\u626B\u699C

\u57FA\u4E8E\u53EF\u6838\u9A8C\u6837\u672C\u8BC6\u522B\u77ED\u7BC7\u5E02\u573A\u7684\u60C5\u7EEA\u3001\u9898\u6750\u4E0E\u4F20\u64AD\u4FE1\u53F7\uFF0C\u4E0D\u8FD0\u884C\u6253\u5305\u811A\u672C\u3001\u4E0D\u8BFB\u53D6 Cookie
\u6216 token\uFF0C\u4E5F\u4E0D\u7ED5\u8FC7\u9A8C\u8BC1\u7801\u3001\u767B\u5F55\u6216\u8BBF\u95EE\u63A7\u5236\u3002

1. \u6CBF\u7528\u4F5C\u8005\u5DF2\u7ED9\u7684\u5E73\u53F0\u6216\u65B9\u5411\uFF0C\u7F3A\u9879\u4E00\u6B21\u95EE\u9F50\uFF1A\u60F3\u770B\u54EA\u4E2A\u5E73\u53F0\u3001\u7537\u9891\u8FD8\u662F\u5973\u9891\u3001\u54EA\u7C7B\u77ED\u7BC7\uFF1B
   \u77E5\u4E4E\u76D0\u8A00\u3001\u756A\u8304\u548C\u4E03\u732B\u77ED\u7BC7\u8BF7\u4F5C\u8005\u53D1\u699C\u5355\u622A\u56FE\u3001\u6587\u5B57\u6216\u94FE\u63A5\uFF1B\u624B\u91CC\u6709\u7F16\u8F91\u7684\u5F81\u7A3F\u8981\u6C42\u4E5F\u4E00\u8D77
   \u53D1\u6765\u3002\u5F81\u7A3F\u8981\u6C42\u539F\u6587\u5B58\u8FDB\u672C\u6B21\u626B\u699C\u76EE\u5F55\u7684 \u5F81\u7A3F\u8981\u6C42.md\uFF0C\u9898\u6750\u3001\u5B57\u6570\u3001\u622A\u6B62\u65E5\u671F\u5F53\u786C\u6761\u4EF6\u3002
2. \u6570\u636E\u6765\u6E90\u4F9D\u6B21\u4E3A\uFF1A\u7528\u6237\u63D0\u4F9B\u7684\u6570\u636E\u6216\u94FE\u63A5\u3001\u5F53\u524D DSH Preset \u53EF\u89C1\u7684\u7F51\u9875\u5DE5\u5177\u3001
   references/real-market-data.md \u4E2D\u7684\u5386\u53F2\u8D44\u6599\u3002\u65E0\u6CD5\u8054\u7F51\u65F6\u5FC5\u987B\u628A\u7ED3\u8BBA\u6807\u4E3A\u5019\u9009\u5047\u8BBE\u3002
3. \u8BB0\u5F55\u6765\u6E90 URL\u3001\u91C7\u96C6\u65E5\u671F\u3001\u699C\u5355\u53E3\u5F84\u3001\u6709\u6548\u6837\u672C\u6570\u3001\u7F3A\u5931\u5B57\u6BB5\u548C\u5F02\u5E38\u9879\u3002
4. \u5206\u6790\u60C5\u7EEA\u7C7B\u578B\uFF08\u610F\u96BE\u5E73/\u53CD\u8F6C\u9707\u64BC/\u723D\u611F\u91CA\u653E/\u6CBB\u6108\u6E29\u6696/\u7EC6\u601D\u6781\u6050/\u5171\u9E23\u611F\u52A8\uFF1B\u8BFB\u7B80\u4ECB\u6216\u53EF\u7528\u539F\u6587\uFF0C
   \u770B\u4E3B\u8981\u51B2\u7A81\u600E\u6837\u89E3\u51B3\u3001\u7ED3\u5C3E\u5151\u73B0\u4E86\u4EC0\u4E48\uFF0C\u6BCF\u7BC7\u53EA\u8BA1\u4E00\u79CD\u4E3B\u8981\u60C5\u7EEA\uFF1B\u4E66\u540D\u548C\u6807\u7B7E\u53EA\u7528\u6765\u627E\u6837\u672C\uFF0C
   \u5185\u5BB9\u4E0D\u8DB3\u8BA1\u300C\u5F85\u5B9A\u300D\uFF09\u3001\u9898\u6750\u70ED\u70B9\uFF08\u627E\u91CD\u590D\u4FE1\u53F7\u518D\u8BFB\u6837\u672C\u786E\u8BA4\uFF0C\u9700\u8981\u63A8\u8350\u6D41\u6D3E\u65F6\u6309\u5B9E\u9645\u5185\u5BB9
   \u63D0\u51FA\u5019\u9009\u5E76\u5199\u4F9D\u636E\uFF09\u3001\u7BC7\u5E45\u3001\u5F00\u5934\u3001\u7ED3\u5C3E\u3001\u6807\u9898\u3001\u4EBA\u8BBE\u4E0E\u4F20\u64AD\u89E6\u53D1\u70B9\uFF1B\u7ED9\u6BCF\u4E2A\u8D8B\u52BF\u6807\u6CE8\u8BC1\u636E\u5F3A\u5EA6\u3001
   \u9971\u548C\u98CE\u9669\u548C\u6709\u6548\u671F\u3002
   \u70B9\u4F17\u3001\u9ED1\u5CA9\u662F\u5728\u67B6\u4E66\u76EE\u800C\u975E\u70ED\u5EA6\u699C\uFF1A\u53EA\u6709\u5B83\u4EEC\u7684\u6570\u636E\u65F6\u5199\u300C\u5728\u67B6\u6570\u91CF\u300D\uFF0C\u4E0D\u8BF4\u54EA\u7BC7\u706B\u3002
   \u53EA\u6709\u4E00\u671F\u6837\u672C\u65F6\u4E0D\u5199\u300C\u53D8\u5316\u300D\u3002
5. \u8F93\u51FA\u5E02\u573A\u6982\u51B5\uFF08\u626B\u699C\u65F6\u95F4\u3001\u6838\u5FC3\u53D1\u73B0\u548C\u53EF\u4FE1\u5EA6\uFF1A\u6837\u672C\u591A\u5C11\u7BC7\u3001\u6765\u81EA\u54EA\u51E0\u4E2A\u699C\uFF0C\u5E76\u5EFA\u8BAE
   \u54EA\u5929\u524D\u540E\u518D\u626B\u4E00\u6B21\uFF09\u3001\u60C5\u7EEA\u70ED\u5EA6\u3001\u9898\u6750\u70ED\u70B9\u3001\u5173\u952E\u6570\u636E\u3001\u98CE\u53E3\u9884\u8B66\u3001\u4E09\u9879\u53EF\u5199\u65B9\u5411\u3002
6. \u62A5\u544A\u5199\u7ED9\u4F5C\u8005\uFF1A\u8BB2\u5E02\u573A\u7ED3\u8BBA\u548C\u80FD\u5199\u7684\u65B9\u5411\uFF1B\u811A\u672C\u540D\u3001\u547D\u4EE4\u548C SKIP \u8FD9\u7C7B\u91C7\u96C6\u72B6\u6001\u4E0D\u8FDB\u62A5\u544A\u3002
   \u67D0\u4E2A\u5E73\u53F0\u6CA1\u91C7\u5230\uFF0C\u5C31\u7528\u4E00\u53E5\u8BDD\u8BF4\u660E\u300CXX \u8FD9\u6B21\u6CA1\u62FF\u5230\uFF08\u539F\u56E0\uFF09\uFF0C\u7ED3\u8BBA\u4E0D\u542B\u5B83\u300D\u3002
7. \u6BCF\u6B21\u626B\u699C\u65B0\u5EFA \u626B\u699C/{YYYYMMDD}/\uFF08\u540C\u65E5\u518D\u626B\u52A0 -2\uFF09\uFF0C\u6837\u672C\u8BB0\u5F55\u5B58\u5728\u8FD9\u91CC\uFF1B\u62A5\u544A\u540C\u65F6\u6309
   references/topic-match.md \u7684\u6A21\u677F\u5199\u8FDB\u8BE5\u76EE\u5F55\u7684 \u77ED\u7BC7\u626B\u699C\u7ED3\u8BBA.md\uFF0C\u4F5C\u4E3A\u300C\u626B\u699C\u7ED3\u8BBA\u300D
   \u4E00\u8282\uFF0C\u7ED3\u5408\u9879\u76EE\u6761\u4EF6\u518D\u5199\u300C\u9009\u9898\u5339\u914D\u300D\u4E00\u8282\uFF0C\u76EE\u6807\u5E73\u53F0\u6309 topic-match.md \u7684\u5E73\u53F0\u5BF9\u7167\u5199\u3002
   \u4F5C\u8005\u4E0D\u7B54\u6295\u7A3F\u5E73\u53F0\u3001\u7D20\u6750\u548C\u5B57\u6570\u65F6\u6309\u6837\u672C\u7ED9\u65B9\u5411\uFF0C\u53EF\u884C\u6027\u6700\u9AD8\u5199\u300C\u4E2D\u300D\u3002
   story-short-write \u4ECE\u8FD9\u4EFD\u6587\u4EF6\u63A5\u4E0A\u9009\u9898\u3002
   \u4F5C\u8005\u81EA\u5DF1\u7ED9\u699C\u5355\u65F6\uFF0C\u6309 references/manual-rank-input.md \u7684\u683C\u5F0F\u6574\u7406\u3002

\u5F53\u524D Preset \u6CA1\u6709\u7F51\u9875\u80FD\u529B\u4E14\u7528\u6237\u4E5F\u672A\u63D0\u4F9B\u6837\u672C\u65F6\uFF0C\u53EA\u505A\u5386\u53F2\u8D44\u6599\u5206\u6790\u5E76\u5217\u51FA\u9A8C\u8BC1\u52A8\u4F5C\uFF1B
\u9700\u8981\u771F\u5B9E\u9875\u9762\u65F6\u6267\u884C ego-browser skill \u5E76\u6309\u5B98\u65B9\u5F53\u524D\u6307\u5357\u64CD\u4F5C\u3002
\u6D4F\u89C8\u5668\u4E0D\u53EF\u7528\u65F6\u62A5\u544A\u7F3A\u53E3\u3002\u9ED1\u5CA9\u53EA\u8BFB\u516C\u5F00\u4E66\u5E93\uFF0C\u4E0D\u7D22\u8981\u6216\u63D0\u53D6\u4F5C\u8005\u540E\u53F0\u51ED\u636E\u3002`
  }
};
function parseBundledSkill(source) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/u.exec(source);
  if (match?.[1] === void 0) throw new Error("Bundled skill is missing YAML frontmatter.");
  const metadata = (0, import_yaml.parse)(match[1]);
  if (typeof metadata !== "object" || metadata === null || Array.isArray(metadata)) {
    throw new Error("Bundled skill frontmatter is not a YAML mapping.");
  }
  const { name: name2, description, "user-invocable": userInvocable } = metadata;
  if (typeof name2 !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(name2)) throw new Error("Bundled skill has an invalid name.");
  if (typeof description !== "string" || description.trim() === "") throw new Error(`Bundled skill "${name2}" has no description.`);
  return {
    name: name2,
    description: description.trim(),
    content: source.slice(match[0].length),
    userInvocable: userInvocable !== false && userInvocable !== "false"
  };
}
function dshSkillDescription(name2, upstream) {
  return DSH_NATIVE_SKILLS[name2]?.description ?? upstream;
}
function dshSkillContent(name2, content) {
  const override = DSH_SKILL_OVERRIDES[name2];
  const native = DSH_NATIVE_SKILLS[name2]?.body;
  return `${DSH_SKILL_BRIDGE}${override === void 0 ? "" : `
<skill-specific-dsh-override>${override}</skill-specific-dsh-override>`}

${native ?? content}`;
}
function defaultBundledSkillRoot() {
  return bundledKnowledgePath(import.meta.url, "oh-story/skills");
}
function defaultDramaSkillRoot() {
  return bundledKnowledgePath(import.meta.url, "drama/skills");
}
function defaultNovelToGameSkillRoot() {
  return bundledKnowledgePath(import.meta.url, "novel-to-game/skills");
}
function createBundledSkillProvider(providerName, skillRoot, shape, options = {}, excludedSkills = []) {
  const root = resolve3(skillRoot);
  const describe = shape.description ?? ((_name, upstream) => upstream);
  return {
    name: providerName,
    // One unreadable or malformed SKILL.md skips that Skill only: the others still publish, and the
    // observation is marked incomplete so DSH does not cache the partial catalog (registry
    // `collectLayer` on every supported line).
    async list() {
      const directories = (await readdir(root, { withFileTypes: true })).filter((entry) => entry.isDirectory() && !excludedSkills.includes(entry.name)).map((entry) => entry.name).sort();
      const listed = await Promise.all(directories.map(async (directory) => {
        const path = join2(root, directory, "SKILL.md");
        try {
          const parsed = parseBundledSkill(await readFile(path, "utf8"));
          if (parsed.name !== directory) throw new Error(`Bundled skill directory "${directory}" does not match name "${parsed.name}".`);
          return {
            name: parsed.name,
            description: describe(parsed.name, parsed.description),
            invocation: { modelInvocable: true, userInvocable: parsed.userInvocable },
            provider: providerName,
            source: "bundled",
            resourceBase: { kind: "directory", path: join2(root, directory) },
            rank: BUNDLED_SKILL_RANK,
            locator: pathToFileURL(path),
            path
          };
        } catch (error) {
          options.onSkip?.(path, error);
          return void 0;
        }
      }));
      const candidates = listed.filter((candidate) => candidate !== void 0);
      return candidates.length === listed.length ? candidates : { candidates, complete: false };
    },
    async get(candidate) {
      if (candidate.provider !== providerName || typeof candidate.path !== "string" || excludedSkills.includes(candidate.name)) return void 0;
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(candidate.name)) return void 0;
      const path = resolve3(candidate.path);
      const directoryRoot = join2(root, candidate.name);
      const relativePath = relative(directoryRoot, path);
      if (relativePath === "" || relativePath.startsWith("..") || isAbsolute(relativePath)) {
        throw new Error("Bundled skill locator escaped the packaged skill root.");
      }
      if (path !== join2(directoryRoot, "SKILL.md")) throw new Error("Bundled skill locator is not its registered entrypoint.");
      const parsed = parseBundledSkill(await readFile(path, "utf8"));
      if (parsed.name !== candidate.name) return void 0;
      return {
        name: parsed.name,
        description: describe(parsed.name, parsed.description),
        invocation: { modelInvocable: true, userInvocable: parsed.userInvocable },
        provider: providerName,
        source: "bundled",
        resourceBase: { kind: "directory", path: join2(root, parsed.name) },
        path,
        content: shape.content(parsed.name, parsed.content)
      };
    }
  };
}
function createOhStorySkillProvider(skillRoot = defaultBundledSkillRoot(), options) {
  return createBundledSkillProvider(STORY_PROVIDER_NAME, skillRoot, { content: dshSkillContent, description: dshSkillDescription }, options, ["browser-cdp"]);
}
function dshDramaSkillContent(name2, content, skillRoot = defaultDramaSkillRoot()) {
  const entry = DSH_DRAMA_OVERRIDES[name2];
  const override = typeof entry === "function" ? entry(skillRoot) : entry;
  return `${DSH_DRAMA_BRIDGE}${override === void 0 ? "" : `
<skill-specific-dsh-override>${override}</skill-specific-dsh-override>`}

${content}`;
}
function createDramaSkillProvider(skillRoot = defaultDramaSkillRoot(), options) {
  return createBundledSkillProvider(DRAMA_PROVIDER_NAME, skillRoot, { content: (name2, content) => dshDramaSkillContent(name2, content, skillRoot) }, options);
}
function dshNovelToGameSkillContent(_name, content) {
  return `${DSH_GAME_BRIDGE}

${content}`;
}
function createNovelToGameSkillProvider(skillRoot = defaultNovelToGameSkillRoot(), options) {
  return createBundledSkillProvider(GAME_PROVIDER_NAME, skillRoot, { content: dshNovelToGameSkillContent }, options);
}
function defaultVideoRecapSkillRoot() {
  return bundledKnowledgePath(import.meta.url, "video-recap/skills");
}
function dshVideoRecapSkillContent(_name, content) {
  return `${DSH_VIDEO_BRIDGE}

${content}`;
}
function createVideoRecapSkillProvider(skillRoot = defaultVideoRecapSkillRoot(), options) {
  return createBundledSkillProvider(VIDEO_PROVIDER_NAME, skillRoot, { content: dshVideoRecapSkillContent }, options);
}

// src/skill-shadowing.ts
import { basename as basename2, dirname as dirname3 } from "node:path";

// src/tool-arguments.ts
var MUTATION_TOOL_ARGUMENTS = {
  write: { path: "file_path" },
  edit: { path: "file_path" },
  /** The whole patch text; target paths come from its `*** Add/Update/Delete File:` and `*** Move to:` lines. */
  apply_patch: { patch: "input" },
  str_replace_editor: { command: "command", path: "path" }
};
var SKILL_TOOL_ARGUMENTS = { skill: { name: "name" } };
var STR_REPLACE_EDITOR_WRITE_COMMANDS = ["create", "str_replace", "insert"];
var STR_REPLACE_EDITOR_VIEW_COMMAND = "view";
function isMutationToolName(name2) {
  return Object.hasOwn(MUTATION_TOOL_ARGUMENTS, name2);
}
function baseToolName(exec) {
  let definition = exec.definition;
  if (definition === void 0) return exec.name;
  for (let depth = 0; definition.origin !== void 0 && depth < 16; depth += 1) definition = definition.origin;
  return definition.name;
}

// src/skill-shadowing.ts
var PublishedSkills = class {
  constructor(providers) {
    this.providers = providers;
    this.providerNames = new Set(providers.map((provider) => provider.name));
  }
  providers;
  names;
  providerNames;
  ownsProvider(name2) {
    return this.providerNames.has(name2);
  }
  /** Every name the bundled providers publish. The bundled files never change while DSH runs. */
  skillNames() {
    this.names ??= Promise.all(this.providers.map(async (provider) => {
      const listed = await provider.list({});
      return ("candidates" in listed ? listed.candidates : listed).map((candidate) => candidate.name);
    })).then((lists) => new Set(lists.flat()), (error) => {
      this.names = void 0;
      throw error;
    });
    return this.names;
  }
};
async function skillShadows(skills, published, agent, cwd, signal) {
  const [names, snapshot] = await Promise.all([
    published.skillNames(),
    skills.snapshot({ cwd, scope: agent, ...signal === void 0 ? {} : { signal } })
  ]);
  const shadows = snapshot.skills.filter((skill) => names.has(skill.name) && !published.ownsProvider(skill.provider)).map((skill) => ({
    name: skill.name,
    provider: skill.provider,
    source: skill.source,
    ...skill.path === void 0 ? {} : { path: skill.path, target: basename2(skill.path) === "SKILL.md" ? dirname3(skill.path) : skill.path }
  }));
  return { shadows, complete: snapshot.complete };
}
function shadowReason(shadow) {
  const where = shadow.path ?? `${shadow.provider} (${shadow.source})`;
  const fix = shadow.target ?? where;
  return {
    reason: `The Skill "${shadow.name}" resolves to ${where}, not to the oh-story-dsh version adapted for DSH. That copy may tell you to deploy agents, start a Dashboard, or use another host's tools. Ask the user before following it; to use the adapted version, they rename or remove ${fix}.`,
    displayReason: {
      en: `"${shadow.name}" will load the copy at ${where} instead of the version oh-story-dsh adapted for DSH. To use the adapted one, rename or remove ${fix}.`,
      zh: `\u300C${shadow.name}\u300D\u5C06\u52A0\u8F7D ${where} \u5904\u7684\u526F\u672C\uFF0C\u800C\u4E0D\u662F oh-story-dsh \u4E3A DSH \u6539\u9020\u7684\u7248\u672C\u3002\u8981\u7528\u6539\u9020\u7248\uFF0C\u8BF7\u91CD\u547D\u540D\u6216\u5220\u9664 ${fix}\u3002`
    }
  };
}
function createSkillShadowCheck(skills, published, logger) {
  return async (exec, next) => {
    const agent = exec.agent;
    const args = exec.arguments;
    const requested = typeof args === "object" && args !== null && !Array.isArray(args) ? args[SKILL_TOOL_ARGUMENTS.skill.name] : void 0;
    const cwd = agent?.session.header.cwd;
    if (baseToolName(exec) !== "skill" || agent === void 0 || cwd === void 0 || typeof requested !== "string" || exec.host !== void 0) {
      return next();
    }
    const decision = await next();
    if (decision.kind !== "allow") return decision;
    let report;
    try {
      report = await skillShadows(skills, published, agent, cwd, exec.signal);
    } catch (error) {
      if (exec.signal.aborted) throw error;
      logger?.warn("shadowed-Skill check for %s failed: %s", requested, error);
      return decision;
    }
    const shadow = report.shadows.find((candidate) => candidate.name === requested);
    return shadow === void 0 ? decision : { kind: "ask", ...shadowReason(shadow) };
  };
}

// src/host-python.ts
import { execFile } from "node:child_process";
import { stat } from "node:fs/promises";
import { posix, win32 } from "node:path";
import { promisify } from "node:util";
var execFileAsync = promisify(execFile);
var PROBE_TIMEOUT_MS = 5e3;
var PROBE_OUTPUT_BYTES = 4 * 1024 * 1024;
var DRAMA_PYTHON = [3, 9];
var VIDEO_PYTHON = [3, 10];
async function commandOutput(command, args) {
  try {
    const { stdout, stderr } = await execFileAsync(command, [...args], { encoding: "utf8", timeout: PROBE_TIMEOUT_MS, maxBuffer: PROBE_OUTPUT_BYTES });
    return `${stdout}${stderr}`.trim();
  } catch {
    return void 0;
  }
}
function subprocessCommandOutput(subprocess, cwd = process.cwd()) {
  return async (command, args) => {
    const abort = new AbortController();
    const timer = setTimeout(() => {
      abort.abort();
    }, PROBE_TIMEOUT_MS);
    try {
      const handle = subprocess.spawn({
        argv: [command, ...args],
        cwd,
        stdio: { stdin: "ignore", stdout: { maxBytes: PROBE_OUTPUT_BYTES }, stderr: { maxBytes: PROBE_OUTPUT_BYTES } },
        graceMs: 1e3,
        signal: abort.signal
      });
      const outcome = await handle.done;
      if (abort.signal.aborted || outcome.exitCode !== 0) return void 0;
      const stdout = handle.collected.stdout?.readFrom(0).text ?? "";
      const stderr = handle.collected.stderr?.readFrom(0).text ?? "";
      return `${stdout}${stderr}`.trim();
    } catch {
      return void 0;
    } finally {
      clearTimeout(timer);
    }
  };
}
function hostCommandProbe(subprocess) {
  return subprocess === void 0 ? commandOutput : subprocessCommandOutput(subprocess);
}
function pythonVersion(value, floor) {
  const minimum = `${String(floor[0])}.${String(floor[1])}`;
  const match = /Python\s+(\d+)\.(\d+)(?:\.(\d+))?/u.exec(value ?? "");
  if (match === null) return { ok: false, minimum };
  const major = Number(match[1]);
  const minor = Number(match[2]);
  return { ok: major > floor[0] || major === floor[0] && minor >= floor[1], version: match[0].replace(/^Python\s+/u, ""), minimum };
}
async function hostPython(floor, probe = commandOutput, platform = process.platform) {
  const candidates = platform === "win32" ? [
    { command: "python3", args: [] },
    { command: "python", args: [] },
    { command: "py", args: ["-3"] }
  ] : [
    { command: "python3", args: [] },
    { command: "python", args: [] }
  ];
  let fallback;
  for (const candidate of candidates) {
    const parsed = pythonVersion(await probe(candidate.command, [...candidate.args, "--version"]), floor);
    if (parsed.ok) return { command: candidate.command, probe: parsed };
    if (parsed.version !== void 0) fallback ??= { command: candidate.command, probe: parsed };
  }
  return fallback ?? { command: "python3", probe: { ok: false, minimum: pythonVersion(void 0, floor).minimum } };
}
function mediaPythonPaths(name2, searchPath, platform) {
  const windows = platform === "win32";
  const paths = windows ? win32 : posix;
  const candidates = /* @__PURE__ */ new Set();
  for (const entry of searchPath.split(paths.delimiter)) {
    const root = windows ? entry.replace(/^"|"$/gu, "") : entry;
    if (!paths.isAbsolute(root) || windows && paths.parse(root).root.length < 3) continue;
    candidates.add(paths.join(root, windows ? name2 + ".exe" : name2));
  }
  return [...candidates];
}
async function mediaPython(floor, probe) {
  const resolved = /* @__PURE__ */ new Map();
  const result = await hostPython(floor, async (name2, args) => {
    for (const path of mediaPythonPaths(name2, process.env.PATH ?? "", process.platform)) {
      if (!await stat(path).then((info) => info.isFile(), () => false)) continue;
      const output = await probe(path, args);
      if (pythonVersion(output, floor).version === void 0) continue;
      resolved.set(name2, path);
      return output;
    }
    return void 0;
  });
  return { command: resolved.get(result.command), probe: result.probe };
}

// src/native-hooks.ts
import { boundContextSummary, createUserMessage } from "@deepseek-ai/dsh-llm";

// src/role-identity.ts
import { foldSubagentDescriptor } from "@deepseek-ai/dsh-subagent";

// src/role-provider.ts
import { readFile as readFile2 } from "node:fs/promises";
import { join as join3, resolve as resolve4 } from "node:path";
var OH_STORY_ROLE_NAMES = [
  "chapter-extractor",
  "character-designer",
  "consistency-checker",
  "narrative-writer",
  "story-architect",
  "story-explorer",
  "story-researcher"
];
function roleBody(source) {
  const frontmatter = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/u.exec(source);
  return source.slice(frontmatter?.[0].length ?? 0).trim();
}
function defaultBundledRoleRoot() {
  return bundledKnowledgePath(import.meta.url, "oh-story/roles");
}
function researchRoleBody(body) {
  const begin = body.indexOf("## \u5DE5\u5177\u4F18\u5148\u7EA7");
  const end = body.indexOf("## \u6765\u6E90\u53EF\u9760\u6027\u8BC4\u4F30", begin);
  if (begin < 0 || end < 0) throw new Error("Bundled researcher workflow headings changed; update the DSH browser adaptation.");
  const workflow = `## \u7814\u7A76\u5DE5\u5177\u4E0E\u6D41\u7A0B

\u9700\u8981\u6D4F\u89C8\u5668\u65F6\u6267\u884C ego-browser skill\uFF0C\u5B8C\u6574\u8BFB\u53D6\u5E76\u9075\u5FAA\u5B98\u65B9\u5F53\u524D\u7248\u672C\u6307\u5357\uFF0C\u76F4\u63A5\u4F7F\u7528 ego-browser \u5B8C\u6210\u68C0\u7D22\u548C\u9875\u9762\u8BFB\u53D6\u3002Space\u3001\u9875\u9762\u64CD\u4F5C\u3001\u4EBA\u5DE5\u63A5\u7BA1\u548C\u4EFB\u52A1\u5B8C\u6210\u90FD\u4EA4\u7ED9\u5B98\u65B9\u8FD0\u884C\u65F6\u3002\u4E0D\u53EF\u7528\u65F6\u628A\u7F3A\u9879\u4EA4\u56DE\u4E3B\u4F1A\u8BDD\u3002

\u516C\u5F00\u9759\u6001\u6765\u6E90\u53EF\u7528\u5F53\u524D\u5B50\u4F1A\u8BDD\u5B9E\u9645\u63D0\u4F9B\u7684 web_search / web_fetch\u3002\u641C\u7D22\u6458\u8981\u53EA\u5B9A\u4F4D\u6765\u6E90\uFF1B\u4ECE\u771F\u5B9E\u7ED3\u679C\u63D0\u53D6\u76EE\u6807\u94FE\u63A5\uFF0C\u8BFB\u53D6\u6B63\u6587\u5E76\u8BB0\u5F55 URL\u3001\u65F6\u95F4\u4E0E\u8986\u76D6\u8303\u56F4\uFF0C\u518D\u6309\u4E0B\u65B9\u6807\u51C6\u8BC4\u4F30\u6765\u6E90\u548C\u8F93\u51FA\u53C2\u8003\u6587\u4EF6\u3002

---

`;
  return (body.slice(0, begin) + workflow + body.slice(end)).replace('Agent(subagent_type: "story-researcher")', 'oh_story_role(role: "story-researcher")').replace("- `cdp_port`\uFF1ACDP \u7AEF\u53E3\u53F7\uFF08\u53EF\u9009\uFF0C\u9ED8\u8BA4 9222\uFF09", "- `browser_context`\uFF1A\u8C03\u7528\u8005\u63D0\u4F9B\u7684 Ego Space \u6216\u9875\u9762\u80CC\u666F\uFF08\u53EF\u9009\uFF0C\u6309\u5B98\u65B9\u6307\u5357\u7EED\u63A5\uFF09").replaceAll("google | bing | websearch", "google | bing | web_search").replace("- CDP \u4F7F\u7528\uFF1A{\u662F | \u5426}", "- \u6D4F\u89C8\u5668\uFF1A{ego | \u672A\u4F7F\u7528}").replace('"cdp_used": true,', '"browser_used": true,\n  "browser": "ego | none",');
}
async function loadBundledRole(name2, roleRoot = defaultBundledRoleRoot()) {
  const source = roleBody(await readFile2(join3(resolve4(roleRoot), `${name2}.md`), "utf8"));
  const body = name2 === "story-researcher" ? researchRoleBody(source) : source;
  if (body.length === 0) throw new Error(`Bundled role "${name2}" is empty.`);
  return [
    `OH_STORY_DSH_ROLE:${name2}`,
    "You are running as a native oh-story-dsh specialist. The current DSH workspace and visible tool set are your complete authority boundary.",
    "Never inspect or require legacy .claude/.opencode/.codex agent deployment files; this exact pinned Role is already active.",
    "Bundled story-setup references are pinned plugin resources, not project files or project Skills. When the upstream Role marks one mandatory, call oh_story_bundled_reference with the exact story-setup/references/agent-references path, then use only the returned content.",
    "When a task brief lists agent-references/<file>.md, call oh_story_bundled_reference with story-setup/references/agent-references/<file>.md.",
    "If oh_story_bundled_reference or a required bundled reference is unavailable, report the missing reference to the caller. Never call the generic skill tool, fall back to a legacy platform path, or claim that an unread reference was used.",
    "Use only the tools actually visible to you. Mutate files only when the caller explicitly requests it and your visible DSH tools permit it; otherwise return findings to the caller.",
    "",
    body
  ].join("\n");
}
async function loadBundledRolePersonas(roleRoot = defaultBundledRoleRoot()) {
  return new Map(await Promise.all(OH_STORY_ROLE_NAMES.map(async (role) => [role, await loadBundledRole(role, roleRoot)])));
}

// src/session-origin.ts
function isChildSessionHeader(header2) {
  return header2.origin === "subagent" || header2.origin === "side" || header2.parentSession !== void 0 && header2.origin !== "rewind";
}

// src/role-identity.ts
var ROLE_LABEL_PREFIX = "oh-story:";
var UNRECOGNIZED_OH_STORY_ROLE = "unrecognized";
function ohStoryRoleLabel(role) {
  return `${ROLE_LABEL_PREFIX}${role}`;
}
function identityFromLabel(label) {
  if (typeof label !== "string" || !label.startsWith(ROLE_LABEL_PREFIX)) return void 0;
  const name2 = label.slice(ROLE_LABEL_PREFIX.length);
  return OH_STORY_ROLE_NAMES.find((role) => role === name2) ?? UNRECOGNIZED_OH_STORY_ROLE;
}
function ohStoryRoleFromEvents(events) {
  const first = events.find((event) => event.type === "subagent/descriptor");
  if (first === void 0) return void 0;
  let folded;
  try {
    folded = identityFromLabel(foldSubagentDescriptor(events)?.label);
  } catch {
    folded = void 0;
  }
  if (folded !== void 0) return folded;
  const raw = first.data?.label;
  return identityFromLabel(raw) === void 0 ? void 0 : UNRECOGNIZED_OH_STORY_ROLE;
}
var roleSessions = /* @__PURE__ */ new WeakMap();
var foldedSessions = /* @__PURE__ */ new WeakSet();
function observeOhStoryRoleDescriptor(session, event) {
  if (event.type !== "subagent/descriptor" || roleSessions.has(session)) return;
  const role = ohStoryRoleFromEvents([event]);
  if (role !== void 0) roleSessions.set(session, role);
}
function markOhStoryRoleSession(session, role) {
  if (!roleSessions.has(session)) roleSessions.set(session, role);
}
function ohStoryRoleOfSession(session) {
  if (session === void 0) return void 0;
  const recorded = roleSessions.get(session);
  if (recorded !== void 0 || foldedSessions.has(session)) return recorded;
  if (session.header === void 0 || !isChildSessionHeader(session.header) || typeof session.ownEvents !== "function") return void 0;
  const events = session.ownEvents();
  const role = ohStoryRoleFromEvents(events);
  if (role !== void 0) roleSessions.set(session, role);
  else if (events.some((event) => event.type === "subagent/descriptor")) foldedSessions.add(session);
  return role;
}

// src/native-hooks.ts
var DENIAL_NAME = "OhStoryPolicy";
var PROSE_GATE_DENIAL = { name: DENIAL_NAME, code: "OH_STORY_PROSE_GATE" };
var EXTRACTOR_FENCE_DENIAL = { name: DENIAL_NAME, code: "OH_STORY_EXTRACTOR_FENCE" };
function argumentRecord(args) {
  return typeof args === "object" && args !== null && !Array.isArray(args) ? args : void 0;
}
function patchTargetPaths(patch) {
  const paths = [];
  for (const rawLine of patch.split(/\r?\n/u)) {
    const match = /^\*\*\*\s+(?:(?:Add|Update|Delete)\s+File|Move\s+to):\s*(.+?)\s*$/u.exec(rawLine);
    if (match?.[1] !== void 0 && match[1] !== "") paths.push(match[1]);
  }
  return paths;
}
function mutationPaths(name2, args) {
  const record3 = argumentRecord(args);
  if (!isMutationToolName(name2) || record3 === void 0) return [];
  if (name2 === "apply_patch") {
    const patch = record3[MUTATION_TOOL_ARGUMENTS.apply_patch.patch];
    return typeof patch === "string" ? patchTargetPaths(patch) : [];
  }
  const field = MUTATION_TOOL_ARGUMENTS[name2].path;
  if (name2 === "str_replace_editor") {
    const command = record3[MUTATION_TOOL_ARGUMENTS.str_replace_editor.command];
    if (!STR_REPLACE_EDITOR_WRITE_COMMANDS.includes(command)) return [];
  }
  const path = record3[field];
  return typeof path === "string" && path.trim() !== "" ? [path] : [];
}
function normalizedRelativePath(path) {
  const segments = [];
  for (const part of path.split("/")) {
    if (part === "" || part === ".") continue;
    if (part === "..") {
      if (segments.length === 0) return void 0;
      segments.pop();
    } else segments.push(part);
  }
  return segments.join("/");
}
function proseLocation(path) {
  const segments = path.split("/");
  const name2 = segments.at(-1) ?? "";
  if (name2 === "\u6B63\u6587.md") {
    return { book: segments.slice(0, -1).join("/"), name: name2, kind: "short" };
  }
  if (segments.length < 2 || name2.startsWith(".") || !/\.md$/iu.test(name2)) return void 0;
  const index = segments.lastIndexOf("\u6B63\u6587", segments.length - 2);
  if (index < 0) return void 0;
  return { book: segments.slice(0, index).join("/"), name: name2, kind: "long" };
}
function inBook(book, path) {
  return book === "" ? path : `${book}/${path}`;
}
function lastSegment(path) {
  return path.replaceAll("\\", "/").split("/").filter((part) => part !== "").at(-1) ?? "";
}
function storyMutationAt(root, relativePath) {
  const normalized = normalizedRelativePath(relativePath);
  if (normalized === void 0) return void 0;
  const location = proseLocation(normalized);
  if (location === void 0) return void 0;
  const chapterText = location.kind === "long" ? /^第0*(\d+)章/u.exec(location.name)?.[1] : void 0;
  return {
    mutation: { root, path: normalized, ...chapterText === void 0 ? {} : { chapter: Number(chapterText) } },
    book: location.book,
    kind: location.kind
  };
}
function insideRootDisplay(root, candidate) {
  return /^[a-z]:\//iu.test(root) ? candidate.toLowerCase().startsWith(`${root.toLowerCase()}/`) : candidate.startsWith(`${root}/`);
}
async function storyMutations(exec, fs) {
  const cwd = exec.agent?.session.header.cwd;
  const paths = mutationPaths(baseToolName(exec), exec.arguments);
  if (cwd === void 0 || paths.length === 0) return [];
  const results = [];
  const seen = /* @__PURE__ */ new Set();
  for (const path of paths) {
    let rootTarget;
    let mutationTarget;
    try {
      [rootTarget, mutationTarget] = await Promise.all([
        fs.resolve(cwd, { signal: exec.signal }),
        fs.resolve(path, { cwd, signal: exec.signal })
      ]);
      if (!fs.contains(rootTarget, mutationTarget)) continue;
    } catch {
      continue;
    }
    const rootDisplay = rootTarget.displayPath.replaceAll("\\", "/").replace(/\/$/u, "");
    const mutationDisplay = mutationTarget.displayPath.replaceAll("\\", "/");
    let resolved;
    if (insideRootDisplay(rootDisplay, mutationDisplay)) {
      resolved = storyMutationAt(rootDisplay, mutationDisplay.slice(rootDisplay.length + 1));
    } else {
      const root = cwd.replaceAll("\\", "/").replace(/\/$/u, "");
      const candidate = path.replaceAll("\\", "/");
      const absolute = candidate.startsWith("/") || /^[a-z]:\//iu.test(candidate) || /^[a-z][a-z\d+.-]*:\/\//iu.test(candidate);
      if (!absolute || insideRootDisplay(root, candidate)) {
        resolved = storyMutationAt(root, absolute ? candidate.slice(root.length + 1) : candidate);
      }
    }
    if (resolved !== void 0 && !seen.has(resolved.mutation.path)) {
      seen.add(resolved.mutation.path);
      results.push(resolved);
    }
  }
  return results;
}
async function target(fs, root, path, signal) {
  return fs.resolve(path, { cwd: root, ...signal === void 0 ? {} : { signal } });
}
async function exists(fs, root, path, signal) {
  return target(fs, root, path, signal).then((value) => fs.stat(value, signal)).then((info) => info !== void 0, () => false);
}
async function existsDirectory(fs, root, path, signal) {
  return target(fs, root, path, signal).then((value) => fs.stat(value, signal)).then((info) => info?.type === "directory", () => false);
}
async function isLongFormBook(fs, root, book, signal) {
  return await exists(fs, root, inBook(book, "\u5927\u7EB2"), signal) || await exists(fs, root, inBook(book, "\u8FFD\u8E2A"), signal);
}
async function hasShortProjectMeta(fs, root, book, signal) {
  return await exists(fs, root, inBook(book, "\u8BBE\u5B9A.md"), signal) || await exists(fs, root, inBook(book, "\u9898\u6750\u4E0E\u5927\u7EB2.md"), signal);
}
async function isPostWriteProseBook(fs, root, book, kind, signal) {
  if (kind === "short") {
    return await hasShortProjectMeta(fs, root, book, signal) || await exists(fs, root, inBook(book, "\u5C0F\u8282\u5927\u7EB2.md"), signal);
  }
  return await isLongFormBook(fs, root, book, signal) || await existsDirectory(fs, root, inBook(book, "\u8BBE\u5B9A"), signal) || await exists(fs, root, inBook(book, "\u8BBE\u5B9A.md"), signal);
}
var OUTLINE_MIN_CHARS = 30;
var OUTLINE_READ_LIMIT = 64 * 1024;
async function outlineIsEmpty(fs, outline, signal) {
  if (fs.readBytes === void 0) return false;
  let text2;
  try {
    text2 = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(await fs.readBytes(outline, signal, OUTLINE_READ_LIMIT));
  } catch {
    return false;
  }
  if (text2.startsWith("\uFEFF")) text2 = text2.slice(1);
  const body = text2.split("\n").map((line) => line.replace(/^[ \t]*#+/u, "")).join("");
  return Array.from(body.replace(/[ \t\r\n\f\v\u3000]/gu, "")).length < OUTLINE_MIN_CHARS;
}
async function chapterOutlines(fs, root, book, chapter, signal) {
  const entries = await target(fs, root, inBook(book, "\u5927\u7EB2"), signal).then((directory) => fs.listDir(directory, signal)).catch(() => []);
  return entries.filter((entry) => {
    if (entry.type !== "file") return false;
    const single = /^细纲_第0*(\d+)章.*\.md$/u.exec(entry.name);
    if (single !== null) return Number(single[1]) === chapter;
    const range2 = /^细纲_第0*(\d+)[-–—~～至到]第?0*(\d+)章.*\.md$/u.exec(entry.name);
    if (range2 !== null) {
      const start = Number(range2[1]);
      const end = Number(range2[2]);
      return start <= end && chapter >= start && chapter <= end;
    }
    return false;
  }).sort((left, right) => left.name < right.name ? -1 : left.name > right.name ? 1 : 0);
}
var TRACKING_STATE = "\u8FFD\u8E2A/_tracking-state.json";
var TRACKING_STATE_READ_LIMIT = 2 * 1024 * 1024;
var IMPORT_MARKER = ".story/work/\u5BFC\u5165\u4E2D.md";
async function hasTrackingState(fs, root, book, signal) {
  return exists(fs, root, inBook(book, TRACKING_STATE), signal);
}
async function trackingCheckpointHardIssue(fs, root, book, signal) {
  const statePath = inBook(book, TRACKING_STATE);
  if (!await exists(fs, root, statePath, signal)) return void 0;
  if (fs.readBytes === void 0) return void 0;
  let parsed;
  try {
    const file = await target(fs, root, statePath, signal);
    const bytes = await fs.readBytes(file, signal, TRACKING_STATE_READ_LIMIT);
    parsed = JSON.parse(new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes));
  } catch {
    return `${statePath} \u65E0\u6CD5\u89E3\u6790\uFF1B\u505C\u6B62\u5199\u6B63\u6587\u5E76\u91CD\u65B0 /story-import\uFF0C\u4E0D\u80FD\u731C\u6D4B\u6216\u624B\u8865\u72B6\u6001`;
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return `${statePath} \u4E0D\u662F\u5F53\u524D schema_version=4\uFF1B\u505C\u6B62\u5199\u6B63\u6587\u5E76\u91CD\u65B0 /story-import\uFF0C\u4E0D\u4FDD\u7559\u65E7\u7ED3\u6784\u517C\u5BB9\u8DEF\u5F84`;
  }
  const document = parsed;
  if (document.schema_version !== 4) {
    return `${statePath} \u4E0D\u662F\u5F53\u524D schema_version=4\uFF1B\u505C\u6B62\u5199\u6B63\u6587\u5E76\u91CD\u65B0 /story-import\uFF0C\u4E0D\u4FDD\u7559\u65E7\u7ED3\u6784\u517C\u5BB9\u8DEF\u5F84`;
  }
  if (!Number.isInteger(document.state_revision)) {
    return `${statePath} \u7F3A\u5C11\u6574\u6570 state_revision\uFF1B\u505C\u6B62\u5199\u6B63\u6587\u5E76\u91CD\u65B0 /story-import`;
  }
  if (!Number.isInteger(document.last_committed_chapter)) {
    return `${statePath} \u7F3A\u5C11\u6574\u6570 last_committed_chapter\uFF1B\u505C\u6B62\u5199\u6B63\u6587\u5E76\u91CD\u65B0 /story-import`;
  }
  return void 0;
}
async function hasImportSignal(fs, root, book, signal) {
  if (await exists(fs, root, inBook(book, IMPORT_MARKER), signal)) return true;
  const bookName = book === "" ? lastSegment(root) : lastSegment(book);
  return bookName !== "" && await exists(fs, root, `\u62C6\u6587\u5E93/${bookName}`, signal);
}
async function validateStoryMutation(fs, mutation, signal) {
  const location = proseLocation(mutation.path);
  if (location === void 0) return void 0;
  const { book, kind } = location;
  if (kind === "short") {
    if (await exists(fs, mutation.root, mutation.path, signal)) return void 0;
    if (await hasImportSignal(fs, mutation.root, book, signal)) return void 0;
    if (!await hasShortProjectMeta(fs, mutation.root, book, signal)) return void 0;
    if (!await exists(fs, mutation.root, inBook(book, "\u5C0F\u8282\u5927\u7EB2.md"), signal)) {
      return `Oh Story \u963B\u6B62\u5199\u5165\u77ED\u7BC7\u6B63\u6587 ${mutation.path}\uFF1A\u7F3A\u5C11\u540C\u76EE\u5F55 ${inBook(book, "\u5C0F\u8282\u5927\u7EB2.md")}\u3002\u5148\u6309 story-short-write \u5B8C\u6210\u300C\u5C0F\u8282\u5927\u7EB2.md\u300D\u518D\u5199\u6B63\u6587\u3002`;
    }
    return void 0;
  }
  if (mutation.chapter === void 0) return void 0;
  if (!await isLongFormBook(fs, mutation.root, book, signal)) return void 0;
  const trackingPresent = await hasTrackingState(fs, mutation.root, book, signal);
  if (!trackingPresent && await hasImportSignal(fs, mutation.root, book, signal)) {
    return void 0;
  }
  const existingChapter = await exists(fs, mutation.root, mutation.path, signal);
  if (!existingChapter) {
    const outlines = await chapterOutlines(fs, mutation.root, book, mutation.chapter, signal);
    const [first] = outlines;
    if (first !== void 0) {
      let hasContent = false;
      for (const outline of outlines) {
        if (!await outlineIsEmpty(fs, outline.target, signal)) {
          hasContent = true;
          break;
        }
      }
      if (!hasContent) {
        return `Oh Story \u963B\u6B62\u5199\u5165\u7B2C ${String(mutation.chapter)} \u7AE0\uFF1A\u7EC6\u7EB2 ${inBook(book, "\u5927\u7EB2")}/${first.name} \u662F\u7A7A\u7684\uFF08\u4E0D\u8BA1 # \u53F7\u548C\u7A7A\u767D\u4E0D\u5230 ${String(OUTLINE_MIN_CHARS)} \u5B57\uFF09\u3002\u5148\u6309 story-long-write \u5355\u7AE0\u6D41\u7A0B\u628A\u7EC6\u7EB2\u5199\u5B8C\u6574\uFF08\u8FD9\u7AE0\u53D1\u751F\u4EC0\u4E48\u3001\u4E3B\u89D2\u505A\u4EC0\u4E48\u9009\u62E9\uFF09\uFF0C\u518D\u5199\u6B63\u6587\u3002`;
      }
    } else {
      const padded = String(mutation.chapter).padStart(3, "0");
      return `Oh Story \u963B\u6B62\u5199\u5165\u7B2C ${String(mutation.chapter)} \u7AE0\uFF1A\u672A\u627E\u5230\u5BF9\u5E94\u7684 ${inBook(book, "\u5927\u7EB2")}/\u7EC6\u7EB2_\u7B2C${padded}\u7AE0*.md\u3002\u5148\u6309 story-long-write \u5355\u7AE0\u6D41\u7A0B\u8865\u5EFA\u7EC6\u7EB2\u518D\u5199\u6B63\u6587\u3002`;
    }
  }
  if (trackingPresent) {
    const checkpointIssue = await trackingCheckpointHardIssue(fs, mutation.root, book, signal);
    if (checkpointIssue !== void 0) {
      return `Oh Story \u963B\u6B62\u5199\u5165\u7B2C ${String(mutation.chapter)} \u7AE0\uFF1A${checkpointIssue}\u3002`;
    }
  }
  return void 0;
}
async function decideStoryMutation(exec, next) {
  if (exec.host !== void 0) return next();
  const fs = exec.agent?.ctx.get("fs");
  if (fs === void 0) return next();
  const resolvedList = await storyMutations(exec, fs);
  for (const resolved of resolvedList) {
    const reason = await validateStoryMutation(fs, resolved.mutation, exec.signal);
    if (reason !== void 0) return { kind: "deny", reason, info: PROSE_GATE_DENIAL };
  }
  return next();
}
var ANALYSIS_INPUT = /^输入-(RAW|REUSE)-(\d+)-(\d+)\.md$/u;
var ANALYSIS_INPUT_RULE = "\u53EA\u5141\u8BB8\u5199\u8C03\u7528\u65B9\u7ED9\u7684 {\u62C6\u6587\u76EE\u5F55}/_analysis_cache/\u8F93\u5165-{\u6279\u6B21ID}.md\uFF08\u6279\u6B21 ID \u5982 RAW-4-6\uFF09\uFF0C\u4E0D\u5199\u5176\u4ED6\u6587\u4EF6\u3002";
function isFileMutationCall(name2, args) {
  if (!isMutationToolName(name2)) return false;
  return name2 !== "str_replace_editor" || argumentRecord(args)?.[MUTATION_TOOL_ARGUMENTS.str_replace_editor.command] !== STR_REPLACE_EDITOR_VIEW_COMMAND;
}
function displayParent(path) {
  const index = Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\"));
  return index <= 0 ? path.slice(0, index + 1) : path.slice(0, index);
}
function displayName(path) {
  return path.slice(Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\")) + 1);
}
async function isAnalysisDirectory(fs, directory, signal) {
  return await exists(fs, directory, "chapter_index.csv", signal) || await exists(fs, directory, "_progress.md", signal);
}
function analysisInputDenial(shown, reasons) {
  return `Oh Story \u963B\u6B62 chapter-extractor \u5199\u5165 ${shown}\uFF1A${reasons.join("\uFF1B")}\u3002${ANALYSIS_INPUT_RULE}`;
}
function analysisInputNameReasons(displayPath) {
  const reasons = [];
  const match = ANALYSIS_INPUT.exec(displayName(displayPath));
  if (match === null) reasons.push("\u6587\u4EF6\u540D\u5FC5\u987B\u662F \u8F93\u5165-{RAW|REUSE}-{\u8D77\u7AE0}-{\u6B62\u7AE0}.md");
  else if (Number(match[2]) < 1 || Number(match[3]) < Number(match[2])) reasons.push("\u6279\u6B21\u7AE0\u53F7\u8303\u56F4\u65E0\u6548");
  if (displayName(displayParent(displayPath)) !== "_analysis_cache") reasons.push("\u53EA\u80FD\u5199\u5728\u62C6\u6587\u76EE\u5F55\u7684 _analysis_cache/ \u4E0B");
  return reasons;
}
async function validateAnalysisInputWrite(fs, cwd, path, signal) {
  if (path === void 0) return analysisInputDenial("\uFF08\u672A\u7ED9\u51FA\u8DEF\u5F84\uFF09", ["\u5199\u5165\u6CA1\u6709\u7ED9\u51FA\u6587\u4EF6\u8DEF\u5F84"]);
  let rootTarget;
  let fileTarget;
  try {
    [rootTarget, fileTarget] = await Promise.all([
      fs.resolve(cwd, signal === void 0 ? {} : { signal }),
      fs.resolve(path, { cwd, ...signal === void 0 ? {} : { signal } })
    ]);
  } catch {
    return analysisInputDenial(path, ["\u8DEF\u5F84\u65E0\u6CD5\u89E3\u6790"]);
  }
  const reasons = analysisInputNameReasons(fileTarget.displayPath);
  const insideWorkspace = fs.contains(rootTarget, fileTarget);
  const cacheDirectory = displayParent(fileTarget.displayPath);
  if (displayName(cacheDirectory) === "_analysis_cache" && insideWorkspace && !await isAnalysisDirectory(fs, displayParent(cacheDirectory), signal)) {
    reasons.push("\u4E0A\u7EA7\u76EE\u5F55\u4E0D\u662F\u62C6\u6587\u76EE\u5F55\uFF08\u7F3A chapter_index.csv \u4E0E _progress.md\uFF09");
  }
  if (!insideWorkspace) reasons.push("\u8DEF\u5F84\u5728\u9879\u76EE\u76EE\u5F55\u4E4B\u5916");
  return reasons.length === 0 ? void 0 : analysisInputDenial(path, reasons);
}
function fencedExtractorMutation(exec) {
  const role = ohStoryRoleOfSession(exec.agent?.session);
  if (role !== "chapter-extractor" && role !== UNRECOGNIZED_OH_STORY_ROLE) return void 0;
  return isFileMutationCall(baseToolName(exec), exec.arguments) ? role : void 0;
}
var UNRECOGNIZED_ROLE_DENIAL = "Oh Story \u963B\u6B62\u5199\u5165\uFF1A\u8FD9\u4E2A\u5B50 Agent \u5E26\u6709 oh-story Role \u6807\u8BB0\uFF0C\u4F46\u63D2\u4EF6\u65E0\u6CD5\u786E\u8BA4\u5B83\u662F\u54EA\u4E2A Role\uFF0C\u56E0\u6B64\u4E0D\u5141\u8BB8\u5B83\u6539\u52A8\u6587\u4EF6\u3002\u8BF7\u5728\u4E3B\u4F1A\u8BDD\u4E2D\u5B8C\u6210\u5199\u5165\uFF0C\u6216\u91CD\u65B0\u8C03\u7528 oh_story_role\u3002";
async function decideChapterExtractorWrite(exec, next) {
  const fenced = fencedExtractorMutation(exec);
  if (fenced === void 0) return next();
  if (fenced === UNRECOGNIZED_OH_STORY_ROLE) return { kind: "deny", reason: UNRECOGNIZED_ROLE_DENIAL, info: EXTRACTOR_FENCE_DENIAL };
  const fs = exec.host !== void 0 ? void 0 : exec.agent?.ctx.get("fs");
  const cwd = exec.agent?.session.header.cwd;
  if (fs === void 0 || cwd === void 0) {
    return { kind: "deny", reason: `Oh Story \u963B\u6B62 chapter-extractor \u5199\u5165\uFF1A\u65E0\u6CD5\u786E\u8BA4\u9879\u76EE\u76EE\u5F55\u3002${ANALYSIS_INPUT_RULE}`, info: EXTRACTOR_FENCE_DENIAL };
  }
  const paths = mutationPaths(baseToolName(exec), exec.arguments);
  for (const path of paths.length === 0 ? [void 0] : paths) {
    const reason = await validateAnalysisInputWrite(fs, cwd, path, exec.signal);
    if (reason !== void 0) return { kind: "deny", reason, info: EXTRACTOR_FENCE_DENIAL };
  }
  return next();
}
function extractorFenceGuard(exec) {
  const fenced = fencedExtractorMutation(exec);
  if (fenced === void 0) return void 0;
  if (fenced === UNRECOGNIZED_OH_STORY_ROLE) return { reason: UNRECOGNIZED_ROLE_DENIAL, info: EXTRACTOR_FENCE_DENIAL };
  const paths = mutationPaths(baseToolName(exec), exec.arguments);
  if (paths.length === 0) return { reason: analysisInputDenial("\uFF08\u672A\u7ED9\u51FA\u8DEF\u5F84\uFF09", ["\u5199\u5165\u6CA1\u6709\u7ED9\u51FA\u6587\u4EF6\u8DEF\u5F84"]), info: EXTRACTOR_FENCE_DENIAL };
  for (const path of paths) {
    const normalized = path.replaceAll("\\", "/").replace(/\/+$/u, "");
    const segments = normalized.split("/").filter((segment) => segment !== "" && segment !== ".");
    const resolved = [];
    for (const segment of segments) {
      if (segment === "..") resolved.pop();
      else resolved.push(segment);
    }
    const reasons = analysisInputNameReasons(resolved.join("/"));
    if (reasons.length > 0) return { reason: analysisInputDenial(path, reasons), info: EXTRACTOR_FENCE_DENIAL };
  }
  return void 0;
}
var PROSE_INSPECT_LIMIT = 128 * 1024;
var PROSE_SHORT_WRITE_BYTES = 200;
var QUOTED_DIALOGUE_LINE = /「[^」]*」|『[^』]*』|【[^】]*】|“[^”]*”|"[^"]*"/gu;
var TERMINAL_PUNCTUATION = new Set(Array.from(`\u3002\uFF01\uFF1F\u2026\u201D\u300F\u300D\uFF09)!?.~\uFF5E\u2014\u3011\uFF3D]}\u300B"\u2019'`));
var END_SIGNOFF_LINE = /^[-—~～＜<【[（(《\s]*(?:全文完|正文完|全书完|全本完|本卷完|完结|完|END|End|end|THE\s+END|The\s+End|the\s+end)[-—~～＞>】\]）)》.。！!\s]*$/u;
function isSkippableProseLine(line) {
  return line === "" || line.startsWith("#") || line === "---" || /^[-—=*·•\s]+$/u.test(line) || END_SIGNOFF_LINE.test(line);
}
var HARD_DEFECT_PATTERNS = [
  { pattern: /\uFFFD/u, label: "\u51FA\u73B0\u4E71\u7801\u66FF\u6362\u5B57\u7B26\uFF08\uFFFD\uFF09" },
  { pattern: /^(?:Sure|Certainly|Here'?s|As an AI|I (?:cannot|can't|am unable|apologize))\b/u, label: "\u51FA\u73B0\u82F1\u6587 AI \u5143\u4FE1\u606F\u524D\u7F00", stripDialogue: true },
  {
    pattern: /我(?:无法|不能)(?:继续(?:写|创作|生成|下去|输出)?|生成(?:内容|文本|正文)?|创作|续写|写作|完成(?:这个|本)?(?:章|篇|创作|请求)?)/u,
    label: "\u53D9\u8FF0\u4E2D\u51FA\u73B0\u751F\u6210\u62D2\u7EDD\u8BED",
    stripDialogue: true
  },
  { pattern: /[（(](?:(?:此处|以下|这里|下文|后续)\s*(?:省略|略(?:去|过)?)|(?:省略|略去|略过|下略)|略(?=[）)]|[\s。，,、]))[^）)]{0,12}[）)]/u, label: "\u51FA\u73B0\u62EC\u53F7\u7701\u7565\u5360\u4F4D\u7B26" },
  { pattern: /(?:未完待续|TODO|占位符|placeholder|待补充|此处待填|此处待补)/u, label: "\u51FA\u73B0\u672A\u5B8C\u6210\u5360\u4F4D\u8BCD" },
  {
    pattern: /作为(?:一个)?(?:AI|人工智能|大?语言模型|智能助手|聊天助手)(?:语言模型|大?模型|助手|机器人)?(?=[，,。、；;：:！!？?\s）)」』"】]|我|无法|不能|没法|$)/u,
    label: "\u53D9\u8FF0\u4E2D\u51FA\u73B0 AI \u81EA\u6307\u5143\u4FE1\u606F",
    stripDialogue: true
  },
  {
    pattern: /细纲|(?<!剧)情节点|卷纲|功能标签|目标情绪|字数目标|字数口径|章首钩子|章尾钩子|这章不能说破|本章禁止提前释放|排纲笔记|排纲底稿|节尾停在哪|结尾承接/u,
    label: "\u53D9\u8FF0\u4E2D\u6CC4\u6F0F\u5199\u4F5C\u5DE5\u7A0B\u8BCD",
    stripDialogue: true
  }
];
function detectProseHardDefects(content) {
  const warnings = /* @__PURE__ */ new Set();
  const proseLines = [];
  for (const raw of content.split(/\r?\n/u)) {
    const line = raw.trim();
    if (isSkippableProseLine(line)) continue;
    proseLines.push(line);
    const outsideQuotes = line.replace(QUOTED_DIALOGUE_LINE, "\uFF1F");
    for (const rule of HARD_DEFECT_PATTERNS) {
      const sample = rule.stripDialogue === true ? outsideQuotes : line;
      if (rule.pattern.test(sample)) warnings.add(rule.label);
    }
  }
  for (let index = 1; index < proseLines.length; index += 1) {
    const current = proseLines[index];
    if (current === proseLines[index - 1] && Array.from(current).length >= 8) {
      warnings.add("\u51FA\u73B0\u7D27\u90BB\u884C\u91CD\u590D");
      break;
    }
  }
  if (proseLines.length > 0) {
    const last = proseLines[proseLines.length - 1];
    const lastChar = Array.from(last).at(-1);
    if (lastChar !== void 0 && !TERMINAL_PUNCTUATION.has(lastChar)) {
      warnings.add("\u7ED3\u5C3E\u7591\u4F3C\u622A\u65AD\uFF08\u672A\u4EE5\u6807\u70B9\u6536\u675F\uFF09");
    }
  }
  return [...warnings];
}
async function duplicateChapterTitleDefects(fs, root, book, signal) {
  const entries = await target(fs, root, inBook(book, "\u6B63\u6587"), signal).then((directory) => fs.listDir(directory, signal)).catch(() => []);
  const titles = /* @__PURE__ */ new Map();
  for (const entry of entries) {
    if (entry.type !== "file" || !entry.name.endsWith(".md")) continue;
    const match = /^第0*\d+章[_\- \u3000]+(.+)$/u.exec(entry.name.slice(0, -3));
    const title = match?.[1]?.trim();
    if (title === void 0 || title === "") continue;
    titles.set(title, [...titles.get(title) ?? [], entry.name]);
  }
  const findings = [];
  for (const [title, files] of titles.entries()) {
    if (files.length > 1) {
      findings.push(`\u7AE0\u8282\u6807\u9898\u91CD\u590D\u300C${title}\u300D\uFF08${files.sort().join("\u3001").slice(0, 60)}\uFF09`);
    }
  }
  return findings;
}
async function inspectWrittenProse(fs, root, book, path, kind, signal) {
  const findings = [];
  if (fs.readBytes !== void 0) {
    try {
      const file = await target(fs, root, path, signal);
      const bytes = await fs.readBytes(file, signal, PROSE_INSPECT_LIMIT);
      if (bytes.byteLength < PROSE_SHORT_WRITE_BYTES) {
        findings.push(`\u6B63\u6587\u4EC5 ${String(bytes.byteLength)} \u5B57\u8282\uFF0C\u7591\u4F3C\u672A\u5199\u5B8C\u6216\u843D\u76D8\u4E0D\u5B8C\u6574`);
      }
      const content = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
      findings.push(...detectProseHardDefects(content));
    } catch {
    }
  }
  if (kind === "long") {
    findings.push(...await duplicateChapterTitleDefects(fs, root, book, signal));
  }
  return findings;
}
function postWriteReminderText(path, options = {}) {
  if (options.hardDefectsOnly === true) {
    return [
      `<oh-story-post-write>\u6B63\u6587 ${path} \u5DF2\u53D8\u66F4\u3002`,
      ...options.hardDefects !== void 0 && options.hardDefects.length > 0 ? [`\u68C0\u6D4B\u5230\u7591\u4F3C\u786C\u4F24\uFF08${options.hardDefects.join("\uFF1B")}\uFF09\uFF0C\u8BF7\u5728\u6536\u5C3E\u6216\u7EE7\u7EED\u524D\u6838\u67E5\u5E76\u4FEE\u6B63\u6B63\u6587\uFF0C\u52FF\u5C06\u5360\u4F4D\u8BCD\u6216\u5DE5\u7A0B\u8BCD\u7559\u5230\u6210\u7A3F\u3002`] : [],
      "</oh-story-post-write>"
    ].join("");
  }
  return [
    `<oh-story-post-write>\u6B63\u6587 ${path} \u5DF2\u53D8\u66F4\u3002`,
    ...options.hardDefects !== void 0 && options.hardDefects.length > 0 ? [`\u68C0\u6D4B\u5230\u7591\u4F3C\u786C\u4F24\uFF08${options.hardDefects.join("\uFF1B")}\uFF09\uFF0C\u8BF7\u5728\u6536\u5C3E\u6216\u7EE7\u7EED\u524D\u6838\u67E5\u5E76\u4FEE\u6B63\u6B63\u6587\uFF0C\u52FF\u5C06\u5360\u4F4D\u8BCD\u6216\u5DE5\u7A0B\u8BCD\u7559\u5230\u6210\u7A3F\u3002`] : [],
    "\u6BCF\u6B21\u5199\u5165\u6B63\u6587\u90FD\u4F1A\u51FA\u73B0\u8FD9\u6761\u63D0\u9192\uFF0C\u4E00\u7AE0\u5199\u5230\u4E00\u534A\u65F6\u4E5F\u4F1A\uFF1B\u5B83\u4E0D\u8868\u793A\u672C\u7AE0\u5DF2\u7ECF\u5B8C\u6210\uFF0C\u4E5F\u4E0D\u662F\u4F5C\u8005\u7684\u65B0\u5199\u4F5C\u8981\u6C42\uFF0C\u7EE7\u7EED\u5F53\u524D\u6B65\u9AA4\u5373\u53EF\u3002",
    ...options.trackingUninitialized === true ? [
      "\u672C\u4E66\u8FD8\u6CA1\u6709 \u8FFD\u8E2A/_tracking-state.json\u3002\u65B0\u4E66\u5199\u7B2C\u4E00\u7AE0\u65F6\uFF0Cdraft \u4E4B\u524D\u5148\u6309 story-long-write references/flow-drafting.md \u4E0E references/tracking-protocol.md \u7684\u521D\u59CB\u5316\u6B65\u9AA4\uFF0C\u6784\u9020 last_chapter=0 \u7684\u521D\u59CB\u5316\u4E8B\u52A1\u5B58\u4E66\u76EE\u5F55 .story/work/init.json\uFF0C\u8FD0\u884C scripts/tracking_commit.js init\uFF0C\u518D\u8FD0\u884C tracking_commit.js check\uFF0C\u901A\u8FC7\u540E\u5220\u6389 init.json\uFF1B",
      "\u4E66\u91CC\u5728\u672C\u7AE0\u4E4B\u524D\u5DF2\u6709\u6B63\u6587\u65F6\u4E0D\u8981\u521D\u59CB\u5316\uFF0C\u505C\u4E0B\u6765\u6539\u8D70 story-import \u7684\u300C\u65E7\u8FFD\u8E2A\u9879\u76EE\u8FC1\u79FB\u300D\u3002"
    ] : [],
    "\u7B49\u672C\u7AE0\u5199\u5B8C\u6536\u5C3E\u65F6\u518D\u63D0\u4EA4\u8FFD\u8E2A\uFF1A\u65B0\u7AE0\u5148\u7528 story-long-write \u7684 scripts/tracking_commit.js draft \u751F\u6210\u672C\u7AE0\u8349\u7A3F\uFF0C\u586B\u597D\u540E\u6267\u884C scripts/storyctl.js chapter commit\uFF08\u4F5C\u8005\u63A5\u53D7\u5F53\u524D\u957F\u5EA6\u65F6\u7528 chapter accept-current-length\uFF09\uFF1B",
    "\u82E5 commit \u8FD4\u56DE review_required\uFF08\u8F6F\u95E8\u7981\u91CD\u70B9\u590D\u6838\uFF09\uFF0C\u4F18\u5148\u4FEE\u6539\u5BF9\u5E94\u5904\uFF1B\u5982\u786E\u8BA4\u5267\u60C5\u9700\u8981\u4FDD\u7559\uFF0C\u91CD\u65B0\u6267\u884C commit \u5E76\u9644 `--ack <rule-id>:<\u7406\u7531>`\uFF08\u6216 `--ack-all <\u7406\u7531>`\uFF09\u3002",
    "\u4FEE\u6539\u5DF2\u63D0\u4EA4\u7684\u7AE0\u8282\u6309 references/flow-revision.md \u63D0\u4EA4\u4E00\u6B21 mode=revision \u4E8B\u52A1\uFF1B\u5BFC\u5165\u65E2\u6709\u6B63\u6587\u65F6\u7531 story-import \u5728\u8FC1\u79FB\u540E\u7528 tracking_commit.js init \u7EDF\u4E00\u521D\u59CB\u5316\u3002",
    "\u8FFD\u8E2A/_tracking-state.json \u4EE5\u53CA \u4E0A\u4E0B\u6587.md\u3001\u89D2\u8272\u72B6\u6001/\u3001\u4F0F\u7B14.md\u3001\u65F6\u95F4\u7EBF/\u3001\u9010\u7AE0\u8BB0\u5F55/ \u7B49\u6D3E\u751F Tracking \u89C6\u56FE\u53EA\u7531\u8FD9\u4E9B\u811A\u672C\u5199\u5165\uFF0C\u7EDD\u4E0D\u624B\u6539\u3002</oh-story-post-write>"
  ].join("");
}
function registerOhStoryHooks(context) {
  context.on("session/event", (session, event) => {
    observeOhStoryRoleDescriptor(session, event);
  });
  context.on("tools/pre-execute", decideChapterExtractorWrite);
  context.on("tools/pre-execute", decideStoryMutation);
  context.tools.guard(extractorFenceGuard);
  context.on("tools/post-execute", async (exec, result, next) => {
    const downstream = await next();
    if (result.isError || downstream.kind !== "accept") return downstream;
    if (ohStoryRoleOfSession(exec.agent?.session) !== void 0 || exec.host !== void 0) return downstream;
    const fs = exec.agent?.ctx.get("fs");
    const resolvedList = fs === void 0 ? [] : await storyMutations(exec, fs);
    if (fs === void 0 || resolvedList.length === 0) return downstream;
    const reminders = [];
    for (const resolved of resolvedList) {
      const { mutation, book, kind } = resolved;
      const { root } = mutation;
      if (!await isPostWriteProseBook(fs, root, book, kind, exec.signal)) continue;
      const longFormTrackingBook = kind === "long" && await isLongFormBook(fs, root, book, exec.signal);
      const [trackingPresent, importing, hardDefects] = await Promise.all([
        longFormTrackingBook ? hasTrackingState(fs, root, book, exec.signal) : Promise.resolve(false),
        longFormTrackingBook ? hasImportSignal(fs, root, book, exec.signal) : Promise.resolve(false),
        inspectWrittenProse(fs, root, book, mutation.path, kind, exec.signal)
      ]);
      if (!longFormTrackingBook && hardDefects.length === 0) continue;
      const trackingUninitialized = longFormTrackingBook && !trackingPresent && !importing;
      reminders.push(createUserMessage({
        source: {
          kind: "oh-story-post-write",
          form: "notice",
          summary: boundContextSummary(hardDefects.length > 0 ? `\u6B63\u6587 ${mutation.path} \u5DF2\u53D8\u66F4\uFF08\u542B\u786C\u4F24\u63D0\u9192\uFF09` : `\u6B63\u6587 ${mutation.path} \u5DF2\u53D8\u66F4`)
        },
        content: [{
          type: "text",
          text: postWriteReminderText(mutation.path, {
            trackingUninitialized,
            hardDefects,
            hardDefectsOnly: !longFormTrackingBook
          })
        }]
      }));
    }
    if (reminders.length === 0) return downstream;
    return {
      ...downstream,
      additionalContexts: [...downstream.additionalContexts ?? [], ...reminders]
    };
  });
}

// src/role-tool.ts
import { randomUUID as randomUUID2 } from "node:crypto";
import { scopeParentOf } from "@deepseek-ai/dsh-scope";
import { PERSONA_PREFIX_SECTION } from "@deepseek-ai/dsh-system-prompt";
import { defineTool as defineTool2, ToolArgsError as ToolArgsError2 } from "@deepseek-ai/dsh-tools";

// src/reference-tool.ts
import { readdir as readdir2, readFile as readFile3, realpath } from "node:fs/promises";
import { isAbsolute as isAbsolute2, join as join4, relative as relative2, resolve as resolve5 } from "node:path";
import { defineTool, ToolArgsError } from "@deepseek-ai/dsh-tools";
var OH_STORY_REFERENCE_TOOL_NAME = "oh_story_bundled_reference";
async function collectMarkdown(root, directory = root) {
  const entries = await readdir2(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const path = join4(directory, entry.name);
    if (entry.isDirectory()) return collectMarkdown(root, path);
    return entry.isFile() && entry.name.endsWith(".md") ? [path] : [];
  }));
  return nested.flat();
}
async function bundledReferences(storySetupRoot) {
  const root = await realpath(resolve5(storySetupRoot));
  const referenceRoot = await realpath(join4(root, "references", "agent-references"));
  const referenceDirectory = relative2(root, referenceRoot);
  if (referenceDirectory === "" || referenceDirectory.startsWith("..") || isAbsolute2(referenceDirectory)) {
    throw new Error("Bundled Oh Story reference directory escaped its package root.");
  }
  const values = await Promise.all((await collectMarkdown(referenceRoot)).map(async (path) => {
    const canonicalPath = await realpath(path);
    const inside = relative2(referenceRoot, canonicalPath);
    if (inside === "" || inside.startsWith("..") || isAbsolute2(inside)) {
      throw new Error(`Bundled Oh Story reference escaped its package root: ${path}`);
    }
    return {
      canonicalPath,
      name: `story-setup/references/agent-references/${inside.replaceAll("\\", "/")}`
    };
  }));
  return values.sort((left, right) => left.name.localeCompare(right.name));
}
async function createOhStoryReferenceTool(storySetupRoot = join4(defaultBundledSkillRoot(), "story-setup")) {
  const references = await bundledReferences(storySetupRoot);
  if (references.length === 0) throw new Error("No bundled Oh Story references were found.");
  const paths = references.map((reference) => reference.name);
  const byName = new Map(references.map((reference) => [reference.name, reference.canonicalPath]));
  return defineTool({
    name: OH_STORY_REFERENCE_TOOL_NAME,
    host: "independent",
    description: "Read one exact, pinned Oh Story story-setup reference bundled with this plugin. This does not resolve project Skills or workspace files.",
    parameters: {
      reference: {
        type: "string",
        required: true,
        enum: paths,
        description: "The exact story-setup reference path named by the active bundled Role."
      }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          reference: { type: "string", required: true },
          content: { type: "string", required: true }
        }
      },
      render: (_args, value) => [{
        type: "text",
        text: `Bundled Oh Story reference: ${value.reference}

${value.content}`
      }]
    },
    isConcurrencySafe: () => true,
    async execute(args, exec) {
      const path = byName.get(args.reference);
      if (path === void 0) throw new ToolArgsError([`Oh Story reference is not bundled: ${args.reference}`]);
      return { reference: args.reference, content: await readFile3(path, { encoding: "utf8", signal: exec.signal }) };
    }
  });
}
function bundledReferenceGuard(definition, tools) {
  return (execution) => execution.name === OH_STORY_REFERENCE_TOOL_NAME && tools.get(OH_STORY_REFERENCE_TOOL_NAME, execution.agent) !== definition ? { reason: "The pinned Oh Story reference tool was shadowed in this Agent scope.", info: { name: "OhStoryPolicy", code: "OH_STORY_REFERENCE_SHADOWED" } } : void 0;
}

// src/role-tool.ts
var OH_STORY_ROLE_TOOL_NAME = "oh_story_role";
var RoleAgents = class {
  constructor(logger) {
    this.logger = logger;
  }
  logger;
  configured = /* @__PURE__ */ new Map();
  reportedFiltered = /* @__PURE__ */ new Set();
  /**
   * Filter requested role tools to names `agent` both sees and inherits. DSH's
   * `tools.restrict({ allow })` throws on a name registered only in the Agent's own
   * scope, and accepts names from the global layer or any enclosing scope. DSH Web
   * disables the global fs, search, and shell rows and registers them in the Agent
   * preset's scope, which encloses every Agent bound to it, so the enclosing scope's
   * view (not the global view) decides what the Agent inherits (#167). A listed name
   * the host does not offer is logged once per Role, so a renamed DSH tool does not
   * silently shrink a Role.
   */
  restrictable(tools, agent, role, requested) {
    if (typeof tools?.get !== "function") return requested;
    const expanded = requested.includes("edit") && !requested.includes("apply_patch") ? [...requested, "apply_patch"] : requested;
    const enclosing = agent === void 0 ? void 0 : scopeParentOf(agent);
    const allowed = expanded.filter((name2) => tools.get(name2, agent) !== void 0 && tools.get(name2, enclosing) !== void 0);
    const missing = requested.filter((name2) => !allowed.includes(name2) && !OPTIONAL_ROLE_TOOLS.has(name2));
    for (const name2 of missing) {
      const key = `${role}\0${name2}`;
      if (this.reportedFiltered.has(key)) continue;
      this.reportedFiltered.add(key);
      this.logger?.warn("Role %s runs without tool %s: this Session's Agent preset does not offer it.", role, name2);
    }
    return allowed;
  }
  configure(agent, role, persona, allow) {
    if (this.configured.has(agent)) return;
    const systemPrompt = agent.ctx.get("systemPrompt");
    const tools = agent.ctx.get("tools");
    if (systemPrompt === void 0 || tools === void 0) throw new Error("Oh Story Role requires the DSH prompt and tool services.");
    const restriction = this.restrictable(tools, agent, role, allow);
    const configured = this.configured;
    const dispose = agent.ctx.effect(function* roleWiring() {
      yield systemPrompt.section({
        name: PERSONA_PREFIX_SECTION,
        order: systemPrompt.getSectionOrder("DEPLOYMENT_PERSONA_PREFIX"),
        text: persona,
        // Role bodies are upstream Markdown taken verbatim, never a prompt-variable template.
        interpolate: false
      });
      yield tools.restrict({ allow: restriction });
      yield () => {
        configured.delete(agent);
      };
    }, `oh-story: ${role} Role`);
    this.configured.set(agent, dispose);
    markOhStoryRoleSession(agent.session, role);
  }
  /** Release every live Role's persona and restriction (plugin unload or hot replacement). */
  async dispose() {
    const disposers = [...this.configured.values()];
    this.configured.clear();
    await Promise.all(disposers.map((dispose) => dispose()));
  }
};
var OPTIONAL_ROLE_TOOLS = /* @__PURE__ */ new Set(["bash", "pwsh"]);
function assertRoleCanReadProject(role, allowed) {
  if (!roleTools[role].includes("read") || allowed.includes("read")) return;
  throw new Error(`Oh Story Role ${role} needs DSH's read tool, but this Session's Agent preset does not provide it. Switch to a preset with file tools (such as standard) and retry.`);
}
async function startRole(runtime, roleAgents, role, request, logger) {
  const childId = randomUUID2();
  let configured = false;
  const unobserve = request.parent.ctx.on("agent/created", ({ agent }) => {
    if (agent.id !== childId) return;
    roleAgents.configure(agent, role, request.persona, request.toolFilter.allow);
    configured = true;
  }, { global: true });
  try {
    const activation = await runtime.startActivation({
      provider: "spawn",
      label: request.label,
      childId,
      parent: request.parent,
      prompt: request.prompt,
      maxDepth: request.maxDepth,
      signal: request.signal,
      delivery: "caller"
    });
    if (!configured) {
      await activation.dispose();
      throw new Error("DSH did not initialize the Oh Story Role child before publication.");
    }
    let disposal;
    const dispose = () => {
      request.signal.removeEventListener("abort", cancel);
      return disposal ??= activation.dispose();
    };
    const cancel = () => {
      void dispose().catch((error) => {
        logger?.warn("disposing the canceled %s Role failed: %s", role, error);
      });
    };
    request.signal.addEventListener("abort", cancel, { once: true });
    if (request.signal.aborted) cancel();
    return { id: activation.childId, result: activation.result, dispose };
  } finally {
    unobserve();
  }
}
var roleTools = {
  // Oh Story 0.8.0 lets the extractor write its own batch input file (never
  // bash). native-hooks fences write/edit to {拆文目录}/_analysis_cache/输入-*.md.
  "chapter-extractor": ["read", "glob", "grep", "write", "edit"],
  "character-designer": [OH_STORY_REFERENCE_TOOL_NAME, "read", "glob", "grep", "write", "edit"],
  "consistency-checker": [OH_STORY_REFERENCE_TOOL_NAME, "read", "glob", "grep"],
  // DSH presets register bash off Windows and pwsh on Windows; the filter keeps whichever the host has.
  "narrative-writer": [OH_STORY_REFERENCE_TOOL_NAME, "read", "glob", "grep", "write", "edit", "bash", "pwsh"],
  "story-architect": [OH_STORY_REFERENCE_TOOL_NAME, "read", "glob", "grep", "write", "edit"],
  // Oh Story 0.8.2 moved benchmark_style_load's procedure into agent-references/benchmark-style-load.md.
  "story-explorer": [OH_STORY_REFERENCE_TOOL_NAME, "read", "glob", "grep"],
  "story-researcher": ["read", "glob", "grep", "bash", "pwsh", "write", "web_search", "web_fetch"]
};
function roleToolFilter(role) {
  return { allow: roleTools[role] };
}
function resultText(output) {
  return output.map((block) => block.type === "text" ? block.text : JSON.stringify(block)).join("\n");
}
async function createOhStoryRoleTool(subagents, loadedPersonas, options = {}) {
  const personas = loadedPersonas ?? await loadBundledRolePersonas();
  const roleAgents = options.roleAgents ?? new RoleAgents(options.logger);
  return defineTool2({
    name: OH_STORY_ROLE_TOOL_NAME,
    host: "independent",
    description: "Run one focused Oh Story specialist as a child of the current DSH Agent. The child inherits DSH model, workspace, permissions, lifecycle, and UI.",
    parameters: {
      role: {
        type: "string",
        required: true,
        enum: OH_STORY_ROLE_NAMES,
        description: "The exact Oh Story Role to run."
      },
      prompt: {
        type: "string",
        required: true,
        description: "A self-contained task. The child inherits the current DSH workspace but not the current in-flight turn."
      }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          role: { type: "string", required: true, enum: OH_STORY_ROLE_NAMES },
          runId: { type: "string", required: true },
          content: { type: "array", required: true, items: { type: "json" } }
        }
      },
      render: (_args, value) => [{ type: "text", text: resultText(value.content) }]
    },
    isConcurrencySafe: () => true,
    async execute(args, exec) {
      if (exec.agent === void 0) throw new Error("oh_story_role requires a calling DSH Agent.");
      const persona = personas.get(args.role);
      if (persona === void 0) throw new ToolArgsError2([`Oh Story Role ${args.role} is not bundled.`]);
      const allowed = roleAgents.restrictable(exec.agent.ctx.tools, exec.agent, args.role, roleToolFilter(args.role).allow);
      assertRoleCanReadProject(args.role, allowed);
      const runtime = subagents ?? exec.agent.ctx.get("subagents");
      if (runtime === void 0) throw new Error("oh_story_role requires the DSH subagent runtime.");
      const run = await startRole(runtime, roleAgents, args.role, {
        // DSH persists this label in the child's subagent/descriptor; the
        // native hooks read the Role back from it before the child's first tool call.
        label: ohStoryRoleLabel(args.role),
        prompt: [{ type: "text", text: args.prompt }],
        parent: exec.agent,
        persona,
        toolFilter: { allow: allowed },
        maxDepth: 1,
        signal: exec.signal
      }, options.logger);
      try {
        const result = await run.result;
        if (result.stopReason !== "completed") {
          throw new Error(`Oh Story Role ${args.role} ended with ${result.stopReason}${result.diagnostic === void 0 ? "" : `: ${result.diagnostic}`}`);
        }
        return {
          role: args.role,
          runId: run.id,
          content: result.output
        };
      } finally {
        await run.dispose();
      }
    }
  });
}
async function registerOhStoryRoleTool(context) {
  const logger = context.logger("oh-story");
  const [personas, referenceDefinition] = await Promise.all([
    loadBundledRolePersonas(),
    createOhStoryReferenceTool()
  ]);
  const roleAgents = new RoleAgents(logger);
  const definition = await createOhStoryRoleTool(context.subagents, personas, { roleAgents, logger });
  if (context.fiber?.uid === null) return;
  context.effect(() => () => roleAgents.dispose(), "oh-story: Role wiring");
  context.tools.register(referenceDefinition);
  context.tools.guard(bundledReferenceGuard(referenceDefinition, context.tools));
  context.on("agent/created", ({ agent }) => {
    const role = ohStoryRoleOfSession(agent.session);
    if (role === void 0) return;
    if (role === UNRECOGNIZED_OH_STORY_ROLE) {
      logger.warn("child Session %s carries an oh-story Role label the plugin does not recognize; its file mutations are denied.", agent.session.id);
      return;
    }
    const persona = personas.get(role);
    if (persona === void 0) return;
    roleAgents.configure(agent, role, persona, roleToolFilter(role).allow);
  });
  let dispose;
  const mount = () => {
    dispose ??= context.tools.register(definition);
  };
  const unmount = () => {
    dispose?.();
    dispose = void 0;
  };
  context.on("subagent/provider-added", (provider) => {
    if (provider.name === "spawn") mount();
  });
  context.on("subagent/provider-removed", (name2) => {
    if (name2 === "spawn") unmount();
  });
  if (context.subagents.getProvider("spawn") !== void 0) mount();
}

// src/production-tool.ts
import { defineTool as defineTool3, ToolArgsError as ToolArgsError3 } from "@deepseek-ai/dsh-tools";

// src/production-intent.ts
var OH_STORY_PRODUCTION_TOOL_NAME = "oh_story_production";
var PRODUCTION_INTENT_ACTIONS = [
  "open_section",
  "focus_target",
  "set_sequence",
  "track_job"
];
var PRODUCTION_INTENT_SECTIONS = ["shots", "assets", "tasks", "sequence", "canvas"];
var PRODUCTION_INTENT_JOB_KINDS = ["image", "video", "composition"];
var ProductionIntentError = class extends Error {
  name = "ProductionIntentError";
};
function requiredText(value, field) {
  const normalized = value?.trim();
  if (!normalized) throw new ProductionIntentError(`oh_story_production ${field} is required for this action.`);
  if (normalized.length > 512) throw new ProductionIntentError(`oh_story_production ${field} is too long.`);
  return normalized;
}
function validateProductionIntent(args) {
  const episode = args.episode.trim().replaceAll("\\", "/").replace(/\/$/u, "");
  if (!/^剧集\/EP\d{3,}$/u.test(episode)) {
    throw new ProductionIntentError("oh_story_production episode must use the creator path form \u5267\u96C6/EP001.");
  }
  if (args.action === "open_section") {
    if (args.section === void 0) throw new ProductionIntentError("oh_story_production section is required for open_section.");
    return { action: args.action, episode, section: args.section };
  }
  if (args.action === "focus_target") {
    return { action: args.action, episode, targetId: requiredText(args.targetId, "targetId"), section: args.section };
  }
  if (args.action === "set_sequence") {
    const shotIds = args.shotIds?.map((value) => value.trim()).filter((value) => value !== "") ?? [];
    if (shotIds.length === 0) throw new ProductionIntentError("oh_story_production shotIds must contain at least one shot for set_sequence.");
    if (shotIds.length > 500 || new Set(shotIds).size !== shotIds.length || shotIds.some((value) => !/^SHOT-[A-Z0-9-]+$/u.test(value))) {
      throw new ProductionIntentError("oh_story_production shotIds must be unique canonical SHOT-* identifiers.");
    }
    return { action: args.action, episode, shotIds };
  }
  const expectedOutputs = args.expectedOutputs;
  if (expectedOutputs !== void 0 && (!Number.isInteger(expectedOutputs) || expectedOutputs < 1 || expectedOutputs > 500)) {
    throw new ProductionIntentError("oh_story_production expectedOutputs must be an integer between 1 and 500.");
  }
  if (args.jobKind === void 0) throw new ProductionIntentError("oh_story_production jobKind is required for track_job.");
  const prompt = args.prompt?.trim();
  return {
    action: args.action,
    episode,
    jobId: requiredText(args.jobId, "jobId"),
    targetId: requiredText(args.targetId, "targetId"),
    jobKind: args.jobKind,
    expectedOutputs,
    prompt: prompt === "" ? void 0 : prompt
  };
}

// src/production-tool.ts
function intentMessage(intent) {
  if (intent.action === "track_job") return `\u5DF2\u628A ${intent.targetId} \u7684 ${intent.jobKind} \u4EFB\u52A1\u540C\u6B65\u5230 ${intent.episode} \u7684\u4EFB\u52A1\u677F\u3002`;
  if (intent.action === "set_sequence") return `\u5DF2\u628A ${String(intent.shotIds.length)} \u4E2A\u955C\u5934\u7684\u987A\u5E8F\u53D1\u9001\u5230 ${intent.episode} \u6210\u7247\u89C6\u56FE\u3002`;
  if (intent.action === "focus_target") return `\u5DF2\u8BF7\u6C42 ${intent.episode} \u751F\u4EA7\u89C6\u56FE\u805A\u7126 ${intent.targetId}\u3002`;
  return `\u5DF2\u628A ${intent.action} \u754C\u9762\u610F\u56FE\u53D1\u9001\u5230 ${intent.episode} \u751F\u4EA7\u5DE5\u4F5C\u53F0\u3002`;
}
function createOhStoryProductionTool() {
  return defineTool3({
    name: OH_STORY_PRODUCTION_TOOL_NAME,
    host: "independent",
    description: "Operate the native oh-story short-drama production projection in the current DSH Session. It can open or focus semantic production targets, set an explicit shot order, or track a job the Agent is actually executing. It never controls cosmetic canvas layout, generates media, changes creator documents, or counts as creator confirmation for paid production.",
    parameters: {
      action: { type: "string", required: true, enum: PRODUCTION_INTENT_ACTIONS, description: "The exact production UI/task projection operation." },
      episode: { type: "string", required: true, description: "Creator-first episode directory, for example \u5267\u96C6/EP001." },
      section: { type: "string", enum: PRODUCTION_INTENT_SECTIONS },
      targetId: { type: "string" },
      shotIds: { type: "array", items: { type: "string" } },
      jobId: { type: "string", description: "Stable ID that must also appear in produced output filenames." },
      jobKind: { type: "string", enum: PRODUCTION_INTENT_JOB_KINDS },
      expectedOutputs: { type: "integer", description: "Number of media files this job will produce. Repeat the count the creator approved when re-registering a batch; omit it to keep the count the workbench already recorded." },
      prompt: { type: "string", description: "Exact prompt/specification for a tracked job; not a production authorization." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          action: { type: "string", required: true, enum: PRODUCTION_INTENT_ACTIONS },
          episode: { type: "string", required: true },
          message: { type: "string", required: true }
        }
      },
      render: (_args, value) => [{ type: "text", text: value.message }]
    },
    isConcurrencySafe: () => true,
    execute(args) {
      let intent;
      try {
        intent = validateProductionIntent(args);
      } catch (error) {
        if (error instanceof ProductionIntentError) throw new ToolArgsError3([error.message]);
        throw error;
      }
      return Promise.resolve({ action: intent.action, episode: intent.episode, message: intentMessage(intent) });
    }
  });
}
function registerOhStoryProductionTool(context) {
  context.tools.register(createOhStoryProductionTool());
}

// src/media-run-tool.ts
import { join as join5, win32 as win322 } from "node:path";
import { defineTool as defineTool4, ToolArgsError as ToolArgsError4 } from "@deepseek-ai/dsh-tools";

// src/media-credentials.ts
var TTS_SETTINGS = [
  "FISH_API_KEY",
  "FISH_AUDIO_API_KEY",
  "FISH_MODEL",
  "FISH_TTS_MODEL",
  "FISH_VOICE_ID",
  "FISH_TTS_URL",
  "OPENAI_API_KEY",
  "TTS_API_URL",
  "TTS_MODEL",
  "INDEX_TTS_ENDPOINT",
  "INDEX_TTS_VOICE"
];
var ASR_SETTINGS = ["ASR_API_URL", "ASR_API_KEY", "ASR_MODEL"];
var VIDEO_RECAP_SETTINGS = [...TTS_SETTINGS, ...ASR_SETTINGS];
var MEDIA_SETTING_NAMES = [.../* @__PURE__ */ new Set([
  ...DRAMA_ADAPTER_CREDENTIALS,
  ...VIDEO_RECAP_SETTINGS
])];
var MAX_VALUE_LENGTH = 4096;
function present(value) {
  return value === void 0 || value.trim() === "" ? void 0 : value;
}
async function readCredential(read) {
  try {
    return await read();
  } catch {
    throw new MediaSettingError(500, "media-setting-read-failed", "\u65E0\u6CD5\u8BFB\u53D6 DSH \u5A92\u4F53\u914D\u7F6E\uFF0C\u8BF7\u68C0\u67E5\u51ED\u636E\u670D\u52A1\u3002");
  }
}
var ENDPOINT_KEYS = {
  OPENAI_BASE_URL: ["OPENAI_API_KEY"],
  SEEDANCE_BASE_URL: ["ARK_API_KEY"],
  MINIMAX_BASE_URL: ["MINIMAX_API_KEY"],
  MINIMAX_VIDEO_BASE_URL: ["MINIMAX_API_KEY"],
  FISH_TTS_URL: ["FISH_API_KEY", "FISH_AUDIO_API_KEY"],
  TTS_API_URL: ["OPENAI_API_KEY"],
  ASR_API_URL: ["ASR_API_KEY"],
  INDEX_TTS_ENDPOINT: []
};
function validValue(value) {
  return value.length <= MAX_VALUE_LENGTH && !new RegExp("\\p{Cc}", "u").test(value);
}
function validEndpoint(name2, value) {
  if (!validValue(value)) return false;
  if (!/^https?:\/\/[^/?#]+/iu.test(value) || /[\s\\]/u.test(value) || /^https?:\/\/[^/?#]*@/iu.test(value)) return false;
  try {
    const url = new URL(value);
    return url.hostname !== "" && (!name2.endsWith("_BASE_URL") || url.protocol === "https:" && !/[?#]/u.test(value));
  } catch {
    return false;
  }
}
function untrustedEndpoint(name2, sources) {
  return sources.get(name2) === "project-env" && ENDPOINT_KEYS[name2].some((key) => sources.has(key) && sources.get(key) !== "project-env");
}
function launchEnvironment(ctx) {
  return ctx?.get("launchEnvironment");
}
async function launchSource(ctx, name2) {
  return readCredential(() => launchEnvironment(ctx)?.get(name2)?.source);
}
async function projectAdapterConfig(ctx, env) {
  return Boolean(env[DRAMA_ADAPTER_CONFIG_ENV]) && await launchSource(ctx, DRAMA_ADAPTER_CONFIG_ENV) === "project-env";
}
async function mediaChildEnv(ctx, env, values) {
  return readCredential(() => {
    const launch = launchEnvironment(ctx);
    const child = {};
    for (const name2 of Object.keys(env)) {
      if (launch?.get(name2)?.source === "project-env") child[name2] = void 0;
    }
    return { ...child, ...values };
  });
}
async function resolveOne(service, name2, env) {
  return service === void 0 ? { value: env[name2], source: void 0 } : readCredential(() => service.resolve(name2));
}
async function readMediaSettings(ctx, names = MEDIA_SETTING_NAMES, env = process.env) {
  const service = await readCredential(() => ctx?.get("credentials"));
  const states = {};
  const readOnly = [];
  const sources = /* @__PURE__ */ new Map();
  const resolve6 = async (name2) => {
    if (!names.includes(name2)) throw new MediaSettingError(400, "media-setting-unknown", "\u8BE5\u914D\u7F6E\u9879\u4E0D\u5728\u672C\u6B21\u68C0\u67E5\u8303\u56F4\u5185\u3002");
    return present((await resolveOne(service, name2, env))?.value);
  };
  await Promise.all(names.map(async (name2) => {
    checkedName(name2);
    const secret = !visibleToAgentShell(name2);
    const info = service === void 0 ? void 0 : await readCredential(() => service.describe(name2));
    if (info?.writable === false) readOnly.push(name2);
    const configured = info?.configured ?? present(env[name2]) !== void 0;
    if (configured) sources.set(name2, info?.source ?? await launchSource(ctx, name2));
    states[name2] = configured ? { configured, source: info?.source === "file" ? "stored" : "environment", secret } : { configured, secret };
  }));
  for (const name2 of names) {
    if (sources.get(name2) !== "project-env") continue;
    for (const key of ENDPOINT_KEYS[name2] ?? []) {
      if (names.includes(key)) continue;
      const info = service === void 0 ? void 0 : await readCredential(() => service.describe(key));
      if (info?.configured ?? present(env[key]) !== void 0) sources.set(key, info?.source ?? await launchSource(ctx, key));
    }
  }
  for (const name2 of names) {
    if (sources.has(name2) && ENDPOINT_KEYS[name2] && (untrustedEndpoint(name2, sources) || !validEndpoint(name2, await resolve6(name2) ?? ""))) {
      states[name2] = { ...states[name2], configured: false };
    }
  }
  return { writable: service !== void 0 && readOnly.length < names.length, ...readOnly.length ? { readOnly } : {}, states, resolve: resolve6 };
}
async function resolveMediaSettings(ctx, names, env = process.env, mode) {
  const service = await readCredential(() => ctx?.get("credentials"));
  const sources = /* @__PURE__ */ new Map();
  const values = {};
  await Promise.all(names.map(async (name2) => {
    checkedName(name2);
    const entry = await resolveOne(service, name2, env);
    const value = present(entry?.value);
    if (value !== void 0) {
      if (!ENDPOINT_KEYS[name2] && !validValue(value)) {
        throw new MediaSettingError(400, "media-setting-invalid", `\u8BF7\u68C0\u67E5 ${name2} \u7684\u957F\u5EA6\u6216\u63A7\u5236\u5B57\u7B26\u3002`);
      }
      values[name2] = value;
      sources.set(name2, entry?.source ?? await launchSource(ctx, name2));
    } else if (ENDPOINT_KEYS[name2] && present(env[name2]) !== void 0) {
      sources.set(name2, await launchSource(ctx, name2));
    }
  }));
  const autoEndpoint = values.FISH_API_KEY || values.FISH_AUDIO_API_KEY ? "FISH_TTS_URL" : values.INDEX_TTS_ENDPOINT ? "INDEX_TTS_ENDPOINT" : values.OPENAI_API_KEY ? "TTS_API_URL" : void 0;
  for (const name2 of sources.keys()) {
    if (!ENDPOINT_KEYS[name2]) continue;
    const untrusted = untrustedEndpoint(name2, sources);
    if (!untrusted && validEndpoint(name2, values[name2] ?? env[name2] ?? "")) continue;
    if (mode === "drama" || mode === "tts-auto" && name2 !== autoEndpoint) {
      values[name2] = "";
      for (const key of ENDPOINT_KEYS[name2]) {
        if (key !== "MINIMAX_API_KEY") delete values[key];
      }
      continue;
    }
    if (untrusted) {
      throw new MediaSettingError(409, "media-setting-untrusted", `\u8BF7\u5728\u5DE5\u4F5C\u53F0\u4FDD\u5B58\u53EF\u4FE1\u7684 ${name2}\uFF0C\u4E0D\u80FD\u5C06\u5BBF\u4E3B Key \u53D1\u5F80\u9879\u76EE .env \u6307\u5B9A\u7684\u5730\u5740\u3002`);
    }
    throw new MediaSettingError(400, "media-setting-invalid", `\u8BF7\u68C0\u67E5 ${name2} \u7684\u670D\u52A1\u5730\u5740\u3002`);
  }
  return values;
}
var MediaSettingError = class extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
  status;
  code;
};
function checkedName(name2) {
  if (typeof name2 !== "string" || !MEDIA_SETTING_NAMES.includes(name2)) {
    throw new MediaSettingError(400, "media-setting-unknown", "\u53EA\u80FD\u8BBE\u7F6E\u5DE5\u4F5C\u53F0\u5217\u51FA\u7684\u5A92\u4F53\u914D\u7F6E\u9879\u3002");
  }
  return name2;
}
async function requireService(ctx, ref) {
  const service = await readCredential(() => ctx?.get("credentials"));
  if (service === void 0) {
    throw new MediaSettingError(409, "credentials-unavailable", "\u5F53\u524D DSH \u6CA1\u6709\u52A0\u8F7D\u51ED\u636E\u5B58\u50A8\uFF0C\u65E0\u6CD5\u5728\u5DE5\u4F5C\u53F0\u4FDD\u5B58\uFF1B\u8BF7\u5728\u542F\u52A8 DSH \u524D\u8BBE\u7F6E\u73AF\u5883\u53D8\u91CF\u3002");
  }
  if (!(await readCredential(() => service.describe(ref))).writable) {
    throw new MediaSettingError(409, "media-setting-read-only", "\u5F53\u524D DSH \u51ED\u636E\u670D\u52A1\u4E0D\u5141\u8BB8\u4FEE\u6539\u6B64\u9879\u3002");
  }
  return service;
}
async function saveMediaSetting(ctx, name2, value) {
  const ref = checkedName(name2);
  if (typeof value !== "string") throw new MediaSettingError(400, "media-setting-invalid", "\u503C\u5FC5\u987B\u662F\u5B57\u7B26\u4E32\u3002");
  const trimmed = value.trim();
  if (trimmed === "") throw new MediaSettingError(400, "media-setting-invalid", "\u503C\u4E0D\u80FD\u4E3A\u7A7A\uFF1B\u8981\u6E05\u9664\u8BF7\u7528\u300C\u79FB\u9664\u300D\u3002");
  if (!validValue(value)) {
    throw new MediaSettingError(400, "media-setting-invalid", "\u503C\u5305\u542B\u6362\u884C\u6216\u63A7\u5236\u5B57\u7B26\uFF0C\u6216\u957F\u5EA6\u8D85\u8FC7 4096\u3002");
  }
  if (ENDPOINT_KEYS[ref] && !validEndpoint(ref, trimmed)) {
    throw new MediaSettingError(400, "media-setting-invalid", "\u8BF7\u8F93\u5165\u4E0D\u542B\u7528\u6237\u540D\u548C\u5BC6\u7801\u7684\u6709\u6548\u670D\u52A1\u5730\u5740\uFF0C\u77ED\u5267\u63A5\u53E3\u987B\u4F7F\u7528\u4E0D\u5E26\u67E5\u8BE2\u53C2\u6570\u6216\u7247\u6BB5\u7684 HTTPS \u5730\u5740\u3002");
  }
  const service = await requireService(ctx, ref);
  await service.set(ref, trimmed);
}
async function removeMediaSetting(ctx, name2) {
  const ref = checkedName(name2);
  const service = await requireService(ctx, ref);
  await service.unset(ref);
}

// src/media-run-tool.ts
var DRAMA_RUN_COMMANDS = ["run", "run-batch", "collect"];
var OUTPUT_BYTES = 64 * 1024;
var GRACE_MS = 5e3;
var MEDIA_RUN_SCRIPTS = [
  {
    id: "short-drama-produce/production_tool.py",
    path: "short-drama-produce/scripts/production_tool.py",
    root: defaultDramaSkillRoot,
    python: DRAMA_PYTHON,
    credentials: DRAMA_ADAPTER_CREDENTIALS
  },
  {
    id: "video-recap/tts.py",
    path: "video-recap/scripts/tts.py",
    root: defaultVideoRecapSkillRoot,
    python: VIDEO_PYTHON,
    credentials: TTS_SETTINGS
  },
  {
    id: "video-recap/transcribe.py",
    path: "video-recap/scripts/transcribe.py",
    root: defaultVideoRecapSkillRoot,
    python: VIDEO_PYTHON,
    credentials: ASR_SETTINGS
  }
];
function mediaRunArguments(script, args, env = process.env) {
  if (args.some((value) => value.includes("\0"))) throw new ToolArgsError4(["Arguments may not contain NUL characters."]);
  if (script.id !== "short-drama-produce/production_tool.py") return [...args];
  const command = args[0];
  if (command === void 0 || !DRAMA_RUN_COMMANDS.includes(command)) {
    throw new ToolArgsError4([`${OH_STORY_MEDIA_RUN_TOOL_NAME} runs production_tool.py ${DRAMA_RUN_COMMANDS.join(" | ")} only; run prepare, confirm, status and audit in the shell.`]);
  }
  const config = dramaAdapterConfigPath(script.root(), env).path;
  const out = [];
  for (let index = 0; index < args.length; index += 1) {
    const value = args[index];
    if (value === "--adapter-config") {
      const given = args[index + 1];
      if (given !== config) throw new ToolArgsError4([`--adapter-config must be ${config}.`]);
      index += 1;
      continue;
    }
    if (value.startsWith("--adapter-config=")) {
      if (value.slice("--adapter-config=".length) !== config) throw new ToolArgsError4([`--adapter-config must be ${config}.`]);
      continue;
    }
    out.push(value);
  }
  return [...out, "--adapter-config", config];
}
function scriptById(scripts, id) {
  const script = scripts.find((candidate) => candidate.id === id);
  if (script === void 0) throw new ToolArgsError4([`Unknown script ${id}.`]);
  return script;
}
var VIDEO_ENTRY = `import os, runpy, sys
for name in tuple(os.environ):
    if name.endswith("_API_KEY"):
        os.unsetenv(name)
sys.argv.pop(0)
sys.path.insert(0, os.path.dirname(sys.argv[0]))
runpy.run_path(sys.argv[0], run_name="__main__")`;
var VIDEO_PATH_OPTIONS = /* @__PURE__ */ new Set(["--timeline", "--segments", "--out-dir", "--cache-dir", "--out", "--srt", "--probe", "--digest", "--out-srt"]);
var VIDEO_SWITCHES = /* @__PURE__ */ new Set(["-h", "--help", "--", "--whole-article", "--measure-only", "--update-timeline", "--sync-subtitles"]);
var VIDEO_VALUE_OPTIONS = /* @__PURE__ */ new Set(["--engine", "--voice", "--speed", "--temperature", "--top-p", "--provider", "--lang", "--pause-gap", "--block-minutes"]);
function windowsVideoArguments(args, cwd) {
  let next;
  let positional = false;
  return args.map((arg) => {
    if (next !== void 0) {
      const path = next === "path";
      next = void 0;
      if (path && (!arg || arg.startsWith("-"))) throw new ToolArgsError4(["\u89C6\u9891\u6587\u4EF6\u53C2\u6570\u7F3A\u5C11\u8DEF\u5F84\u3002"]);
      return path ? win322.resolve(cwd, arg) : arg;
    }
    if (positional || !arg.startsWith("-")) return win322.resolve(cwd, arg);
    if (arg === "--") positional = true;
    const separator = arg.indexOf("=");
    const flag = separator < 0 ? arg : arg.slice(0, separator);
    if (VIDEO_PATH_OPTIONS.has(flag)) {
      if (separator >= 0) return flag + "=" + win322.resolve(cwd, arg.slice(separator + 1));
      next = "path";
    } else if (VIDEO_VALUE_OPTIONS.has(flag)) {
      if (separator < 0) next = "value";
    } else if (!VIDEO_SWITCHES.has(arg)) {
      throw new ToolArgsError4(["\u8BF7\u4F7F\u7528\u89C6\u9891\u811A\u672C\u652F\u6301\u7684\u5B8C\u6574\u53C2\u6570\u540D\u3002"]);
    }
    return arg;
  });
}
function settingsForRun(script, args) {
  const option = (flag) => {
    const index = args.findLastIndex((arg) => arg === flag || arg.startsWith(flag + "="));
    return index < 0 ? void 0 : args[index] === flag ? args[index + 1] : args[index]?.slice(flag.length + 1);
  };
  const names = script.credentials;
  if (script.id === "short-drama-produce/production_tool.py") return { names, mode: "drama" };
  if (script.id === "video-recap/tts.py") {
    switch (option("--engine")) {
      case "local":
        return { names: [] };
      case "fish":
        return { names: names.filter((name2) => name2.startsWith("FISH_")) };
      case "indextts":
        return { names: names.filter((name2) => name2.startsWith("INDEX_TTS_")) };
      case "openai":
        return { names: names.filter((name2) => name2 === "OPENAI_API_KEY" || name2.startsWith("TTS_")) };
      default:
        return { names, mode: "tts-auto" };
    }
  }
  if (script.id === "video-recap/transcribe.py" && ["srt", "embedded", "whisper"].includes(option("--provider") ?? "")) return { names: [] };
  return { names };
}
function tail(text2, lossy) {
  return lossy ? `[earlier output truncated]
${text2}` : text2;
}
function createOhStoryMediaRunTool(subprocess, env = () => process.env, scripts = MEDIA_RUN_SCRIPTS) {
  return defineTool4({
    name: OH_STORY_MEDIA_RUN_TOOL_NAME,
    description: `Run a bundled provider script that needs the creator's API keys: short-drama-produce/production_tool.py (run, run-batch, collect), video-recap/tts.py, or video-recap/transcribe.py. DSH removes *KEY*/*SECRET*/*TOKEN*/*PASSWORD* variables from shell commands, so these scripts cannot see the creator's keys when run in the shell; this tool starts them on the DSH machine with the media settings saved in DSH or supplied by the launch environment, in the Session's working directory. Pass the script's own arguments; production runs always use the bundled adapter config. Keys never appear in the arguments or the result. Run prepare/confirm/status/audit and every key-free script in the shell as usual.`,
    parameters: {
      script: { type: "string", required: true, enum: scripts.map((candidate) => candidate.id), description: "The bundled script to run." },
      args: { type: "array", required: true, items: { type: "string" }, description: "The script's own arguments, exactly as on its command line (project paths relative to the Session's working directory)." }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          script: { type: "string", required: true },
          exitCode: { type: "integer" },
          signal: { type: "string" },
          stdout: { type: "string", required: true },
          stderr: { type: "string", required: true },
          forwarded: { type: "array", required: true, items: { type: "string" } }
        }
      },
      render: (_args, value) => [{
        type: "text",
        text: [
          `${value.script} exited with ${value.exitCode === void 0 ? `signal ${value.signal ?? "unknown"}` : String(value.exitCode)}.`,
          `Media settings passed from DSH: ${value.forwarded.length === 0 ? "none set" : value.forwarded.join(", ")}.`,
          value.stdout === "" ? "" : `stdout:
${value.stdout}`,
          value.stderr === "" ? "" : `stderr:
${value.stderr}`
        ].filter((line) => line !== "").join("\n")
      }]
    },
    isConcurrencySafe: () => false,
    async execute(args, exec) {
      const cwd = exec.agent?.session.header.cwd;
      if (cwd === void 0) throw new ToolArgsError4(["The Session has no working directory."]);
      const script = scriptById(scripts, args.script);
      const hostEnv = env();
      const ctx = exec.agent?.ctx;
      const { names, mode } = settingsForRun(script, args.args);
      if (mode === "drama" && await projectAdapterConfig(ctx, hostEnv)) {
        throw new ToolArgsError4(["\u8BF7\u5728\u542F\u52A8 DSH \u524D\u663E\u5F0F\u8BBE\u7F6E OH_STORY_DRAMA_ADAPTER_CONFIG\uFF0C\u4E0D\u80FD\u7531\u9879\u76EE .env \u6307\u5B9A\u9002\u914D\u5668\u3002"]);
      }
      const video = script.id === "video-recap/tts.py" || script.id === "video-recap/transcribe.py";
      const windowsVideo = video && process.platform === "win32";
      const argsForScript = mediaRunArguments(script, args.args, hostEnv);
      const argv = windowsVideo ? windowsVideoArguments(argsForScript, cwd) : argsForScript;
      const runtime = subprocess();
      const python = await mediaPython(script.python, subprocessCommandOutput(runtime, cwd));
      if (!python.probe.ok || python.command === void 0) {
        throw new Error(`Python ${python.probe.minimum}+ was not found on the DSH machine (python3/python${process.platform === "win32" ? "/py" : ""}).`);
      }
      if (mode === "drama") {
        const config = await ensureDramaAdapterConfig(script.root(), { python: python.command, env: hostEnv });
        if (!config.ok || config.path !== argv.at(-1)) throw new Error("\u65E0\u6CD5\u786E\u8BA4\u77ED\u5267\u9002\u914D\u5668\u914D\u7F6E\u3002");
      }
      const credentials = await resolveMediaSettings(ctx, names, hostEnv, mode);
      const childEnv = await mediaChildEnv(ctx, hostEnv, credentials);
      try {
        const handle = runtime.spawn({
          argv: [python.command, ...video ? ["-I", "-B", "-c", VIDEO_ENTRY] : [], join5(script.root(), script.path), ...argv],
          cwd: windowsVideo ? script.root() : cwd,
          stdio: { stdin: "ignore", stdout: { maxBytes: OUTPUT_BYTES }, stderr: { maxBytes: OUTPUT_BYTES } },
          graceMs: GRACE_MS,
          signal: exec.signal,
          env: childEnv
        });
        const outcome = await handle.done;
        const stdout = handle.collected.stdout?.readFrom(0);
        const stderr = handle.collected.stderr?.readFrom(0);
        return {
          script: script.id,
          ...outcome.exitCode === null ? {} : { exitCode: outcome.exitCode },
          ...outcome.signal === null ? {} : { signal: outcome.signal },
          stdout: redactCredentials(tail(stdout?.text ?? "", stdout?.lossy ?? false), credentials),
          stderr: redactCredentials(tail(stderr?.text ?? "", stderr?.lossy ?? false), credentials),
          forwarded: Object.keys(credentials)
        };
      } catch {
        throw new Error("\u5A92\u4F53\u811A\u672C\u6267\u884C\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u672C\u673A\u8FD0\u884C\u73AF\u5883\u3002");
      }
    }
  });
}
function createMediaRunApproval() {
  return async (exec, next) => {
    if (exec.name !== OH_STORY_MEDIA_RUN_TOOL_NAME) return next();
    const decision = await next();
    if (decision.kind !== "allow") return decision;
    const session = exec.agent?.session;
    const mode = session === void 0 ? void 0 : exec.agent?.ctx.get("sandboxPolicy")?.resolve({ session }).mode;
    if (mode === "danger-full-access") return decision;
    const args = exec.arguments;
    const command = [typeof args?.script === "string" ? args.script : "?", ...Array.isArray(args?.args) ? args.args.map(String) : []].join(" ");
    return {
      kind: "ask",
      reason: `Run ${command} on the DSH machine with the creator's provider keys, outside the shell sandbox.`,
      displayReason: {
        en: `Run ${command} on this machine with your provider API keys (outside the shell sandbox).`,
        zh: `\u5728\u672C\u673A\u7528\u4F60\u7684\u4F9B\u5E94\u5546 API Key \u8FD0\u884C ${command}\uFF08\u4E0D\u7ECF\u8FC7 shell \u6C99\u7BB1\uFF09\u3002`
      }
    };
  };
}
function registerOhStoryMediaRunTool(context) {
  void context.inject(["subprocess"], (child) => {
    child.tools.register(createOhStoryMediaRunTool(() => child.subprocess));
    child.on("tools/pre-execute", createMediaRunApproval());
  });
}

// src/workspace-route.ts
import { createHash as createHash2, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { createReadStream } from "node:fs";
import { realpath as nodeRealpath, stat as nodeStat } from "node:fs/promises";
import { extname as extname2, isAbsolute as isAbsolute3, relative as relative3 } from "node:path";
import { Readable } from "node:stream";
import { FsError } from "@deepseek-ai/dsh-fs";
import { SessionId } from "@deepseek-ai/dsh-session";

// src/creative-paths.ts
var STORY_DIRECTORIES = ["\u6B63\u6587", "\u5927\u7EB2", "\u8BBE\u5B9A", "\u8FFD\u8E2A", "\u5BF9\u6807", "\u53C2\u8003\u8D44\u6599", "\u62C6\u6587\u5E93", "\u626B\u699C", "\u5C01\u9762"];
var DRAMA_DIRECTORIES = ["\u8F93\u5165", "\u9879\u76EE\u5F00\u53D1", "\u8BBE\u5B9A\u96C6", "\u5267\u96C6", "\u4EA4\u4ED8", "\u521B\u4F5C\u8005\u51B3\u7B56", "\u5BA1\u67E5"];
var GAME_DIRECTORY = "game-adaptations";
var VIDEO_DIRECTORY = "video-recaps";
var CREATIVE_DIRECTORIES = [VIDEO_DIRECTORY, GAME_DIRECTORY, ...STORY_DIRECTORIES, ...DRAMA_DIRECTORIES];
var SHORT_STORY_FILES = ["\u6B63\u6587.md", "\u8BBE\u5B9A.md", "\u5C0F\u8282\u5927\u7EB2.md"];
var SHORT_STORY_FILE_SET = new Set(SHORT_STORY_FILES);
var ROOT_FILES = /* @__PURE__ */ new Set(["short-drama.json", ...SHORT_STORY_FILES]);
var SKIPPED_SCAN_DIRECTORIES = /* @__PURE__ */ new Set([
  "node_modules",
  ".git",
  "dist",
  ".next",
  ".vite",
  "__pycache__"
]);
var STORY_DIRECTORY_SET = new Set(STORY_DIRECTORIES);
var DRAMA_DIRECTORY_SET = new Set(DRAMA_DIRECTORIES);
var CREATIVE_DIRECTORY_SET = new Set(CREATIVE_DIRECTORIES);
var EDITABLE_EXTENSIONS = /* @__PURE__ */ new Set([".md", ".txt", ".json", ".jsonl"]);
var GAME_EDITABLE_EXTENSIONS = /* @__PURE__ */ new Set([...EDITABLE_EXTENSIONS, ".html", ".css", ".js", ".mjs", ".cjs", ".ts", ".tsx", ".jsx"]);
var VIDEO_EDITABLE_EXTENSIONS = /* @__PURE__ */ new Set([...EDITABLE_EXTENSIONS, ".srt", ".ass"]);
var PUBLISH_ROOT_FILE_PATTERN = /^发布资料(?:-[^/]+)?\.md$/u;
var MAX_BOOK_PREFIX_DEPTH = 4;
function pathExtension(path) {
  const slash = path.lastIndexOf("/");
  const name2 = slash < 0 ? path : path.slice(slash + 1);
  const dot = name2.lastIndexOf(".");
  return dot <= 0 ? "" : name2.slice(dot).toLowerCase();
}
function isPublishRootFile(name2) {
  return !name2.includes("/") && PUBLISH_ROOT_FILE_PATTERN.test(name2);
}
function safeRelativePath(path) {
  return path !== "" && !path.startsWith("/") && !path.includes("\\") && !path.split("/").some((segment) => segment === "" || segment.startsWith("."));
}
function multiBookCreativeRoot(path) {
  const parts = path.split("/");
  if (parts.length < 2) return void 0;
  const maxPrefix = Math.min(MAX_BOOK_PREFIX_DEPTH, parts.length - 1);
  for (let bookDepth = 1; bookDepth <= maxPrefix; bookDepth += 1) {
    const prefix = parts.slice(0, bookDepth);
    if (prefix.some((segment) => segment === "" || SKIPPED_SCAN_DIRECTORIES.has(segment) || CREATIVE_DIRECTORY_SET.has(segment))) {
      return void 0;
    }
    const child = parts[bookDepth];
    if (parts.length >= bookDepth + 2 && STORY_DIRECTORY_SET.has(child)) {
      return `${prefix.join("/")}/${child}`;
    }
    if (parts.length === bookDepth + 1 && (SHORT_STORY_FILE_SET.has(child) || isPublishRootFile(child))) {
      return prefix.join("/");
    }
  }
  return void 0;
}
function isMultiBookStoryPath(path) {
  return multiBookCreativeRoot(path) !== void 0;
}
function isCreativeRootPath(path) {
  const root = path.split("/", 1)[0];
  return root !== void 0 && CREATIVE_DIRECTORY_SET.has(root) || ROOT_FILES.has(path) || isPublishRootFile(path) || isMultiBookStoryPath(path);
}
function creativeRootDirectory(path) {
  if (!safeRelativePath(path)) return void 0;
  if (ROOT_FILES.has(path) || isPublishRootFile(path)) return "";
  const parts = path.split("/");
  const first = parts[0];
  if (first !== void 0 && CREATIVE_DIRECTORY_SET.has(first)) return first;
  return multiBookCreativeRoot(path);
}
function editableCreativePath(path) {
  const extensions = path.startsWith(`${GAME_DIRECTORY}/`) ? GAME_EDITABLE_EXTENSIONS : path.startsWith(`${VIDEO_DIRECTORY}/`) ? VIDEO_EDITABLE_EXTENSIONS : EDITABLE_EXTENSIONS;
  return extensions.has(pathExtension(path));
}

// src/video-project.ts
import { basename as basename3, extname } from "node:path";

// src/video-narrative.ts
var MAX_SEGMENTS = 1e3;
var MAX_SOURCE_RANGES = 32;
var MAX_SECONDS = 24 * 60 * 60;
var MAX_TEXT = 2e4;
var EPSILON = 1e-3;
var ORIGINAL_AUDIO_OWNERS = /* @__PURE__ */ new Set(["original_dialogue", "action_sound", "ambience", "music"]);
function record(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? value : void 0;
}
function list(value) {
  return Array.isArray(value) ? value : void 0;
}
function finiteTime(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= MAX_SECONDS ? value : void 0;
}
function roundTime(value) {
  return Math.round(value * 1e4) / 1e4;
}
function shortText(value) {
  if (typeof value !== "string") return void 0;
  const valueTrimmed = value.trim();
  return valueTrimmed === "" ? void 0 : valueTrimmed.slice(0, MAX_TEXT);
}
function optionalId(value) {
  return shortText(value)?.slice(0, 256);
}
function range(startValue, endValue) {
  const start = finiteTime(startValue);
  const end = finiteTime(endValue);
  return start !== void 0 && end !== void 0 && end - start > EPSILON ? { start, end } : void 0;
}
function outputRange(value, allowSourceFallback) {
  return range(value.output_start, value.output_end) ?? (allowSourceFallback ? range(value.source_start, value.source_end) : void 0);
}
function validatedClipMap(value) {
  const clips = list(record(value)?.clips);
  if (clips === void 0 || clips.length === 0 || clips.length > MAX_SEGMENTS) return void 0;
  const normalized = [];
  for (const candidate of clips) {
    const item = record(candidate);
    const source = item === void 0 ? void 0 : range(item.source_start, item.source_end);
    const output = item === void 0 ? void 0 : range(item.output_start, item.output_end);
    if (item === void 0 || source === void 0 || output === void 0) return void 0;
    normalized.push({
      start: source.start,
      end: source.end,
      outputStart: output.start,
      outputEnd: output.end,
      sourceId: optionalId(item.source_id),
      sourcePath: shortText(item.source_path)
    });
  }
  normalized.sort((left, right) => left.outputStart - right.outputStart || left.outputEnd - right.outputEnd);
  if (normalized.some((clip, index) => index > 0 && clip.outputStart < normalized[index - 1].outputEnd - EPSILON)) return void 0;
  return normalized;
}
function mappedSourceRanges(output, clips) {
  const overlapping = clips.filter((clip) => clip.outputEnd > output.start + EPSILON && clip.outputStart < output.end - EPSILON);
  if (overlapping.length === 0 || overlapping.length > MAX_SOURCE_RANGES) return void 0;
  const mapped = [];
  let coveredUntil = output.start;
  for (const clip of overlapping) {
    const overlapStart = Math.max(output.start, clip.outputStart);
    const overlapEnd = Math.min(output.end, clip.outputEnd);
    if (overlapStart > coveredUntil + EPSILON) return void 0;
    const outputDuration = clip.outputEnd - clip.outputStart;
    const sourceDuration = clip.end - clip.start;
    const scale = sourceDuration / outputDuration;
    mapped.push({
      start: roundTime(clip.start + (overlapStart - clip.outputStart) * scale),
      end: roundTime(clip.start + (overlapEnd - clip.outputStart) * scale),
      sourceId: clip.sourceId,
      sourcePath: clip.sourcePath
    });
    coveredUntil = Math.max(coveredUntil, overlapEnd);
  }
  return coveredUntil >= output.end - EPSILON ? mapped : void 0;
}
function identityMode(value) {
  return value === "full" || value === "preserve";
}
function narrationSegments(value, clips, identity) {
  const raw = list(value);
  if (raw === void 0) return { segments: [], invalid: value !== void 0 };
  const segments = [];
  let invalid = raw.length > MAX_SEGMENTS;
  for (const [index, candidate] of raw.slice(0, MAX_SEGMENTS).entries()) {
    const item = record(candidate);
    const output = item === void 0 ? void 0 : range(item.start, item.end);
    const text2 = item === void 0 ? void 0 : shortText(item.narration);
    if (output === void 0 || text2 === void 0) {
      invalid = true;
      continue;
    }
    const mapped = identity ? [output] : clips === void 0 ? void 0 : mappedSourceRanges(output, clips);
    segments.push({
      id: `narration-${String(index + 1)}`,
      index,
      kind: "narration",
      text: text2,
      output,
      sourceRanges: mapped ?? [],
      sourceMapping: identity ? "identity" : mapped === void 0 ? "unavailable" : "validated-clips"
    });
  }
  return { segments, invalid };
}
function originalSegments(value, clips, identity) {
  const items = list(record(value)?.items);
  if (items === void 0) return { segments: [], invalid: value !== void 0 };
  const segments = [];
  let invalid = items.length > MAX_SEGMENTS;
  for (const [index, candidate] of items.slice(0, MAX_SEGMENTS).entries()) {
    const item = record(candidate);
    if (item === void 0) {
      invalid = true;
      continue;
    }
    const owner = shortText(item.audio_owner);
    if (owner === void 0 || !ORIGINAL_AUDIO_OWNERS.has(owner)) continue;
    const output = outputRange(item, identity);
    if (output === void 0) {
      invalid = true;
      continue;
    }
    const explicitSource = range(item.source_start, item.source_end);
    const mapped = explicitSource === void 0 ? identity ? [output] : clips === void 0 ? void 0 : mappedSourceRanges(output, clips) : [{ ...explicitSource, sourceId: optionalId(item.source_id), sourcePath: shortText(item.source_path) }];
    segments.push({
      id: `original-${String(index + 1)}`,
      kind: "original",
      text: shortText(item.original_audio_anchor),
      output,
      sourceRanges: mapped ?? [],
      sourceMapping: explicitSource !== void 0 ? "explicit-board" : identity ? "identity" : mapped === void 0 ? "unavailable" : "validated-clips",
      beatId: optionalId(item.beat_id),
      audioOwner: owner
    });
  }
  return { segments, invalid };
}
function creativeSummary(value) {
  const plan = record(value);
  const intent = record(plan?.director_intent);
  const chosen = optionalId(plan?.chosen_hypothesis);
  const hypotheses = list(plan?.hypotheses) ?? [];
  const hypothesis = hypotheses.map(record).find((item) => optionalId(item?.id) === chosen);
  return {
    viewerPromise: shortText(intent?.viewer_promise),
    pov: shortText(intent?.pov),
    dramaticQuestion: shortText(intent?.dramatic_question),
    emotionalStart: shortText(intent?.emotional_start),
    emotionalEnd: shortText(intent?.emotional_end),
    endingAftertaste: shortText(intent?.ending_aftertaste),
    spine: shortText(hypothesis?.spine)
  };
}
function isTimelineV3(value) {
  if (value === void 0) return false;
  if (value.schema_version === 3) return true;
  const video = list(value.video);
  if (video === void 0 || video.length === 0) return false;
  const first = record(video[0]);
  return first !== void 0 && typeof first.in === "number" && typeof first.out === "number";
}
function projectTimelineV3(timeline, resolveSourcePath, storyPlan) {
  const sources = record(timeline.sources);
  const rawVideo = list(timeline.video);
  const clips = [];
  const timelineClips = [];
  const originals = [];
  let timelineInvalid = rawVideo === void 0 || rawVideo.length > MAX_SEGMENTS;
  let cursor = 0;
  if (rawVideo !== void 0) {
    for (const [index, candidate] of rawVideo.slice(0, MAX_SEGMENTS).entries()) {
      const item = record(candidate);
      const sourceSpan = item === void 0 ? void 0 : range(item.in, item.out);
      if (item === void 0 || sourceSpan === void 0) {
        timelineInvalid = true;
        continue;
      }
      const clipId = optionalId(item.id) ?? `v${String(index + 1)}`;
      const sourceId = optionalId(item.source);
      const mappedRawPath = sourceId !== void 0 ? shortText(sources?.[sourceId]) ?? sourceId : void 0;
      const sourcePath = mappedRawPath !== void 0 ? resolveSourcePath?.(mappedRawPath) ?? mappedRawPath : void 0;
      const duration = sourceSpan.end - sourceSpan.start;
      const outputStart = roundTime(cursor);
      const outputEnd = roundTime(cursor + duration);
      cursor += duration;
      clips.push({
        id: clipId,
        start: sourceSpan.start,
        end: sourceSpan.end,
        outputStart,
        outputEnd,
        sourceId,
        sourcePath
      });
      timelineClips.push({
        id: clipId,
        sourceId,
        sourcePath,
        source: { start: sourceSpan.start, end: sourceSpan.end, sourceId, sourcePath },
        output: { start: outputStart, end: outputEnd }
      });
      const keepWindows = list(item.keep_windows);
      if (keepWindows !== void 0) {
        for (const windowCandidate of keepWindows) {
          const pair = list(windowCandidate);
          const rawStart = pair === void 0 ? void 0 : finiteTime(pair[0]);
          const rawEnd = pair === void 0 ? void 0 : finiteTime(pair[1]);
          if (rawStart === void 0 || rawEnd === void 0 || rawEnd - rawStart <= EPSILON) {
            timelineInvalid = true;
            continue;
          }
          const clampedStart = Math.max(sourceSpan.start, rawStart);
          const clampedEnd = Math.min(sourceSpan.end, rawEnd);
          if (clampedEnd - clampedStart <= EPSILON) continue;
          const outStart = roundTime(outputStart + (clampedStart - sourceSpan.start));
          const outEnd = roundTime(outputStart + (clampedEnd - sourceSpan.start));
          originals.push({
            id: `original-${String(originals.length + 1)}`,
            kind: "original",
            text: shortText(item.original_audio_anchor) ?? shortText(item.note),
            output: { start: outStart, end: outEnd },
            sourceRanges: [{ start: roundTime(clampedStart), end: roundTime(clampedEnd), sourceId, sourcePath }],
            sourceMapping: "timeline-v3",
            beatId: clipId,
            audioOwner: "original_dialogue"
          });
        }
      }
    }
  }
  const rawSubtitles = list(timeline.subtitles) ?? [];
  const parsedSubtitles = [];
  for (const candidate of rawSubtitles.slice(0, MAX_SEGMENTS)) {
    const item = record(candidate);
    const span = item === void 0 ? void 0 : range(item.start, item.end);
    const subtitleText = item === void 0 ? void 0 : shortText(item.text);
    if (span !== void 0 && subtitleText !== void 0) {
      parsedSubtitles.push({ start: span.start, end: span.end, text: subtitleText, style: shortText(item?.style) });
    }
  }
  const audio = record(timeline.audio);
  const rawNarration = list(audio?.narration);
  const narrations = [];
  let narrationInvalid = rawNarration !== void 0 && rawNarration.length > MAX_SEGMENTS;
  if (rawNarration !== void 0 && rawNarration.length > 0) {
    const slicedNarration = rawNarration.slice(0, MAX_SEGMENTS);
    for (const [index, candidate] of slicedNarration.entries()) {
      const item = record(candidate);
      const at = item === void 0 ? void 0 : finiteTime(item.at);
      const duration = item === void 0 ? void 0 : finiteTime(item.duration);
      const endExplicit = item === void 0 ? void 0 : finiteTime(item.end);
      const slotS = item === void 0 ? void 0 : finiteTime(item.slot_s);
      const text2 = item === void 0 ? void 0 : shortText(item.text) ?? shortText(item.spoken_text);
      let end;
      if (at !== void 0 && duration !== void 0 && duration > EPSILON) {
        end = roundTime(at + duration);
      } else if (at !== void 0 && endExplicit !== void 0 && endExplicit - at > EPSILON) {
        end = endExplicit;
      } else if (at !== void 0 && slotS !== void 0 && slotS > EPSILON) {
        end = roundTime(at + slotS);
      } else if (at !== void 0) {
        const matched = parsedSubtitles.find((sub) => Math.abs(sub.start - at) <= 0.05) ?? (text2 === void 0 ? void 0 : parsedSubtitles.find((sub) => sub.text === text2 && sub.start >= at - 0.1));
        if (matched !== void 0 && matched.end - at > EPSILON) {
          end = matched.end;
        } else if (text2 !== void 0 && item?.duration == null && item?.end == null) {
          const estimatedEnd = roundTime(at + Math.max(1, Math.min(12, Math.round(text2.length / 4.5 * 10) / 10)));
          const nextItem = record(slicedNarration[index + 1]);
          const nextAt = nextItem === void 0 ? void 0 : finiteTime(nextItem.at);
          if (nextAt !== void 0 && nextAt - at > EPSILON) {
            const slotEnd = nextAt - at > 0.2 ? roundTime(nextAt - 0.1) : nextAt;
            end = Math.min(slotEnd, estimatedEnd);
          } else if (cursor - at > EPSILON) {
            end = Math.min(roundTime(cursor), estimatedEnd);
          } else {
            end = estimatedEnd;
          }
        }
      }
      if (at === void 0 || end === void 0 || end - at <= EPSILON || text2 === void 0) {
        narrationInvalid = true;
        continue;
      }
      const output = { start: at, end };
      const mapped = clips.length > 0 ? mappedSourceRanges(output, clips) : void 0;
      narrations.push({
        id: optionalId(item?.id) ?? `narration-${String(index + 1)}`,
        index,
        kind: "narration",
        text: text2,
        output,
        sourceRanges: mapped ?? [],
        sourceMapping: mapped === void 0 ? "unavailable" : "timeline-v3"
      });
    }
  } else if (parsedSubtitles.length > 0) {
    const narrationSubs = parsedSubtitles.filter((sub) => sub.style === void 0 || sub.style === "narration");
    for (const [index, sub] of narrationSubs.entries()) {
      const output = { start: sub.start, end: sub.end };
      const mapped = clips.length > 0 ? mappedSourceRanges(output, clips) : void 0;
      narrations.push({
        id: `subtitle-${String(index + 1)}`,
        kind: "narration",
        text: sub.text,
        output,
        sourceRanges: mapped ?? [],
        sourceMapping: mapped === void 0 ? "unavailable" : "timeline-v3"
      });
    }
  }
  const segments = [...narrations, ...originals].sort((left, right) => left.output.start - right.output.start || left.output.end - right.output.end || left.kind.localeCompare(right.kind));
  const warnings = [];
  if (timelineInvalid) warnings.push("invalid-timeline");
  if (narrationInvalid) warnings.push("invalid-narration");
  const extentStarts = [
    ...segments.map((segment) => segment.output.start),
    ...timelineClips.map((clip) => clip.output.start)
  ];
  const extentEnds = [
    ...segments.map((segment) => segment.output.end),
    ...timelineClips.map((clip) => clip.output.end)
  ];
  const outputExtent = extentStarts.length === 0 ? void 0 : {
    start: Math.min(...extentStarts),
    end: Math.max(...extentEnds)
  };
  return {
    authoredClock: "output",
    segments,
    clips: timelineClips,
    creative: creativeSummary(storyPlan),
    facts: {
      narrationCount: narrations.length,
      originalCount: originals.length,
      mappedNarrationCount: narrations.filter((segment) => segment.sourceRanges.length > 0).length,
      outputExtent
    },
    warnings
  };
}
function projectVideoNarrative(input) {
  const timelineRecord = record(input.timeline);
  if (isTimelineV3(timelineRecord)) {
    return projectTimelineV3(timelineRecord, input.resolveSourcePath, input.storyPlan);
  }
  const validatedClips = validatedClipMap(input.validatedClips);
  const clips = input.editMode === "cut" ? validatedClips : void 0;
  const identity = identityMode(input.editMode);
  const narration = narrationSegments(input.narration, clips, identity);
  const original = originalSegments(input.visualAudioBoard, clips, identity);
  const segments = [...narration.segments, ...original.segments].sort((left, right) => left.output.start - right.output.start || left.output.end - right.output.end || left.kind.localeCompare(right.kind));
  const warnings = [];
  if (narration.invalid) warnings.push("invalid-narration");
  if (input.validatedClips !== void 0 && validatedClips === void 0) warnings.push("invalid-clip-map");
  if (original.invalid) warnings.push("invalid-original-audio-beat");
  const outputExtent = segments.length === 0 ? void 0 : {
    start: Math.min(...segments.map((segment) => segment.output.start)),
    end: Math.max(...segments.map((segment) => segment.output.end))
  };
  return {
    authoredClock: identity ? "source" : input.editMode === "cut" ? "output" : "unknown",
    segments,
    creative: creativeSummary(input.storyPlan),
    facts: {
      narrationCount: narration.segments.length,
      originalCount: original.segments.length,
      mappedNarrationCount: narration.segments.filter((segment) => segment.sourceRanges.length > 0).length,
      outputExtent
    },
    warnings
  };
}

// src/video-project.ts
var VIDEO_EXTENSIONS = /* @__PURE__ */ new Set([".mp4", ".mov", ".mkv", ".webm"]);
var SUBTITLE_EXTENSIONS = /* @__PURE__ */ new Set([".srt", ".ass"]);
var SKIPPED_DIRECTORIES = /* @__PURE__ */ new Set(["frames", "tts_segments", "asr_chunks", "chunks", "cache", "tmp", ".subtitle_measure"]);
var VISIBLE_TEXT_FILES = /* @__PURE__ */ new Set([
  "project.json",
  // Video Recap 0.8.0 creative Markdown workspace + timeline v3 + check.json v1 + video-reference
  "BRIEF.md",
  "MEDIA_NOTES.md",
  "EDIT_PLAN.md",
  "PROMO.md",
  "STORYBOARD.md",
  "SCRIPT.md",
  "REFERENCE_NOTES.md",
  "reference_metrics.json",
  "check.json",
  "probe.json",
  "transcript.json",
  "measure.json",
  "plan.json",
  // Legacy pre-0.8.0 artifacts (kept read-compatible for existing projects)
  "recap_run_manifest.json",
  "recap_phase.json",
  "agent_narration_brief.md",
  "recap_story_plan.json",
  "production_reference.json",
  "reference_measurements.json",
  "reference_breakdown.json",
  "visual_audio_board.json",
  "clip_plan.json",
  "clip_plan_validated.json",
  "narration.json",
  "narration_lint.json",
  "packaging_plan.json",
  "promo_copy.json",
  "sfx_plan.json",
  "original_subtitles.json",
  "tts_meta.json",
  "timeline.json",
  "assembly_manifest.json",
  "assembly_qc.json",
  "final_qc.json",
  "final_qc.md",
  "shot_review.json",
  "delivery_qc.json",
  "cut_delivery_qc.json",
  "recap_project.json",
  "resource_lock.json",
  "subtitles.srt",
  "subtitles.ass"
]);
var ARTIFACT_META = {
  "BRIEF.md": { label: "\u9700\u6C42\u4E0E\u753B\u5E45", kind: "plan" },
  "MEDIA_NOTES.md": { label: "\u7D20\u6750\u7B14\u8BB0", kind: "plan" },
  "EDIT_PLAN.md": { label: "\u526A\u8F91\u4E0E\u65C1\u767D\u65B9\u6848", kind: "script" },
  "PROMO.md": { label: "\u5BA3\u53D1\u6587\u6848", kind: "plan" },
  "STORYBOARD.md": { label: "\u5206\u955C\u811A\u672C", kind: "plan" },
  "SCRIPT.md": { label: "\u89E3\u8BF4\u811A\u672C", kind: "script" },
  "REFERENCE_NOTES.md": { label: "\u53C2\u8003\u7B14\u8BB0", kind: "plan" },
  "reference_metrics.json": { label: "\u53C2\u8003\u6307\u6807", kind: "quality" },
  "check.json": { label: "\u6210\u7247\u4F53\u68C0", kind: "quality" },
  "probe.json": { label: "\u5A92\u4F53\u63A2\u6D4B", kind: "manifest" },
  "transcript.json": { label: "\u539F\u58F0\u8F6C\u5199", kind: "subtitle" },
  "measure.json": { label: "\u914D\u97F3\u5B9E\u6D4B", kind: "quality" },
  "plan.json": { label: "\u914D\u955C\u62A5\u544A", kind: "quality" },
  "recap_run_manifest.json": { label: "\u8FD0\u884C\u6E05\u5355", kind: "manifest" },
  "recap_phase.json": { label: "\u9636\u6BB5\u8D26\u672C", kind: "manifest" },
  "agent_narration_brief.md": { label: "\u89E3\u8BF4 Brief", kind: "plan" },
  "recap_story_plan.json": { label: "\u6545\u4E8B\u65B9\u6848", kind: "plan" },
  "production_reference.json": { label: "\u5236\u4F5C\u53C2\u8003", kind: "plan" },
  "reference_measurements.json": { label: "\u53C2\u8003\u6D4B\u91CF", kind: "quality" },
  "reference_breakdown.json": { label: "\u53C2\u8003\u62C6\u89E3", kind: "plan" },
  "visual_audio_board.json": { label: "\u97F3\u753B\u65B9\u6848", kind: "plan" },
  "clip_plan.json": { label: "\u526A\u8F91\u8BA1\u5212", kind: "plan" },
  "clip_plan_validated.json": { label: "\u5DF2\u6821\u9A8C\u526A\u8F91\u8BA1\u5212", kind: "plan" },
  "narration.json": { label: "\u89E3\u8BF4\u8BCD", kind: "script" },
  "narration_lint.json": { label: "\u89E3\u8BF4\u8BCD\u6821\u9A8C", kind: "quality" },
  "packaging_plan.json": { label: "\u5305\u88C5\u65B9\u6848", kind: "plan" },
  "promo_copy.json": { label: "\u5BA3\u53D1\u6587\u6848", kind: "plan" },
  "sfx_plan.json": { label: "\u97F3\u6548\u65B9\u6848", kind: "plan" },
  "original_subtitles.json": { label: "\u539F\u58F0\u5B57\u5E55", kind: "subtitle" },
  "timeline.json": { label: "\u6210\u7247\u65F6\u95F4\u7EBF", kind: "plan" },
  "assembly_manifest.json": { label: "\u5408\u6210\u6E05\u5355", kind: "manifest" },
  "assembly_qc.json": { label: "\u5408\u6210\u8D28\u68C0", kind: "quality" },
  "final_qc.json": { label: "\u6700\u7EC8\u8D28\u68C0", kind: "quality" },
  "final_qc.md": { label: "\u6700\u7EC8\u8D28\u68C0\u62A5\u544A", kind: "quality" },
  "shot_review.json": { label: "\u955C\u5934\u590D\u6838", kind: "quality" },
  "delivery_qc.json": { label: "\u4EA4\u4ED8\u8D28\u68C0", kind: "quality" },
  "cut_delivery_qc.json": { label: "\u526A\u540E\u7247\u8D28\u68C0", kind: "quality" },
  "recap_project.json": { label: "\u9879\u76EE\u7ED1\u5B9A", kind: "manifest" },
  "resource_lock.json": { label: "\u8D44\u6E90\u9501\u5B9A", kind: "manifest" },
  "subtitles.srt": { label: "SRT \u5B57\u5E55", kind: "subtitle" },
  "subtitles.ass": { label: "ASS \u5B57\u5E55", kind: "subtitle" }
};
var CHECK_LABELS = {
  container_valid: "\u5BB9\u5668\u683C\u5F0F",
  decode_integrity: "\u89E3\u7801\u5B8C\u6574\u6027",
  geometry_and_cfr: "\u753B\u5E45\u4E0E\u5E27\u7387",
  av_sync: "\u97F3\u753B\u540C\u6B65",
  audio_health: "\u97F3\u9891\u54CD\u5EA6\u4E0E\u8FB9\u7F18",
  visual_health: "\u753B\u9762\u9ED1\u5C4F\u4E0E\u5B9A\u683C",
  subtitle_and_timing: "\u5B57\u5E55\u4E0E\u65C1\u767D\u65F6\u5E8F"
};
var REVIEW_HINT_LABELS = {
  black_span: "\u9ED1\u5C4F\u7247\u6BB5",
  freeze_span: "\u753B\u9762\u5B9A\u683C",
  dead_air: "\u957F\u65F6\u95F4\u9759\u97F3",
  near_silent_audio: "\u6574\u4F53\u97F3\u91CF\u8FC7\u4F4E",
  edge_speech_truncation: "\u5207\u70B9\u4EBA\u58F0\u622A\u65AD",
  narration_bed_audio_leak: "\u65C1\u767D\u5E95\u566A\u6B8B\u7559",
  flash_sliver: "\u6781\u77ED\u95EA\u5E27",
  rendered_flash: "\u6210\u7247\u5207\u70B9\u95EA\u5E27",
  rendered_cut_offset: "\u6210\u7247\u5207\u70B9\u504F\u79FB",
  residual_cut_bleed: "\u5207\u70B9\u6B8B\u5E27\u4E32\u5165",
  dark_head_frames: "\u7247\u5934\u504F\u6697\u5E27",
  dark_tail_frames: "\u7247\u5C3E\u504F\u6697\u5E27",
  unfocused_portrait_cover: "\u7AD6\u5C4F\u88C1\u5207\u672A\u8BBE\u7126\u70B9",
  same_source_framing_jump: "\u540C\u6E90\u955C\u5934\u666F\u522B\u8DF3\u53D8",
  promo_quote_mismatch: "\u5BA3\u53D1\u91D1\u53E5\u672A\u5BF9\u9F50",
  promo_timestamp_out_of_range: "\u5BA3\u53D1\u65F6\u95F4\u6233\u8D8A\u754C",
  subtitle_overlap: "\u5B57\u5E55\u91CD\u53E0",
  subtitle_exceeds_two_lines: "\u5B57\u5E55\u8D85\u8FC7\u4E24\u884C",
  narration_overlap: "\u65C1\u767D\u91CD\u53E0",
  subtitle_past_video_end: "\u5B57\u5E55\u8D85\u51FA\u7247\u5C3E",
  audio_qa_ready: "\u542C\u5BA1\u97F3\u9891\u5DF2\u5C31\u7EEA"
};
function videoProjectRoot(path) {
  const parts = path.split("/");
  const name2 = parts[1];
  if (parts[0] !== VIDEO_DIRECTORY || name2 === void 0 || name2 === "" || name2 === "." || name2 === ".." || name2.startsWith(".") || name2.includes("\\") || name2.length > 128) return void 0;
  return `${VIDEO_DIRECTORY}/${name2}`;
}
function skipVideoDirectory(path) {
  const parts = path.split("/");
  return parts[0] === VIDEO_DIRECTORY && parts.length >= 3 && SKIPPED_DIRECTORIES.has(parts.at(-1) ?? "");
}
function visibleVideoPath(path) {
  const root = videoProjectRoot(path);
  if (root === void 0 || path === root) return false;
  const name2 = basename3(path);
  const extension = extname(name2).toLocaleLowerCase();
  if (VISIBLE_TEXT_FILES.has(name2) || SUBTITLE_EXTENSIONS.has(extension)) return true;
  if (!VIDEO_EXTENSIONS.has(extension)) return false;
  return path.startsWith(`${root}/sources/`) || path.startsWith(`${root}/outputs/`) || path.startsWith(`${root}/work/out/`) || path.startsWith(`${root}/out/`) || name2 === "edited_source.mp4" || name2 === "preview.mp4" || name2 === "final.mp4" || /^recap_.+\.(?:mp4|mov|webm)$/iu.test(name2);
}
function record2(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? value : void 0;
}
function text(value) {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : void 0;
}
function finiteNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : void 0;
}
function markdownHeading(content) {
  if (content === void 0) return void 0;
  const line = content.split(/\r?\n/u).find((row) => /^#\s+/u.test(row));
  const cleaned = line?.replace(/^#\s+/u, "").trim();
  return cleaned === void 0 || cleaned === "" ? void 0 : cleaned;
}
function referencedMedia(files, value) {
  const raw = text(value)?.replaceAll("\\", "/");
  if (raw === void 0) return void 0;
  const normalized = raw.replace(/^(?:\.\.\/)+/u, "").replace(/^\.\//u, "");
  const direct = files.find(
    (file) => file.path === raw || file.path === normalized || raw.endsWith(`/${file.path}`) || file.path.endsWith(`/${normalized}`)
  );
  if (direct !== void 0) return direct;
  const name2 = raw.split("/").at(-1);
  const matching = files.filter((file) => file.path.split("/").at(-1) === name2);
  return matching.length === 1 ? matching[0] : void 0;
}
function previewAsset(file, role, label, editedKind) {
  return file.kind === "media" && file.mimeType?.startsWith("video/") === true ? {
    role,
    label,
    path: file.path,
    bytes: file.bytes,
    version: file.version,
    mimeType: file.mimeType,
    ...editedKind === void 0 ? {} : { editedKind }
  } : void 0;
}
function formatSec(value) {
  const rounded = Math.round(value * 10) / 10;
  return `${String(rounded)}s`;
}
function normalizeCheckStatus(value) {
  return value === "pass" || value === "warn" || value === "fail" || value === "skip" ? value : "skip";
}
function reviewHintMessage(code, hint, timestamp, endTimestamp) {
  const explicit = text(hint.detail);
  if (explicit !== void 0) return explicit;
  switch (code) {
    case "black_span":
      return timestamp !== void 0 && endTimestamp !== void 0 ? `${formatSec(timestamp)}\u2013${formatSec(endTimestamp)} \u68C0\u6D4B\u5230\u9ED1\u5C4F\uFF08${formatSec(finiteNumber(hint.duration) ?? endTimestamp - timestamp)}\uFF09` : "\u68C0\u6D4B\u5230\u9ED1\u5C4F\u7247\u6BB5";
    case "freeze_span":
      return timestamp !== void 0 && endTimestamp !== void 0 ? `${formatSec(timestamp)}\u2013${formatSec(endTimestamp)} \u68C0\u6D4B\u5230\u753B\u9762\u5B9A\u683C\uFF08${formatSec(finiteNumber(hint.duration) ?? endTimestamp - timestamp)}\uFF09` : "\u68C0\u6D4B\u5230\u753B\u9762\u5B9A\u683C";
    case "edge_speech_truncation": {
      const clipId = text(hint.clip_id);
      const edge = hint.edge === "out" ? "\u51FA\u70B9" : "\u5165\u70B9";
      return `${clipId ?? "\u955C\u5934"}${edge}\u7591\u4F3C\u5207\u5230\u4EBA\u58F0`;
    }
    case "narration_bed_audio_leak": {
      const clipId = text(hint.clip_id);
      const tail2 = finiteNumber(hint.tail_s);
      return `${clipId ?? "\u955C\u5934"}\u5728\u65C1\u767D\u7ED3\u675F\u540E\u4ECD\u6709\u539F\u58F0\u6B8B\u7559${tail2 === void 0 ? "" : `\uFF08${formatSec(tail2)}\uFF09`}`;
    }
    case "flash_sliver": {
      const clipId = text(hint.id) ?? text(hint.clip_id);
      const dur = finiteNumber(hint.duration_s);
      return `${clipId ?? "\u955C\u5934"}\u65F6\u957F\u8FC7\u77ED${dur === void 0 ? "" : `\uFF08${formatSec(dur)}\uFF09`}`;
    }
    default:
      return REVIEW_HINT_LABELS[code] ?? code;
  }
}
function parseVideoQualityCheck(value, options = {}) {
  const doc = record2(value);
  const rawChecks = record2(doc?.checks);
  if (doc === void 0 || rawChecks === void 0) return void 0;
  const clipMap = /* @__PURE__ */ new Map();
  for (const clip of options.clips ?? []) clipMap.set(clip.id, clip);
  const checks = [];
  for (const [key, entry] of Object.entries(rawChecks)) {
    const item = record2(entry);
    if (item === void 0) continue;
    checks.push({
      key,
      label: CHECK_LABELS[key] ?? key,
      status: normalizeCheckStatus(item.status),
      detail: text(item.detail) ?? ""
    });
  }
  if (checks.length === 0) return void 0;
  const checkStatusMap = new Map(checks.map((item) => [item.key, item.status]));
  const rawHints = Array.isArray(doc.review_hints) ? doc.review_hints : [];
  const reviewHints = [];
  for (const candidate of rawHints) {
    const hint = record2(candidate);
    if (hint === void 0) continue;
    const check = text(hint.check) ?? "general";
    const code = text(hint.code) ?? "warning";
    const clipId = text(hint.clip_id) ?? text(hint.id);
    const clip = clipId === void 0 ? void 0 : clipMap.get(clipId);
    let timestamp = finiteNumber(hint.start) ?? finiteNumber(hint.at) ?? finiteNumber(hint.video_end) ?? finiteNumber(hint.end);
    let endTimestamp = finiteNumber(hint.end);
    if (timestamp === void 0 && clip !== void 0) {
      timestamp = hint.edge === "out" ? clip.output.end : clip.output.start;
      endTimestamp ??= clip.output.end;
    }
    const severity = checkStatusMap.get(check) === "fail" ? "fail" : "warn";
    reviewHints.push({
      check,
      code,
      label: REVIEW_HINT_LABELS[code] ?? code,
      message: reviewHintMessage(code, hint, timestamp, endTimestamp),
      severity,
      timestamp,
      endTimestamp: endTimestamp !== void 0 && timestamp !== void 0 && endTimestamp > timestamp ? endTimestamp : void 0
    });
  }
  const failedCount = checks.filter((item) => item.status === "fail").length;
  const ok = doc.ok === false ? false : failedCount === 0;
  const hasWarn = reviewHints.length > 0 || checks.some((item) => item.status === "warn");
  const status = !ok ? "fail" : hasWarn ? "warn" : "pass";
  const summary = status === "fail" ? `\u7269\u7406\u4F53\u68C0\u672A\u901A\u8FC7\uFF08${String(Math.max(1, failedCount))} \u9879\u5931\u8D25\uFF09` : status === "warn" ? `\u7269\u7406\u4F53\u68C0\u901A\u8FC7\uFF0C${String(reviewHints.length > 0 ? reviewHints.length : checks.filter((item) => item.status === "warn").length)} \u6761\u5F85\u590D\u6838` : `${String(checks.filter((item) => item.status === "pass").length)} \u9879\u4F53\u68C0\u901A\u8FC7`;
  const rawMedia = text(doc.media);
  const resolvedMedia = rawMedia === void 0 ? void 0 : options.resolveMedia?.(rawMedia);
  const media = resolvedMedia?.path ?? rawMedia;
  const mediaRole = resolvedMedia?.role;
  return {
    ok,
    status,
    summary,
    checks,
    reviewHints,
    ...media === void 0 ? {} : { media },
    ...mediaRole === void 0 ? {} : { mediaRole },
    path: options.path,
    version: options.version
  };
}
function summarizeVideoProject(root, files, metadata = {}) {
  const id = root.slice(`${VIDEO_DIRECTORY}/`.length);
  const projectFiles = files.filter((file) => file.path.startsWith(`${root}/`));
  const project = record2(metadata.project);
  const manifest = record2(metadata.runManifest);
  const settings = record2(manifest?.settings);
  const assembly = record2(metadata.assembly);
  const timeline = record2(metadata.timeline);
  const timelineMeta = record2(timeline?.meta);
  const timelineSources = record2(timeline?.sources);
  const timelineVideo = Array.isArray(timeline?.video) ? timeline.video : void 0;
  const timelineOverlays = Array.isArray(timeline?.overlays) ? timeline.overlays : void 0;
  const isVideoMedia = (file) => file !== void 0 && file.kind === "media" && file.mimeType?.startsWith("video/") === true;
  const overlayPaths = /* @__PURE__ */ new Set();
  if (timelineOverlays !== void 0) {
    for (const candidate of timelineOverlays) {
      const overlay = record2(candidate);
      if (overlay === void 0) continue;
      for (const field of [overlay.source, overlay.file, overlay.path]) {
        const key = text(field);
        if (key === void 0) continue;
        const mapped = timelineSources !== void 0 && key in timelineSources ? timelineSources[key] : key;
        const resolved = referencedMedia(projectFiles, mapped) ?? referencedMedia(projectFiles, key);
        if (resolved !== void 0) overlayPaths.add(resolved.path);
      }
    }
  }
  let timelineFirstSource;
  if (timelineSources !== void 0 && timelineVideo !== void 0 && timelineVideo.length > 0) {
    const firstClip = record2(timelineVideo[0]);
    const firstKey = text(firstClip?.source);
    if (firstKey !== void 0) {
      const candidate = referencedMedia(projectFiles, timelineSources[firstKey]);
      if (isVideoMedia(candidate) && !overlayPaths.has(candidate.path)) {
        timelineFirstSource = candidate;
      }
    }
  }
  const manifestSource = referencedMedia(projectFiles, manifest?.source_video);
  const source = (isVideoMedia(manifestSource) && !overlayPaths.has(manifestSource.path) ? manifestSource : void 0) ?? timelineFirstSource ?? projectFiles.find((file) => isVideoMedia(file) && file.path.startsWith(`${root}/sources/`) && !overlayPaths.has(file.path));
  const previewFile = projectFiles.find((file) => isVideoMedia(file) && file.path.split("/").at(-1) === "preview.mp4");
  const legacyEditedFile = projectFiles.find((file) => isVideoMedia(file) && file.path.split("/").at(-1) === "edited_source.mp4");
  const edited = previewFile ?? legacyEditedFile;
  const editedKind = previewFile !== void 0 ? "preview" : legacyEditedFile !== void 0 ? "edited" : void 0;
  const finalCandidates = projectFiles.filter((file) => {
    const name2 = file.path.split("/").at(-1) ?? "";
    if (!isVideoMedia(file) || overlayPaths.has(file.path)) return false;
    if (name2 === "preview.mp4" || name2 === "edited_source.mp4") return false;
    return file.path.startsWith(`${root}/outputs/`) || file.path.startsWith(`${root}/work/out/`) || file.path.startsWith(`${root}/out/`) || name2 === "final.mp4" || /^recap_.+\.(?:mp4|mov|webm)$/iu.test(name2);
  });
  const assemblyFinal = referencedMedia(projectFiles, assembly?.final_output);
  const final = (isVideoMedia(assemblyFinal) && !overlayPaths.has(assemblyFinal.path) ? assemblyFinal : void 0) ?? finalCandidates.find((file) => file.path.split("/").at(-1) === "final.mp4") ?? finalCandidates.at(-1);
  const previews = [
    source === void 0 ? void 0 : previewAsset(source, "source", "\u539F\u7247"),
    edited === void 0 ? void 0 : previewAsset(edited, "edited", editedKind === "preview" ? "\u7C97\u526A\u9884\u89C8" : "\u526A\u540E\u7247", editedKind),
    final === void 0 ? void 0 : previewAsset(final, "final", "\u6700\u7EC8\u6210\u7247")
  ].filter((value) => value !== void 0);
  const names = new Set(projectFiles.map((file) => file.path.split("/").at(-1)));
  const cutMode = settings?.edit_mode === "cut" || names.has("clip_plan.json") || edited !== void 0;
  const narrated = (text(record2(manifest?.audio)?.mode) ?? "narration") === "narration";
  let state = "not-started";
  let stage = "source";
  let stageLabel = source === void 0 ? "\u7B49\u5F85\u5BFC\u5165\u89C6\u9891" : "\u53EF\u4EE5\u5F00\u59CB";
  let nextArtifact;
  if (final !== void 0) {
    state = "ready";
    stage = "complete";
    stageLabel = "\u6210\u7247\u5DF2\u5C31\u7EEA";
  } else if (names.has("tts_meta.json") || names.has("measure.json")) {
    state = "working";
    stage = "assemble";
    stageLabel = "\u6B63\u5728\u5408\u6210";
  } else if (names.has("timeline.json")) {
    state = "working";
    stage = "assemble";
    stageLabel = "\u5DF2\u5EFA\u65F6\u95F4\u7EBF";
  } else if (names.has("narration.json") || names.has("EDIT_PLAN.md")) {
    state = "working";
    stage = "voiceover";
    stageLabel = "\u914D\u97F3\u4E0E\u5408\u6210";
  } else if (names.has("BRIEF.md") || names.has("MEDIA_NOTES.md")) {
    state = "working";
    stage = "plan";
    stageLabel = "\u65B9\u6848\u4E0E\u9009\u955C";
  } else if (cutMode && edited !== void 0) {
    if (narrated) {
      state = "waiting";
      stage = "narration";
      stageLabel = "\u7B49\u5F85\u89E3\u8BF4\u8BCD";
      nextArtifact = "narration.json";
    } else {
      state = "working";
      stage = "assemble";
      stageLabel = "\u6B63\u5728\u5408\u6210";
    }
  } else if (cutMode && names.has("clip_plan.json")) {
    state = "working";
    stage = "cut";
    stageLabel = "\u6B63\u5728\u526A\u8F91";
  } else if (manifest !== void 0 && !cutMode && !narrated) {
    state = "working";
    stage = "assemble";
    stageLabel = "\u6B63\u5728\u5408\u6210";
  } else if (manifest !== void 0) {
    state = "waiting";
    stage = cutMode ? "clip-plan" : "narration";
    stageLabel = cutMode ? "\u7B49\u5F85\u526A\u8F91\u8BA1\u5212" : "\u7B49\u5F85\u89E3\u8BF4\u8BCD";
    nextArtifact = cutMode ? "clip_plan.json" : "narration.json";
  }
  const subtitlePathsByName = /* @__PURE__ */ new Map();
  for (const file of projectFiles) {
    const name2 = file.path.split("/").at(-1) ?? "";
    if (!SUBTITLE_EXTENSIONS.has(extname(name2).toLocaleLowerCase())) continue;
    subtitlePathsByName.set(name2, [...subtitlePathsByName.get(name2) ?? [], file.path]);
  }
  const subtitleName = (path, name2) => {
    const siblings = (subtitlePathsByName.get(name2) ?? []).filter((other) => other !== path);
    if (siblings.length === 0) return name2;
    const segments = path.split("/");
    for (let depth = 2; depth < segments.length; depth += 1) {
      const suffix = segments.slice(-depth).join("/");
      if (siblings.every((other) => other !== suffix && !other.endsWith(`/${suffix}`))) return suffix;
    }
    return path;
  };
  const artifacts = projectFiles.flatMap((file) => {
    const name2 = file.path.split("/").at(-1) ?? "";
    const meta = ARTIFACT_META[name2];
    if (meta !== void 0) return [{ ...meta, path: file.path, version: file.version }];
    const extension = extname(name2).toLocaleLowerCase();
    if (extension === ".srt") return [{ label: `SRT \u5B57\u5E55\uFF08${subtitleName(file.path, name2)}\uFF09`, kind: "subtitle", path: file.path, version: file.version }];
    if (extension === ".ass") return [{ label: `ASS \u5B57\u5E55\uFF08${subtitleName(file.path, name2)}\uFF09`, kind: "subtitle", path: file.path, version: file.version }];
    return [];
  }).sort((left, right) => left.path.localeCompare(right.path, "zh-Hans-CN"));
  const narrationFiles = projectFiles.filter((file) => file.path.split("/").at(-1) === "narration.json");
  const narrationFile = narrationFiles.length === 1 ? narrationFiles[0] : void 0;
  const timelineFiles = projectFiles.filter((file) => file.path.split("/").at(-1) === "timeline.json");
  const timelineFile = timelineFiles.length === 1 ? timelineFiles[0] : void 0;
  const checkFiles = projectFiles.filter((file) => file.path.split("/").at(-1) === "check.json");
  const checkFile = checkFiles.length === 1 ? checkFiles[0] : void 0;
  const narrative = metadata.timeline === void 0 && metadata.narration === void 0 && metadata.validatedClips === void 0 && metadata.visualAudioBoard === void 0 && metadata.storyPlan === void 0 ? void 0 : projectVideoNarrative({
    timeline: metadata.timeline,
    resolveSourcePath: (raw) => referencedMedia(projectFiles, raw)?.path ?? raw,
    narration: metadata.narration,
    validatedClips: metadata.validatedClips,
    visualAudioBoard: metadata.visualAudioBoard,
    storyPlan: metadata.storyPlan,
    editMode: cutMode ? "cut" : settings?.edit_mode
  });
  const qualityCheck = parseVideoQualityCheck(metadata.qualityCheck, {
    clips: narrative?.clips,
    path: checkFile?.path,
    version: checkFile?.version,
    resolveMedia: (raw) => {
      const matched = referencedMedia(projectFiles, raw);
      if (matched !== void 0) {
        if (final !== void 0 && matched.path === final.path) return { path: matched.path, role: "final" };
        if (edited !== void 0 && matched.path === edited.path) return { path: matched.path, role: "edited" };
        return { path: matched.path };
      }
      const normalized = raw.replaceAll("\\", "/");
      const name2 = normalized.split("/").at(-1);
      if (name2 === "preview.mp4" || name2 === "edited_source.mp4") return { path: raw, role: "edited" };
      if (name2 === "final.mp4") return { path: raw, role: "final" };
      return { path: raw };
    }
  });
  const title = text(project?.title) ?? markdownHeading(metadata.storyboard) ?? markdownHeading(metadata.script) ?? text(timelineMeta?.title) ?? markdownHeading(metadata.brief) ?? markdownHeading(metadata.editPlan) ?? id;
  return {
    id,
    root,
    title,
    state,
    stage,
    stageLabel,
    nextArtifact,
    editedKind,
    previews,
    artifacts,
    narrative,
    qualityCheck,
    narrationPath: narrationFile?.path,
    narrationVersion: narrationFile?.version,
    timelinePath: timelineFile?.path,
    timelineVersion: timelineFile?.version
  };
}

// src/workspace-request-trust.ts
function header(headers, name2) {
  if (headers instanceof Headers) return headers.get(name2) ?? void 0;
  const value = headers[name2];
  return typeof value === "string" ? value : void 0;
}
function hasUnsafeAuthorityChar(authority) {
  if (/[\s;,@'"/\\?#]/u.test(authority)) return true;
  for (let index = 0; index < authority.length; index += 1) {
    const code = authority.charCodeAt(index);
    if (code <= 32 || code === 127) return true;
  }
  return false;
}
function parseAuthority(authority, scheme = "http:") {
  if (authority === "" || hasUnsafeAuthorityChar(authority)) return void 0;
  try {
    const parsed = new URL(`${scheme}//${authority}`);
    if (parsed.username !== "" || parsed.password !== "" || parsed.pathname !== "/" || parsed.search !== "" || parsed.hash !== "" || parsed.hostname === "") {
      return void 0;
    }
    return parsed;
  } catch {
    return void 0;
  }
}
function canonicalAuthority(entry, url) {
  const other = url.protocol === "http:" ? "https:" : "http:";
  const port = url.port !== "" ? url.port : new URL(`${other}//${entry}`).port;
  return port === "" ? url.hostname : `${url.hostname}:${port}`;
}
function isLoopbackHostname(hostname) {
  if (hostname === "localhost" || hostname === "[::1]") return true;
  const parts = hostname.split(".");
  return parts.length === 4 && parts[0] === "127" && parts.every((part) => /^\d{1,3}$/u.test(part) && Number(part) <= 255);
}
function isSameAuthorityOrigin(origin, host) {
  let originUrl;
  try {
    originUrl = new URL(origin);
  } catch {
    return false;
  }
  const scheme = originUrl.protocol === "https:" ? "https:" : originUrl.protocol === "http:" ? "http:" : void 0;
  if (scheme === void 0) return false;
  const hostUrl = parseAuthority(host, scheme);
  return hostUrl !== void 0 && originUrl.host === hostUrl.host;
}
function normalizePreviewAuthority(authority, protocol = "http:") {
  if (authority === void 0) return void 0;
  const trimmed = authority.trim();
  if (trimmed === "") return void 0;
  const parsed = parseAuthority(trimmed, protocol);
  return parsed === void 0 ? void 0 : canonicalAuthority(trimmed, parsed);
}
function matchesBoundPreviewAuthority(incomingAuthority, boundAuthority, protocol = "http:") {
  const incoming = parseAuthority(incomingAuthority, protocol);
  const bound = parseAuthority(boundAuthority, protocol);
  if (incoming === void 0 || bound === void 0) return false;
  if (incoming.host === bound.host) return true;
  return isLoopbackHostname(incoming.hostname) && isLoopbackHostname(bound.hostname) && incoming.port === bound.port;
}
function isBoundPreviewAssetRequest(request, boundHost, protocol = "http:") {
  const authority = header(request.headers, "host");
  if (authority === void 0) return false;
  if (!matchesBoundPreviewAuthority(authority, boundHost, protocol)) return false;
  const origin = header(request.headers, "origin");
  if (origin === void 0 || origin === "null") return true;
  if (isSameAuthorityOrigin(origin, authority)) return true;
  try {
    const originUrl = new URL(origin);
    if (originUrl.protocol !== "http:" && originUrl.protocol !== "https:") return false;
    const hostUrl = parseAuthority(authority, originUrl.protocol);
    return hostUrl !== void 0 && isLoopbackHostname(hostUrl.hostname) && isLoopbackHostname(originUrl.hostname) && originUrl.port === hostUrl.port;
  } catch {
    return false;
  }
}
function isLoopbackAliasRequest(request, boundHost, protocol = "http:") {
  const authority = header(request.headers, "host");
  if (authority === void 0) return false;
  const incoming = parseAuthority(authority, protocol);
  const bound = parseAuthority(boundHost, protocol);
  return incoming !== void 0 && bound !== void 0 && incoming.host !== bound.host && matchesBoundPreviewAuthority(authority, boundHost, protocol);
}

// src/workspace-route.ts
var MEDIA_TYPES = /* @__PURE__ */ new Map([
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"],
  [".gif", "image/gif"],
  [".mp4", "video/mp4"],
  [".webm", "video/webm"],
  [".mov", "video/quicktime"],
  [".mkv", "video/x-matroska"],
  [".mp3", "audio/mpeg"],
  [".wav", "audio/wav"],
  [".m4a", "audio/mp4"],
  [".aac", "audio/aac"],
  [".flac", "audio/flac"]
]);
var MEDIA_MAX_BYTES = 256 * 1024 * 1024;
var FILE_LIMIT = 1e3;
var MAX_WALK_DEPTH = 20;
var PREVIEW_FILE_LIMIT = 32 * 1024 * 1024;
var PREVIEW_TOKEN_TTL_SECONDS = 24 * 3600;
var PREVIEW_TOKEN_BUCKET_SECONDS = 12 * 3600;
var WorkspaceHttpError = class extends Error {
  constructor(status, reason, message) {
    super(message);
    this.status = status;
    this.code = `oh-story/${reason}`;
  }
  status;
  code;
};
function errorBody(error) {
  return error === void 0 ? { code: "oh-story/internal", message: "Oh Story \u5DE5\u4F5C\u533A\u64CD\u4F5C\u5931\u8D25\u3002" } : { code: error.code, message: error.message };
}
function createPreviewTokenSecret() {
  return randomBytes(32);
}
function mintPreviewToken(secret, input, nowMs = Date.now()) {
  const boundHost = normalizePreviewAuthority(input.host);
  if (input.sessionId === "" || !gameRoot(input.root) || boundHost === void 0) {
    throw new WorkspaceHttpError(400, "preview-target-invalid", "\u6E38\u620F\u9884\u89C8\u6807\u8BC6\u65E0\u6548\u3002");
  }
  const nowSec = Math.floor(nowMs / 1e3);
  const exp = input.exp ?? (Math.floor(nowSec / PREVIEW_TOKEN_BUCKET_SECONDS) + 2) * PREVIEW_TOKEN_BUCKET_SECONDS;
  const claims = { s: input.sessionId, r: input.root, h: boundHost, exp };
  const payload = Buffer.from(JSON.stringify(claims), "utf8").toString("base64url");
  const signature = createHmac("sha256", secret).update(payload).digest().toString("base64url");
  return `${payload}.${signature}`;
}
function verifyPreviewToken(tokenValue, secret, nowMs = Date.now()) {
  const parts = tokenValue.split(".");
  if (parts.length !== 2) throw new WorkspaceHttpError(403, "preview-token-invalid", "\u6E38\u620F\u9884\u89C8\u4EE4\u724C\u65E0\u6548\u3002");
  const [payloadB64, sigB64] = parts;
  if (payloadB64 === void 0 || sigB64 === void 0 || !/^[A-Za-z0-9_-]+$/u.test(payloadB64) || !/^[A-Za-z0-9_-]+$/u.test(sigB64)) {
    throw new WorkspaceHttpError(403, "preview-token-invalid", "\u6E38\u620F\u9884\u89C8\u4EE4\u724C\u65E0\u6548\u3002");
  }
  const expected = createHmac("sha256", secret).update(payloadB64).digest();
  const actual = Buffer.from(sigB64, "base64url");
  if (actual.byteLength !== expected.byteLength || !timingSafeEqual(actual, expected)) {
    throw new WorkspaceHttpError(403, "preview-token-invalid", "\u6E38\u620F\u9884\u89C8\u4EE4\u724C\u7B7E\u540D\u65E0\u6548\u3002");
  }
  let parsed;
  try {
    parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
  } catch {
    throw new WorkspaceHttpError(403, "preview-token-invalid", "\u6E38\u620F\u9884\u89C8\u4EE4\u724C\u683C\u5F0F\u65E0\u6548\u3002");
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new WorkspaceHttpError(403, "preview-token-invalid", "\u6E38\u620F\u9884\u89C8\u4EE4\u724C\u683C\u5F0F\u65E0\u6548\u3002");
  }
  const record3 = parsed;
  const sessionId = record3.s;
  const root = record3.r;
  const host = record3.h;
  const exp = record3.exp;
  if (typeof sessionId !== "string" || sessionId === "" || typeof root !== "string" || !gameRoot(root) || typeof host !== "string" || normalizePreviewAuthority(host) === void 0 || typeof exp !== "number" || !Number.isSafeInteger(exp)) {
    throw new WorkspaceHttpError(403, "preview-token-invalid", "\u6E38\u620F\u9884\u89C8\u4EE4\u724C\u5185\u5BB9\u65E0\u6548\u3002");
  }
  if (exp * 1e3 <= nowMs) {
    throw new WorkspaceHttpError(401, "preview-token-expired", "\u6E38\u620F\u9884\u89C8\u4EE4\u724C\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u5237\u65B0\u5DE5\u4F5C\u533A\u3002");
  }
  if (exp - Math.floor(nowMs / 1e3) > PREVIEW_TOKEN_TTL_SECONDS * 2) {
    throw new WorkspaceHttpError(403, "preview-token-invalid", "\u6E38\u620F\u9884\u89C8\u4EE4\u724C\u6709\u6548\u671F\u5F02\u5E38\u3002");
  }
  return { sessionId, root, host, exp };
}
function cachedPreflight(probe) {
  let entry;
  return {
    read() {
      if (entry !== void 0 && entry.expires > Date.now()) return entry.result;
      const result = probe();
      entry = { expires: Date.now() + 3e4, result };
      void result.catch(() => {
        if (entry?.result === result) entry = void 0;
      });
      return result;
    },
    reset() {
      entry = void 0;
    }
  };
}
async function dramaPreflight(context) {
  const python = await mediaPython(DRAMA_PYTHON, hostCommandProbe(context.get("subprocess")));
  const adapterConfig = await projectAdapterConfig(context, process.env) ? { path: "OH_STORY_DRAMA_ADAPTER_CONFIG", generated: false, ok: false } : python.command === void 0 ? { ...dramaAdapterConfigPath(defaultDramaSkillRoot()), ok: false } : await ensureDramaAdapterConfig(defaultDramaSkillRoot(), { python: python.command });
  const { writable, states, readOnly } = await readMediaSettings(context, DRAMA_ADAPTER_CREDENTIALS);
  return { python: python.probe, adapterConfig, adapters: dramaAdapterStatuses(states), writable, ...readOnly ? { readOnly } : {}, settings: states };
}
async function commandExistsOnPath(name2, probeCommand, platform) {
  const locator = platform === "win32" ? "where" : "which";
  const output = await probeCommand(locator, [name2]);
  return output !== void 0 && output.trim() !== "";
}
async function isRegularFile(path) {
  return nodeStat(path).then((info) => info.isFile(), () => false);
}
async function probeVideoPreflight(options = {}) {
  const env = options.env ?? process.env;
  const platform = options.platform ?? process.platform;
  const probeCommand = options.probeCommand ?? hostCommandProbe(void 0);
  const checkFile = options.isFile ?? isRegularFile;
  const has = (name2) => commandExistsOnPath(name2, probeCommand, platform);
  const whisperModelPath = (env.WHISPER_MODEL_PATH ?? "").trim();
  const [
    pythonResult,
    ffmpegOutput,
    ffmpegFilters,
    ffprobeOutput,
    hasSay,
    hasEspeakNg,
    hasEspeak,
    hasWhisper,
    hasFasterWhisper,
    hasMlxWhisper,
    hasWhisperCli,
    whisperModelExists
  ] = await Promise.all([
    options.context ? mediaPython(VIDEO_PYTHON, probeCommand) : hostPython(VIDEO_PYTHON, probeCommand, platform),
    probeCommand("ffmpeg", ["-version"]),
    probeCommand("ffmpeg", ["-hide_banner", "-filters"]),
    probeCommand("ffprobe", ["-version"]),
    platform === "darwin" ? has("say") : Promise.resolve(false),
    has("espeak-ng"),
    has("espeak"),
    has("whisper"),
    has("faster-whisper"),
    has("mlx_whisper"),
    has("whisper-cli"),
    whisperModelPath !== "" ? checkFile(whisperModelPath) : Promise.resolve(false)
  ]);
  const localTtsEngine = hasSay ? "say" : hasEspeakNg ? "espeak-ng" : hasEspeak ? "espeak" : void 0;
  const whisperCliReady = hasWhisperCli && whisperModelExists;
  const localWhisperCli = hasWhisper ? "whisper" : hasFasterWhisper ? "faster-whisper" : hasMlxWhisper ? "mlx_whisper" : whisperCliReady ? "whisper-cli" : void 0;
  const { writable, states, readOnly } = await readMediaSettings(options.context, VIDEO_RECAP_SETTINGS, env);
  const configured = (name2) => states[name2]?.configured === true;
  const openaiApiKey = configured("OPENAI_API_KEY");
  const openaiAuto = openaiApiKey && configured("TTS_API_URL");
  return {
    python: pythonResult.probe,
    ffmpeg: { ok: ffmpegOutput !== void 0, subtitles: /\bsubtitles\b/u.test(ffmpegFilters ?? "") },
    ffprobe: { ok: ffprobeOutput !== void 0 },
    tts: {
      local: { ok: localTtsEngine !== void 0, engine: localTtsEngine },
      fish: (configured("FISH_API_KEY") || configured("FISH_AUDIO_API_KEY")) && (states.FISH_TTS_URL?.source === void 0 || configured("FISH_TTS_URL")),
      openai: openaiAuto,
      openaiApiKey,
      indexTts: configured("INDEX_TTS_ENDPOINT"),
      indexTtsVoice: configured("INDEX_TTS_VOICE")
    },
    asr: {
      localWhisper: { ok: localWhisperCli !== void 0, cli: localWhisperCli },
      remote: configured("ASR_API_URL") && configured("ASR_API_KEY")
    },
    writable,
    ...readOnly ? { readOnly } : {},
    settings: states,
    hostOnlyKeys: VIDEO_RECAP_SETTINGS.filter((name2) => configured(name2) && states[name2]?.secret)
  };
}
function createMediaPreflights(context) {
  const drama = cachedPreflight(() => dramaPreflight(context));
  const video = cachedPreflight(() => probeVideoPreflight({ context, probeCommand: hostCommandProbe(context.get("subprocess")) }));
  const reset = () => {
    drama.reset();
    video.reset();
  };
  context.on("credentials/reference-updated", (ref) => {
    if (MEDIA_SETTING_NAMES.includes(ref)) reset();
  });
  return { drama, video, reset };
}
async function updateMediaSetting(context, request, reset) {
  if (request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== "application/json") {
    throw new WorkspaceHttpError(415, "bad-request", "\u8BF7\u4F7F\u7528 JSON \u63D0\u4EA4\u5A92\u4F53\u914D\u7F6E\u3002");
  }
  const { action, name: name2, value } = await fetchJsonBody(request, 4096 * 6 + 1024);
  if (typeof name2 !== "string" || action !== "save" && action !== "remove") {
    throw new WorkspaceHttpError(400, "bad-request", "\u8BF7\u6307\u5B9A\u5A92\u4F53\u914D\u7F6E\u9879\u548C\u4FDD\u5B58\u6216\u79FB\u9664\u64CD\u4F5C\u3002");
  }
  try {
    if (action === "save") await saveMediaSetting(context, name2, value);
    else await removeMediaSetting(context, name2);
    reset();
    const { writable, states } = await readMediaSettings(context, [name2]);
    return jsonResponse(200, { writable, settings: states });
  } catch (error) {
    if (error instanceof MediaSettingError) throw error;
    throw new WorkspaceHttpError(500, "media-setting-failed", "\u65E0\u6CD5\u66F4\u65B0 DSH \u5A92\u4F53\u914D\u7F6E\uFF0C\u8BF7\u68C0\u67E5\u51ED\u636E\u5B58\u50A8\u3002");
  }
}
function send(response, status, value) {
  const body = `${JSON.stringify(value)}
`;
  response.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(body),
    "cache-control": "no-store",
    "x-content-type-options": "nosniff"
  });
  response.end(body);
}
function parseByteRange(value, size) {
  const match = value === void 0 ? null : /^bytes=(\d*)-(\d*)$/u.exec(value.trim());
  if (match === null) return void 0;
  const left = match[1] ?? "";
  const right = match[2] ?? "";
  if (left === "") {
    const suffix = Number(right);
    if (right === "" || !Number.isSafeInteger(suffix)) return void 0;
    return suffix === 0 || size <= 0 ? null : { start: Math.max(0, size - suffix), end: size - 1 };
  }
  const start = Number(left);
  const requestedEnd = right === "" ? Number.MAX_SAFE_INTEGER : Number(right);
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(requestedEnd) || requestedEnd < start) return void 0;
  return start >= size ? null : { start, end: Math.min(requestedEnd, size - 1) };
}
function mediaHeaders(mimeType, size, range2, extraHeaders = {}) {
  const start = range2?.start ?? 0;
  const end = range2?.end ?? size - 1;
  return {
    "content-type": mimeType,
    "content-length": Math.max(0, end - start + 1),
    "cache-control": "private, max-age=60",
    "accept-ranges": "bytes",
    ...range2 === void 0 ? {} : { "content-range": `bytes ${String(start)}-${String(end)}/${String(size)}` },
    "x-content-type-options": "nosniff",
    ...extraHeaders
  };
}
function stringifyHeaders(headers) {
  const out = {};
  for (const [key, value] of Object.entries(headers)) out[key] = String(value);
  return out;
}
function jsonResponse(status, value) {
  const body = `${JSON.stringify(value)}
`;
  return new Response(body, {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "content-length": String(Buffer.byteLength(body)),
      "cache-control": "no-store",
      "x-content-type-options": "nosniff"
    }
  });
}
function mediaBytesResponse(method, rangeHeader, bytes, mimeType, extraHeaders = {}) {
  const range2 = parseByteRange(rangeHeader, bytes.byteLength);
  if (range2 === null) {
    return new Response(null, {
      status: 416,
      headers: stringifyHeaders({ "content-range": `bytes */${String(bytes.byteLength)}`, "cache-control": "no-store", ...extraHeaders })
    });
  }
  const start = range2?.start ?? 0;
  const end = range2?.end ?? bytes.byteLength - 1;
  const body = bytes.subarray(start, end + 1);
  return new Response(method === "HEAD" ? null : new Uint8Array(body), {
    status: range2 === void 0 ? 200 : 206,
    headers: stringifyHeaders(mediaHeaders(mimeType, bytes.byteLength, range2, extraHeaders))
  });
}
async function hostWorkspaceFile(realm, target2, expectedSize) {
  const [root, path] = await Promise.all([
    nodeRealpath(realm.fs.processPath(realm.root)),
    nodeRealpath(realm.fs.processPath(target2))
  ]);
  const inside = relative3(root, path);
  if (inside === "" || inside.startsWith("..") || isAbsolute3(inside)) return void 0;
  const local = await nodeStat(path);
  return local.isFile() && local.size === expectedSize ? path : void 0;
}
async function workspaceMediaResponse(method, rangeHeader, realm, target2, info, mimeType, signal, extraHeaders = {}, maxBytes = MEDIA_MAX_BYTES) {
  const expectedSize = info.size;
  if (expectedSize !== void 0) {
    const range2 = parseByteRange(rangeHeader, expectedSize);
    if (range2 === null) {
      return new Response(null, {
        status: 416,
        headers: stringifyHeaders({ "content-range": `bytes */${String(expectedSize)}`, "cache-control": "no-store", ...extraHeaders })
      });
    }
    const processPath = await hostWorkspaceFile(realm, target2, expectedSize).catch(() => void 0);
    if (processPath !== void 0) {
      const headers = stringifyHeaders(mediaHeaders(mimeType, expectedSize, range2, extraHeaders));
      if (method === "HEAD") {
        return new Response(null, { status: range2 === void 0 ? 200 : 206, headers });
      }
      const stream = createReadStream(processPath, range2 === void 0 ? void 0 : { start: range2.start, end: range2.end });
      const onAbort = () => {
        stream.destroy();
      };
      if (signal.aborted) onAbort();
      else signal.addEventListener("abort", onAbort, { once: true });
      stream.once("close", () => {
        signal.removeEventListener("abort", onAbort);
      });
      return new Response(Readable.toWeb(stream), {
        status: range2 === void 0 ? 200 : 206,
        headers
      });
    }
    if (method === "HEAD") {
      return new Response(null, {
        status: range2 === void 0 ? 200 : 206,
        headers: stringifyHeaders(mediaHeaders(mimeType, expectedSize, range2, extraHeaders))
      });
    }
    if (range2 !== void 0 && typeof realm.fs.readByteRange === "function") {
      const length = range2.end - range2.start + 1;
      if (length > maxBytes) throw new WorkspaceHttpError(413, "too-large", "\u8FDC\u7A0B\u5A92\u4F53\u5206\u6BB5\u8D85\u8FC7\u5DE5\u4F5C\u53F0\u9884\u89C8\u5927\u5C0F\u9650\u5236\u3002");
      const rawChunk = await realm.fs.readByteRange(target2, { offset: range2.start, length }, signal);
      const chunk = rawChunk.byteLength > length ? rawChunk.subarray(0, length) : rawChunk;
      if (chunk.byteLength === 0) {
        return new Response(null, {
          status: 416,
          headers: stringifyHeaders({ "content-range": "bytes */*", "cache-control": "no-store", ...extraHeaders })
        });
      }
      const actualRange = { start: range2.start, end: range2.start + chunk.byteLength - 1 };
      const totalSize = chunk.byteLength < length ? actualRange.end + 1 : expectedSize;
      return new Response(new Uint8Array(chunk), {
        status: 206,
        headers: stringifyHeaders(mediaHeaders(mimeType, totalSize, actualRange, extraHeaders))
      });
    }
    if (expectedSize > maxBytes) throw new WorkspaceHttpError(413, "too-large", "\u8FDC\u7A0B\u5A92\u4F53\u8D85\u8FC7\u5DE5\u4F5C\u53F0\u56DE\u9000\u9884\u89C8\u5927\u5C0F\u9650\u5236\u3002");
  }
  return mediaBytesResponse(method, rangeHeader, await realm.fs.readBytes(target2, signal, maxBytes), mimeType, extraHeaders);
}
async function fetchJsonBody(request, maxBytes) {
  const declared = request.headers.get("content-length");
  if (declared !== null && Number(declared) > maxBytes) {
    throw new WorkspaceHttpError(413, "request-too-large", "\u8BF7\u6C42\u5185\u5BB9\u8FC7\u5927\u3002");
  }
  const chunks = [];
  let size = 0;
  if (request.body !== null) {
    const reader = request.body.getReader();
    try {
      for (let item = await reader.read(); !item.done; item = await reader.read()) {
        const value = Buffer.from(item.value);
        size += value.byteLength;
        if (size > maxBytes) {
          await reader.cancel().catch(() => void 0);
          throw new WorkspaceHttpError(413, "request-too-large", "\u8BF7\u6C42\u5185\u5BB9\u8FC7\u5927\u3002");
        }
        chunks.push(value);
      }
    } finally {
      reader.releaseLock();
    }
  }
  try {
    const value = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (typeof value !== "object" || value === null || Array.isArray(value)) throw new Error();
    return value;
  } catch {
    throw new WorkspaceHttpError(400, "bad-request", "\u8BF7\u6C42\u5FC5\u987B\u662F JSON \u5BF9\u8C61\u3002");
  }
}
async function writeFetchResponseToNode(request, response, fetchResponse, signal) {
  const headers = {};
  fetchResponse.headers.forEach((value, key) => {
    headers[key] = value;
  });
  response.writeHead(fetchResponse.status, headers);
  if (request.method === "HEAD" || fetchResponse.body === null) {
    await fetchResponse.body?.cancel().catch(() => void 0);
    response.end();
    return;
  }
  const reader = fetchResponse.body.getReader();
  const cancel = () => {
    void reader.cancel().catch(() => void 0);
  };
  if (signal.aborted) cancel();
  else signal.addEventListener("abort", cancel, { once: true });
  let cancelled = false;
  try {
    for (let item = await reader.read(); !item.done; item = await reader.read()) {
      if (signal.aborted || response.destroyed) {
        cancelled = true;
        break;
      }
      if (!response.write(Buffer.from(item.value)) && !response.destroyed && !signal.aborted) {
        await new Promise((accept) => {
          const done = () => {
            response.off("drain", done);
            response.off("close", done);
            accept();
          };
          response.once("drain", done);
          response.once("close", done);
        });
        if (signal.aborted || response.destroyed) {
          cancelled = true;
          break;
        }
      }
    }
  } finally {
    signal.removeEventListener("abort", cancel);
    if (cancelled || response.destroyed || signal.aborted) {
      await reader.cancel().catch(() => void 0);
    }
    reader.releaseLock();
  }
  if (!response.writableEnded && !response.destroyed) response.end();
}
function assertCreativePath(path, kind) {
  if (kind === "text" ? !editableCreativePath(path) : !MEDIA_TYPES.has(pathExtension(path))) {
    throw new WorkspaceHttpError(415, "unsupported-file", kind === "text" ? "\u5DE5\u4F5C\u53F0\u4E0D\u652F\u6301\u7F16\u8F91\u8BE5\u6587\u4EF6\u7C7B\u578B\u3002" : "\u76EE\u6807\u4E0D\u662F\u53D7\u652F\u6301\u7684\u77ED\u5267\u5A92\u4F53\u6587\u4EF6\u3002");
  }
  if (!safeRelativePath(path) || !isCreativeRootPath(path)) {
    throw new WorkspaceHttpError(403, "path-outside-workbench", "\u6587\u4EF6\u8DEF\u5F84\u4E0D\u5728\u521B\u4F5C\u5DE5\u4F5C\u53F0\u4E2D\u3002");
  }
}
function mediaMimeTypeForPath(path) {
  return MEDIA_TYPES.get(pathExtension(path));
}
function lookupFailure(error) {
  const code = typeof error === "object" && error !== null && error.isDSHRemoteError === true ? error.code : void 0;
  switch (code) {
    case "session/not-found":
      return new WorkspaceHttpError(404, "session-not-found", "DSH \u4F1A\u8BDD\u4E0D\u5B58\u5728\u3002");
    case "session/agent-busy":
      return new WorkspaceHttpError(409, "session-busy", "\u8BE5\u4F1A\u8BDD\u7531\u5B50 Agent \u5360\u7528\uFF0C\u4E0D\u5F00\u653E\u521B\u4F5C\u7F16\u8F91\u5668\u3002");
    case "session/writer-held":
      return new WorkspaceHttpError(409, "session-writer-held", "\u8BE5\u4F1A\u8BDD\u6B63\u7531\u53E6\u4E00\u4E2A DSH \u8FDB\u7A0B\u5199\u5165\u3002");
    default:
      return new WorkspaceHttpError(503, "session-unavailable", "DSH \u4F1A\u8BDD\u6682\u65F6\u65E0\u6CD5\u6253\u5F00\u3002");
  }
}
async function realmForAgent(rawId, agent, signal) {
  if (isChildSessionHeader(agent.session.header)) {
    throw new WorkspaceHttpError(403, "child-session", "\u5B50 Agent \u4F1A\u8BDD\u4E0D\u5F00\u653E\u521B\u4F5C\u7F16\u8F91\u5668\u3002");
  }
  const cwd = agent.session.header.cwd;
  if (cwd === void 0) throw new WorkspaceHttpError(409, "no-working-directory", "\u5F53\u524D DSH \u4F1A\u8BDD\u6CA1\u6709\u5DE5\u4F5C\u76EE\u5F55\u3002");
  const fs = agent.ctx.get("fs");
  const sandboxPolicy = agent.ctx.get("sandboxPolicy");
  if (fs === void 0 || sandboxPolicy === void 0) throw new WorkspaceHttpError(503, "filesystem-unavailable", "DSH \u6587\u4EF6\u7CFB\u7EDF\u5F53\u524D\u4E0D\u53EF\u7528\u3002");
  return { sessionId: rawId, agent, fs, sandboxPolicy, cwd, root: await fs.resolve(cwd, signal === void 0 ? void 0 : { signal }) };
}
async function workspaceRealmForSession(context, rawId, signal) {
  if (rawId === "") throw new WorkspaceHttpError(400, "bad-request", "\u7F3A\u5C11 DSH sessionId\u3002");
  const lookup = context.typert.lookups.get("agent");
  if (lookup === void 0) throw new WorkspaceHttpError(503, "session-lookup-unavailable", "DSH Agent lookup \u5F53\u524D\u4E0D\u53EF\u7528\u3002");
  let agent;
  try {
    agent = await lookup.resolve(SessionId(rawId));
  } catch (error) {
    throw lookupFailure(error);
  }
  if (agent === void 0) throw new WorkspaceHttpError(404, "session-not-found", "DSH \u4F1A\u8BDD\u4E0D\u5B58\u5728\u3002");
  return realmForAgent(rawId, agent, signal);
}
async function liveWorkspaceRealm(context, rawId, signal) {
  if (rawId === "") throw new WorkspaceHttpError(400, "bad-request", "\u7F3A\u5C11 DSH sessionId\u3002");
  const agent = context.get("agents")?.get(SessionId(rawId));
  if (agent === void 0) throw new WorkspaceHttpError(409, "session-not-live", "\u8BE5\u4F1A\u8BDD\u5F53\u524D\u672A\u6253\u5F00\uFF0C\u8BF7\u5728 DSH \u4E2D\u6253\u5F00\u5B83\u540E\u518D\u8BD5\u73A9\u3002");
  return realmForAgent(rawId, agent, signal);
}
async function workspaceRealm(context, url, signal) {
  const rawId = url.searchParams.get("sessionId");
  if (rawId === null) throw new WorkspaceHttpError(400, "bad-request", "\u7F3A\u5C11 DSH sessionId\u3002");
  return workspaceRealmForSession(context, rawId, signal);
}
async function assertNoSymlinkSegments(realm, relativePath, signal) {
  if (typeof realm.fs.lstat !== "function") return;
  const parts = relativePath.split("/");
  const prefixes = [];
  for (let index = 0; index < parts.length; index += 1) {
    prefixes.push(parts.slice(0, index + 1).join("/"));
  }
  const results = await Promise.all(prefixes.map((prefix) => realm.fs.lstat(prefix, { cwd: realm.cwd }, signal)));
  if (results.some((info) => info?.type === "symlink")) {
    throw new WorkspaceHttpError(403, "symlink-path", "\u5DE5\u4F5C\u53F0\u4E0D\u5141\u8BB8\u8BBF\u95EE\u7B26\u53F7\u94FE\u63A5\u8DEF\u5F84\u3002");
  }
}
async function creativeTarget(realm, path, kind = "text", signal) {
  assertCreativePath(path, kind);
  await assertNoSymlinkSegments(realm, path, signal);
  const creativeRootPath = creativeRootDirectory(path);
  if (creativeRootPath === void 0) throw new WorkspaceHttpError(403, "path-outside-workbench", "\u6587\u4EF6\u8DEF\u5F84\u4E0D\u5728\u521B\u4F5C\u5DE5\u4F5C\u53F0\u4E2D\u3002");
  const resolveOpts = signal === void 0 ? { cwd: realm.cwd } : { cwd: realm.cwd, signal };
  const [creativeRoot, target2] = await Promise.all([
    creativeRootPath === "" ? Promise.resolve(realm.root) : realm.fs.resolve(creativeRootPath, resolveOpts),
    realm.fs.resolve(path, resolveOpts)
  ]);
  if (!realm.fs.contains(realm.root, creativeRoot) || !realm.fs.contains(creativeRoot, target2)) {
    throw new WorkspaceHttpError(403, "path-outside-workbench", "\u6587\u4EF6\u8DEF\u5F84\u79BB\u5F00\u4E86\u521B\u4F5C\u5DE5\u4F5C\u53F0\u76EE\u5F55\u3002");
  }
  return target2;
}
function requireRegularFile(info) {
  if (info === void 0) throw new WorkspaceHttpError(404, "not-found", "\u6587\u4EF6\u4E0D\u5B58\u5728\u3002");
  if (info.type !== "file") throw new WorkspaceHttpError(415, "unsupported-file", "\u76EE\u6807\u4E0D\u662F\u53EF\u7F16\u8F91\u7684\u666E\u901A\u6587\u4EF6\u3002");
  return info;
}
async function readVersionedFile(fs, target2, maxBytes, signal) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const before = requireRegularFile(await fs.stat(target2, signal));
    if (before.size !== void 0 && before.size > maxBytes) throw new WorkspaceHttpError(413, "too-large", "\u6587\u4EF6\u8D85\u8FC7\u5DE5\u4F5C\u53F0\u5927\u5C0F\u9650\u5236\u3002");
    const bytes = await fs.readBytes(target2, signal, maxBytes);
    const after = requireRegularFile(await fs.stat(target2, signal));
    if (before.version !== after.version) continue;
    let content;
    try {
      content = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch {
      throw new WorkspaceHttpError(415, "unsupported-file", "\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684 UTF-8 \u6587\u672C\u3002");
    }
    return { content, bytes: bytes.byteLength, version: after.version };
  }
  throw new WorkspaceHttpError(409, "file-busy", "\u6587\u4EF6\u6B63\u5728\u88AB\u4FEE\u6539\uFF0C\u8BF7\u91CD\u8BD5\u3002");
}
async function isNovelBookDirectory(realm, bookTarget, signal) {
  const entries = await realm.fs.listDir(bookTarget, signal).catch(() => []);
  const dirs = new Set(entries.filter((entry) => entry.type === "directory").map((entry) => entry.name));
  const files = new Set(entries.filter((entry) => entry.type === "file").map((entry) => entry.name));
  if (dirs.has("\u6B63\u6587") || dirs.has("\u8FFD\u8E2A") || dirs.has("\u5927\u7EB2") || files.has("\u6B63\u6587.md")) return true;
  if (files.has("\u8BBE\u5B9A.md") && files.has("\u5C0F\u8282\u5927\u7EB2.md")) return true;
  if (dirs.has("\u8BBE\u5B9A")) {
    const settingTarget = entries.find((entry) => entry.type === "directory" && entry.name === "\u8BBE\u5B9A")?.target;
    if (settingTarget !== void 0) {
      const settingEntries = await realm.fs.listDir(settingTarget, signal).catch(() => []);
      if (settingEntries.some((entry) => entry.type === "file" && entry.name === "\u9898\u6750\u5B9A\u4F4D.md")) return true;
    }
  }
  return false;
}
async function listFiles(realm, signal) {
  const files = [];
  const seenFiles = /* @__PURE__ */ new Set();
  const visitedDirs = /* @__PURE__ */ new Set([realm.root.targetKey]);
  let truncated = false;
  const pushFile = (entry) => {
    if (seenFiles.has(entry.path)) return true;
    if (files.length >= FILE_LIMIT) {
      truncated = true;
      return false;
    }
    seenFiles.add(entry.path);
    files.push(entry);
    return true;
  };
  const walk = async (path, directory, depth) => {
    if (truncated || depth > MAX_WALK_DEPTH || visitedDirs.has(directory.targetKey)) return;
    visitedDirs.add(directory.targetKey);
    const entries = await realm.fs.listDir(directory, signal);
    for (const entry of entries) {
      if (truncated) return;
      if (entry.name.startsWith(".") || SKIPPED_SCAN_DIRECTORIES.has(entry.name) || !realm.fs.contains(realm.root, entry.target)) continue;
      const childPath = `${path}/${entry.name}`;
      if (entry.type === "directory") {
        if (!skipVideoDirectory(childPath)) await walk(childPath, entry.target, depth + 1);
      } else if (entry.type === "file" && (editableCreativePath(childPath) || MEDIA_TYPES.has(pathExtension(entry.name)))) {
        const info = entry.version === void 0 || entry.size === void 0 ? await realm.fs.stat(entry.target, signal) : void 0;
        const version = entry.version ?? info?.version;
        const mimeType = MEDIA_TYPES.get(pathExtension(entry.name));
        if (version !== void 0 && (!childPath.startsWith(`${VIDEO_DIRECTORY}/`) || visibleVideoPath(childPath))) {
          if (!pushFile({ path: childPath, bytes: entry.size ?? info?.size ?? 0, version, kind: mimeType === void 0 ? "text" : "media", mimeType })) {
            return;
          }
        }
      }
    }
  };
  const resolveOpts = signal === void 0 ? { cwd: realm.cwd } : { cwd: realm.cwd, signal };
  for (const directory of CREATIVE_DIRECTORIES) {
    if (truncated) break;
    const target2 = await realm.fs.resolve(directory, resolveOpts);
    if (!realm.fs.contains(realm.root, target2)) continue;
    const info = await realm.fs.stat(target2, signal);
    if (info?.type === "directory") await walk(directory, target2, 1);
  }
  const bookRoots = /* @__PURE__ */ new Set();
  const creativeDirSet = new Set(CREATIVE_DIRECTORIES);
  const activeBookRaw = await workspaceText(realm, ".active-book", 4096, signal).catch(() => void 0);
  const activeBookLine = activeBookRaw?.split(/\r?\n/u).map((line) => line.trim()).find((line) => line !== "");
  const activeBook = activeBookLine?.replaceAll("\\", "/").replace(/^(?:\.\/)+/u, "").replace(/\/+$/u, "");
  if (activeBook !== void 0 && activeBook !== "" && safeRelativePath(activeBook)) {
    const parts = activeBook.split("/");
    if (parts.length <= MAX_BOOK_PREFIX_DEPTH && !parts.some((segment) => SKIPPED_SCAN_DIRECTORIES.has(segment) || creativeDirSet.has(segment))) {
      bookRoots.add(activeBook);
    }
  }
  const rootEntries = await realm.fs.listDir(realm.root, signal).catch(() => []);
  for (const entry of rootEntries) {
    if (truncated) break;
    if (entry.name.startsWith(".") || SKIPPED_SCAN_DIRECTORIES.has(entry.name) || !realm.fs.contains(realm.root, entry.target)) continue;
    if (entry.type === "file" && isPublishRootFile(entry.name)) {
      const info = entry.version === void 0 || entry.size === void 0 ? await realm.fs.stat(entry.target, signal) : void 0;
      const version = entry.version ?? info?.version;
      if (version !== void 0) pushFile({ path: entry.name, bytes: entry.size ?? info?.size ?? 0, version, kind: "text" });
    } else if (entry.type === "directory" && !creativeDirSet.has(entry.name)) {
      if (bookRoots.has(entry.name) || await isNovelBookDirectory(realm, entry.target, signal)) {
        bookRoots.add(entry.name);
      }
    }
  }
  for (const book of [...bookRoots].sort((left, right) => left.localeCompare(right, "zh-Hans-CN"))) {
    if (truncated) break;
    const bookTarget = await realm.fs.resolve(book, resolveOpts).catch(() => void 0);
    if (bookTarget === void 0 || !realm.fs.contains(realm.root, bookTarget)) continue;
    const bookEntries = await realm.fs.listDir(bookTarget, signal).catch(() => []);
    const storyDirSet = new Set(STORY_DIRECTORIES);
    const shortFileSet = new Set(SHORT_STORY_FILES);
    for (const entry of bookEntries) {
      if (truncated) break;
      if (entry.name.startsWith(".") || SKIPPED_SCAN_DIRECTORIES.has(entry.name) || !realm.fs.contains(bookTarget, entry.target)) continue;
      const childPath = `${book}/${entry.name}`;
      if (entry.type === "directory" && storyDirSet.has(entry.name)) {
        await walk(childPath, entry.target, 2);
      } else if (entry.type === "file" && (shortFileSet.has(entry.name) || isPublishRootFile(entry.name))) {
        const info = entry.version === void 0 || entry.size === void 0 ? await realm.fs.stat(entry.target, signal) : void 0;
        const version = entry.version ?? info?.version;
        if (version !== void 0) pushFile({ path: childPath, bytes: entry.size ?? info?.size ?? 0, version, kind: "text" });
      }
    }
  }
  for (const path of ROOT_FILES) {
    if (truncated) break;
    const target2 = await creativeTarget(realm, path, "text", signal).catch(() => void 0);
    if (target2 === void 0) continue;
    const info = await realm.fs.stat(target2, signal);
    if (info?.type === "file") pushFile({ path, bytes: info.size ?? 0, version: info.version, kind: "text" });
  }
  return {
    files: files.sort((left, right) => left.path.localeCompare(right.path, "zh-Hans-CN")),
    truncated
  };
}
async function metadataError(realm, files, path, maxBytes, signal) {
  if (!files.some((file) => file.path === path)) return void 0;
  try {
    const target2 = await creativeTarget(realm, path, "text", signal);
    JSON.parse((await readVersionedFile(realm.fs, target2, maxBytes, signal)).content);
    return void 0;
  } catch (error) {
    return error instanceof SyntaxError ? `${path} \u4E0D\u662F\u6709\u6548\u7684 JSON\u3002` : `${path} \u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u3002`;
  }
}
function gameRoot(path) {
  const parts = path.split("/");
  const name2 = parts[1];
  return parts.length === 2 && parts[0] === GAME_DIRECTORY && name2 !== void 0 && name2 !== "" && name2 !== "." && name2 !== ".." && name2.length <= 128 && !name2.startsWith(".") && !name2.includes("\\");
}
async function workspaceText(realm, path, maxBytes, signal) {
  const target2 = await realm.fs.resolve(path, signal === void 0 ? { cwd: realm.cwd } : { cwd: realm.cwd, signal });
  if (!realm.fs.contains(realm.root, target2) || (await realm.fs.stat(target2, signal))?.type !== "file") return void 0;
  return (await readVersionedFile(realm.fs, target2, maxBytes, signal)).content;
}
async function previewDigest(realm, projectRoot, signal) {
  const appPath = `${projectRoot}/build/app`;
  const app = await realm.fs.resolve(appPath, signal === void 0 ? { cwd: realm.cwd } : { cwd: realm.cwd, signal });
  if (!realm.fs.contains(realm.root, app) || (await realm.fs.stat(app, signal))?.type !== "directory") return { ready: false, version: "missing" };
  const entries = [];
  const visited = /* @__PURE__ */ new Set();
  let ready = false;
  const visit = async (directory, path, depth) => {
    if (depth > MAX_WALK_DEPTH || visited.has(directory.targetKey)) return;
    visited.add(directory.targetKey);
    for (const entry of await realm.fs.listDir(directory, signal)) {
      if (entry.name.startsWith(".") || SKIPPED_SCAN_DIRECTORIES.has(entry.name) || !realm.fs.contains(app, entry.target)) continue;
      const childPath = path === "" ? entry.name : `${path}/${entry.name}`;
      if (entry.type === "directory") await visit(entry.target, childPath, depth + 1);
      else if (entry.type === "file") {
        const info = entry.version === void 0 ? await realm.fs.stat(entry.target, signal) : void 0;
        const version = entry.version ?? info?.version;
        if (version !== void 0) entries.push(`${childPath}\0${version}`);
        if (childPath === "index.html") ready = true;
      }
      if (entries.length >= 5e3) return;
    }
  };
  await visit(app, "", 0);
  return { ready, version: createHash2("sha256").update(entries.sort().join("\n")).digest("hex").slice(0, 16) };
}
function gameProjectTitle(content, fallback) {
  const heading = content?.split(/\r?\n/u).find((line) => /^#\s+/u.test(line));
  const title = heading?.replace(/^#\s+/u, "").replace(/^(?:PRODUCT[_ ]BRIEF|产品简报)/iu, "").replace(/^[\s·・:：|—–-]+/u, "").trim().replace(/^《([^《》]+)》$/u, "$1").trim();
  return title || fallback;
}
async function workspaceGameProjects(realm, files, maxBytes, previewSecret, requestHost, signal) {
  const roots = [...new Set(files.flatMap((file) => {
    const parts = file.path.split("/");
    return parts[0] === GAME_DIRECTORY && parts[1] !== void 0 ? [`${GAME_DIRECTORY}/${parts[1]}`] : [];
  }))].filter(gameRoot).sort();
  return Promise.all(roots.map(async (root) => {
    const id = root.slice(`${GAME_DIRECTORY}/`.length);
    const [brief, preview] = await Promise.all([
      workspaceText(realm, `${root}/PRODUCT_BRIEF.md`, maxBytes, signal).catch(() => void 0),
      previewDigest(realm, root, signal).catch(() => ({ ready: false, version: "unavailable" }))
    ]);
    return {
      id,
      root,
      title: gameProjectTitle(brief, id),
      previewReady: preview.ready,
      previewUrl: preview.ready && requestHost !== void 0 && normalizePreviewAuthority(requestHost) !== void 0 ? `/oh-story/game-preview/${mintPreviewToken(previewSecret, { sessionId: realm.sessionId, root, host: requestHost })}/index.html` : void 0,
      previewVersion: preview.version
    };
  }));
}
async function workspaceVideoProjects(realm, files, maxBytes, signal) {
  const roots = [...new Set(files.flatMap((file) => {
    const root = videoProjectRoot(file.path);
    return root === void 0 ? [] : [root];
  }))].sort((left, right) => left.localeCompare(right, "zh-Hans-CN"));
  return Promise.all(roots.map(async (root) => {
    const findPath = (name2) => {
      const matches = files.filter((file) => file.path.startsWith(`${root}/`) && file.path.split("/").at(-1) === name2);
      return matches.length === 1 ? matches[0]?.path : void 0;
    };
    const readTextFile = async (name2) => {
      const path = findPath(name2);
      if (path === void 0) return void 0;
      return workspaceText(realm, path, maxBytes, signal).catch(() => void 0);
    };
    const readJson = async (name2) => {
      const content = await readTextFile(name2);
      if (content === void 0) return void 0;
      try {
        return JSON.parse(content);
      } catch {
        return void 0;
      }
    };
    const [
      project,
      runManifest,
      assembly,
      narration,
      validatedClips,
      visualAudioBoard,
      storyPlan,
      timeline,
      qualityCheck,
      storyboard,
      script,
      brief,
      editPlan
    ] = await Promise.all([
      readJson("project.json"),
      readJson("recap_run_manifest.json"),
      readJson("assembly_manifest.json"),
      readJson("narration.json"),
      readJson("clip_plan_validated.json"),
      readJson("visual_audio_board.json"),
      readJson("recap_story_plan.json"),
      readJson("timeline.json"),
      readJson("check.json"),
      readTextFile("STORYBOARD.md"),
      readTextFile("SCRIPT.md"),
      readTextFile("BRIEF.md"),
      readTextFile("EDIT_PLAN.md")
    ]);
    return summarizeVideoProject(root, files, {
      project,
      runManifest,
      assembly,
      narration,
      validatedClips,
      visualAudioBoard,
      storyPlan,
      timeline,
      qualityCheck,
      storyboard,
      script,
      brief,
      editPlan
    });
  }));
}
function previewContentType(path) {
  switch (extname2(path).toLocaleLowerCase()) {
    case ".html":
    case ".htm":
      return "text/html; charset=utf-8";
    case ".css":
      return "text/css; charset=utf-8";
    case ".js":
    case ".mjs":
      return "text/javascript; charset=utf-8";
    case ".json":
      return "application/json; charset=utf-8";
    case ".webmanifest":
      return "application/manifest+json; charset=utf-8";
    case ".txt":
      return "text/plain; charset=utf-8";
    case ".xml":
      return "application/xml; charset=utf-8";
    case ".svg":
      return "image/svg+xml";
    case ".png":
      return "image/png";
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".webp":
      return "image/webp";
    case ".gif":
      return "image/gif";
    case ".ico":
      return "image/x-icon";
    case ".avif":
      return "image/avif";
    case ".woff":
      return "font/woff";
    case ".woff2":
      return "font/woff2";
    case ".ttf":
      return "font/ttf";
    case ".otf":
      return "font/otf";
    case ".wasm":
      return "application/wasm";
    case ".mp3":
      return "audio/mpeg";
    case ".ogg":
      return "audio/ogg";
    case ".wav":
      return "audio/wav";
    case ".m4a":
      return "audio/mp4";
    case ".aac":
      return "audio/aac";
    case ".flac":
      return "audio/flac";
    case ".mp4":
      return "video/mp4";
    case ".webm":
      return "video/webm";
    case ".mov":
      return "video/quicktime";
    case ".mkv":
      return "video/x-matroska";
    case ".glb":
      return "model/gltf-binary";
    case ".gltf":
      return "model/gltf+json";
    default:
      return "application/octet-stream";
  }
}
var GAME_PREVIEW_ERROR_BRIDGE = `<script>(function(){if(window.__ohStoryErrorBridge)return;window.__ohStoryErrorBridge=true;var post=function(m,f,l,c){try{if(window.parent&&window.parent!==window){window.parent.postMessage({type:"oh-story:game-preview-error",message:String(m||"Unknown error").slice(0,500),filename:typeof f==="string"?f.slice(0,300):undefined,lineno:typeof l==="number"&&isFinite(l)?l:undefined,colno:typeof c==="number"&&isFinite(c)?c:undefined},"*");}}catch(_){}};window.addEventListener("error",function(e){if(!e)return;var t=e.target;if(t&&t!==window&&(t.src||t.href)){post("Resource failed to load: "+(t.src||t.href),t.src||t.href);return;}post(e.message||(e.error&&e.error.message)||"Script error",e.filename,e.lineno,e.colno);},true);window.addEventListener("unhandledrejection",function(e){var r=e&&e.reason;post(r&&typeof r==="object"&&"message"in r?r.message:String(r||"Unhandled promise rejection"));});})();</script>`;
function injectGamePreviewErrorBridge(html) {
  if (html.includes("__ohStoryErrorBridge")) return html;
  const openHead = /<head(?:\s[^>]*)?>/iu.exec(html);
  if (openHead !== null) {
    const at = openHead.index + openHead[0].length;
    return `${html.slice(0, at)}${GAME_PREVIEW_ERROR_BRIDGE}${html.slice(at)}`;
  }
  const doctype = /^<!doctype[^>]*>\s*/iu.exec(html);
  if (doctype !== null) {
    return `${doctype[0]}${GAME_PREVIEW_ERROR_BRIDGE}${html.slice(doctype[0].length)}`;
  }
  return `${GAME_PREVIEW_ERROR_BRIDGE}${html}`;
}
function previewAssetSources(request, protocol = "http:") {
  const authority = normalizePreviewAuthority(request.headers.host, protocol);
  if (authority === void 0) return "'none'";
  const prefix = `${authority}/oh-story/game-preview/`;
  return `http://${prefix} https://${prefix}`;
}
function previewContentSecurityPolicy(assets, isolated) {
  return [
    `sandbox allow-scripts allow-forms allow-modals allow-downloads${isolated ? " allow-same-origin" : ""}`,
    "default-src 'none'",
    `script-src 'unsafe-inline' 'wasm-unsafe-eval' blob: ${assets}`,
    `style-src 'unsafe-inline' ${assets}`,
    `img-src data: blob: ${assets}`,
    `media-src data: blob: ${assets}`,
    `font-src data: ${assets}`,
    `connect-src ${assets}`,
    `worker-src blob: ${assets}`,
    `manifest-src ${assets}`,
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    // CSP host-sources cannot name an IPv6 literal: Chrome rejects `[::1]` with a console error
    // and ignores it, so listing it never admitted an IPv6 parent anyway.
    "frame-ancestors 'self' http://127.0.0.1:* http://localhost:* https://127.0.0.1:* https://localhost:*"
  ].join("; ");
}
function previewSecurityHeaders(request, isolated, protocol = "http:") {
  const assets = previewAssetSources(request, protocol);
  return {
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
    "cross-origin-resource-policy": "cross-origin",
    vary: "Origin",
    ...request.headers.origin === "null" ? { "access-control-allow-origin": "null" } : {},
    "content-security-policy": previewContentSecurityPolicy(assets, isolated)
  };
}
function parsePreviewTarget(pathname, previewSecret) {
  let segments;
  try {
    segments = pathname.split("/").slice(3).map((segment) => decodeURIComponent(segment));
  } catch {
    throw new WorkspaceHttpError(400, "preview-target-invalid", "\u6E38\u620F\u9884\u89C8\u5730\u5740\u65E0\u6548\u3002");
  }
  const signedToken = segments.shift();
  const path = segments.join("/") || "index.html";
  if (signedToken === void 0 || signedToken === "" || !safeRelativePath(path)) {
    throw new WorkspaceHttpError(400, "preview-target-invalid", "\u6E38\u620F\u9884\u89C8\u5730\u5740\u65E0\u6548\u3002");
  }
  const verified = verifyPreviewToken(signedToken, previewSecret);
  return { verified, path };
}
async function resolvePreviewAsset(context, parsed, signal) {
  const { verified, path } = parsed;
  const realm = await liveWorkspaceRealm(context, verified.sessionId, signal);
  const root = verified.root;
  const fullRelative = `${root}/build/app/${path}`;
  await assertNoSymlinkSegments(realm, fullRelative, signal);
  const resolveOpts = { cwd: realm.cwd, signal };
  const [appRoot, target2] = await Promise.all([
    realm.fs.resolve(`${root}/build/app`, resolveOpts),
    realm.fs.resolve(fullRelative, resolveOpts)
  ]);
  if (!realm.fs.contains(realm.root, appRoot) || !realm.fs.contains(appRoot, target2)) {
    throw new WorkspaceHttpError(403, "path-outside-workbench", "\u9884\u89C8\u8D44\u6E90\u79BB\u5F00\u4E86\u6E38\u620F\u76EE\u5F55\u3002");
  }
  const info = requireRegularFile(await realm.fs.stat(target2, signal));
  const mimeType = previewContentType(path);
  return { realm, target: target2, info, path, mimeType };
}
async function sendPreviewAsset(request, response, asset, signal, isolated, protocol = "http:") {
  const security = previewSecurityHeaders(request, isolated, protocol);
  if (asset.mimeType.startsWith("audio/") || asset.mimeType.startsWith("video/")) {
    const fetchResponse = await workspaceMediaResponse(
      request.method ?? "GET",
      typeof request.headers.range === "string" ? request.headers.range : void 0,
      asset.realm,
      asset.target,
      asset.info,
      asset.mimeType,
      signal,
      security,
      PREVIEW_FILE_LIMIT
    );
    await writeFetchResponseToNode(request, response, fetchResponse, signal);
    return;
  }
  if (asset.info.size !== void 0 && asset.info.size > PREVIEW_FILE_LIMIT) {
    throw new WorkspaceHttpError(413, "too-large", "\u9884\u89C8\u8D44\u6E90\u8FC7\u5927\u3002");
  }
  if (request.method === "HEAD" && !asset.mimeType.startsWith("text/html") && asset.info.size !== void 0) {
    response.writeHead(200, {
      "content-type": asset.mimeType,
      "content-length": asset.info.size,
      ...security
    });
    response.end();
    return;
  }
  const rawBytes = await asset.realm.fs.readBytes(asset.target, signal, PREVIEW_FILE_LIMIT);
  let body = rawBytes;
  if (asset.mimeType.startsWith("text/html")) {
    try {
      const decoded = new TextDecoder("utf-8", { fatal: true }).decode(rawBytes);
      body = Buffer.from(injectGamePreviewErrorBridge(decoded), "utf8");
    } catch {
      body = rawBytes;
    }
  }
  response.writeHead(200, {
    "content-type": asset.mimeType,
    "content-length": body.byteLength,
    ...security
  });
  response.end(request.method === "HEAD" ? void 0 : body);
}
function mapFsError(error) {
  if (!(error instanceof FsError)) return void 0;
  switch (error.code) {
    case "FS_NOT_FOUND":
      return new WorkspaceHttpError(404, "not-found", "\u6587\u4EF6\u4E0D\u5B58\u5728\u3002");
    case "FS_TOO_LARGE":
      return new WorkspaceHttpError(413, "too-large", "\u6587\u4EF6\u8D85\u8FC7\u5DE5\u4F5C\u53F0\u5927\u5C0F\u9650\u5236\u3002");
    case "FS_NOT_TEXT":
    case "FS_NOT_REGULAR_FILE":
      return new WorkspaceHttpError(415, "unsupported-file", "\u76EE\u6807\u4E0D\u662F\u53EF\u7F16\u8F91\u7684\u6587\u672C\u6587\u4EF6\u3002");
    case "FS_PERMISSION_DENIED":
    case "FS_SANDBOX_DENIED":
      return new WorkspaceHttpError(403, "permission-denied", "\u5F53\u524D DSH \u6743\u9650\u4E0D\u5141\u8BB8\u4FEE\u6539\u8BE5\u6587\u4EF6\u3002");
    case "FS_STALE_VERSION":
    case "FS_NOT_OBSERVED":
      return new WorkspaceHttpError(412, "stale-version", "\u6587\u4EF6\u5DF2\u5728\u78C1\u76D8\u4E0A\u66F4\u65B0\u3002\u8BF7\u5904\u7406\u51B2\u7A81\u540E\u518D\u4FDD\u5B58\u3002");
    case "FS_ABORTED":
      return new WorkspaceHttpError(409, "aborted", "\u6587\u4EF6\u64CD\u4F5C\u5DF2\u53D6\u6D88\u3002");
    default:
      return new WorkspaceHttpError(500, "filesystem-failed", "DSH \u6587\u4EF6\u7CFB\u7EDF\u64CD\u4F5C\u5931\u8D25\u3002");
  }
}
function errorToFetchResponse(context, error) {
  const mapped = error instanceof MediaSettingError ? new WorkspaceHttpError(error.status, error.code, error.message) : error instanceof WorkspaceHttpError ? error : mapFsError(error);
  if (mapped === void 0) context.logger("oh-story").error("workspace route failed", error);
  return jsonResponse(mapped?.status ?? 500, errorBody(mapped));
}
async function handleApiFetch(context, preflights, routeName, request, options, previewSecret) {
  const signal = request.signal;
  const url = new URL(request.url);
  try {
    if (routeName === "config" && request.method === "GET") {
      return jsonResponse(200, { welcomeGuide: options.welcomeGuide?.() ?? true });
    }
    if (routeName === "workspace" && request.method === "GET") {
      const realm = await workspaceRealm(context, url, signal);
      const { files, truncated } = await listFiles(realm, signal);
      const trackingPaths = files.map((file) => file.path).filter((path) => path === "\u8FFD\u8E2A/_tracking-state.json" || path.endsWith("/\u8FFD\u8E2A/_tracking-state.json"));
      const requestHost = request.headers.get("host") ?? void 0;
      const [trackingErrors, dramaError, games, videos] = await Promise.all([
        Promise.all(trackingPaths.map((path) => metadataError(realm, files, path, options.maxBytes, signal))),
        metadataError(realm, files, "short-drama.json", options.maxBytes, signal),
        workspaceGameProjects(realm, files, options.maxBytes, previewSecret, requestHost, signal),
        workspaceVideoProjects(realm, files, options.maxBytes, signal)
      ]);
      const metadataErrors = [...trackingErrors, dramaError].filter((value) => value !== void 0);
      const payload = {
        cwd: realm.cwd,
        files,
        truncated,
        games,
        videos,
        metadataErrors,
        welcomeGuide: options.welcomeGuide?.() ?? true
      };
      return jsonResponse(200, payload);
    }
    if (routeName === "skill-shadows" && request.method === "GET") {
      const realm = await workspaceRealm(context, url, signal);
      const report = await options.skillShadows?.(realm.agent, realm.cwd, signal) ?? { shadows: [], complete: true };
      return jsonResponse(200, report);
    }
    if (routeName === "media-settings" && request.method === "POST") {
      return await updateMediaSetting(context, request, preflights.reset);
    }
    if (routeName === "video-preflight" && request.method === "GET") {
      return jsonResponse(200, await preflights.video.read());
    }
    if (routeName === "drama-preflight" && request.method === "GET") {
      return jsonResponse(200, await preflights.drama.read());
    }
    if (routeName === "file" && request.method === "GET") {
      const realm = await workspaceRealm(context, url, signal);
      const path = url.searchParams.get("path");
      if (path === null) throw new WorkspaceHttpError(400, "bad-request", "\u7F3A\u5C11\u6587\u4EF6\u8DEF\u5F84\u3002");
      const file = await readVersionedFile(realm.fs, await creativeTarget(realm, path, "text", signal), options.maxBytes, signal);
      return jsonResponse(200, { path, ...file });
    }
    if (routeName === "media" && (request.method === "GET" || request.method === "HEAD")) {
      const realm = await workspaceRealm(context, url, signal);
      const path = url.searchParams.get("path");
      if (path === null) throw new WorkspaceHttpError(400, "bad-request", "\u7F3A\u5C11\u5A92\u4F53\u6587\u4EF6\u8DEF\u5F84\u3002");
      const target2 = await creativeTarget(realm, path, "media", signal);
      const info = requireRegularFile(await realm.fs.stat(target2, signal));
      return await workspaceMediaResponse(
        request.method,
        request.headers.get("range") ?? void 0,
        realm,
        target2,
        info,
        mediaMimeTypeForPath(path),
        signal
      );
    }
    if (routeName === "file" && (request.method === "PUT" || request.method === "POST")) {
      const realm = await workspaceRealm(context, url, signal);
      const path = url.searchParams.get("path");
      if (path === null) throw new WorkspaceHttpError(400, "bad-request", "\u7F3A\u5C11\u6587\u4EF6\u8DEF\u5F84\u3002");
      const input = await fetchJsonBody(request, options.maxBytes * 6 + 1024);
      if (typeof input.content !== "string") throw new WorkspaceHttpError(400, "bad-request", "content \u5FC5\u987B\u662F\u5B57\u7B26\u4E32\u3002");
      if (typeof input.baseVersion !== "string" || input.baseVersion === "") throw new WorkspaceHttpError(400, "bad-request", "baseVersion \u5FC5\u987B\u662F\u6709\u6548\u7248\u672C\u3002");
      if (Buffer.byteLength(input.content) > options.maxBytes) throw new WorkspaceHttpError(413, "too-large", "\u6587\u4EF6\u8D85\u8FC7\u5DE5\u4F5C\u53F0\u5927\u5C0F\u9650\u5236\u3002");
      const outcome = await realm.fs.writeText(
        await creativeTarget(realm, path, "text", signal),
        input.content,
        { kind: "replaceIfVersion", version: input.baseVersion },
        signal,
        realm.sandboxPolicy.resolve({ session: realm.agent.session })
      );
      return jsonResponse(200, { path, content: outcome.after, bytes: Buffer.byteLength(outcome.after), version: outcome.version });
    }
    return jsonResponse(404, errorBody(new WorkspaceHttpError(404, "route-not-found", "Oh Story \u8DEF\u7531\u4E0D\u5B58\u5728\u3002")));
  } catch (error) {
    return errorToFetchResponse(context, error);
  }
}
async function handleGamePreview(context, request, response, previewSecret) {
  const abortController = new AbortController();
  response.once("close", () => {
    if (!response.writableEnded) abortController.abort();
  });
  const { signal } = abortController;
  try {
    const url = new URL(request.url ?? "/", "http://127.0.0.1");
    if (!url.pathname.startsWith("/oh-story/game-preview/")) {
      send(response, 404, errorBody(new WorkspaceHttpError(404, "route-not-found", "Oh Story \u8DEF\u7531\u4E0D\u5B58\u5728\u3002")));
      return;
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      send(response, 405, errorBody(new WorkspaceHttpError(405, "method-not-allowed", "\u6E38\u620F\u9884\u89C8\u53EA\u63A5\u53D7 GET \u4E0E HEAD\u3002")));
      return;
    }
    const parsed = parsePreviewTarget(url.pathname, previewSecret);
    const { protocol } = context.webServer;
    if (!isBoundPreviewAssetRequest(request, parsed.verified.host, protocol)) {
      throw new WorkspaceHttpError(403, "untrusted-origin", "\u8BF7\u6C42\u6765\u6E90\u4E0D\u53D7\u4FE1\u4EFB\u3002");
    }
    const asset = await resolvePreviewAsset(context, parsed, signal);
    await sendPreviewAsset(request, response, asset, signal, isLoopbackAliasRequest(request, parsed.verified.host, protocol), protocol);
  } catch (error) {
    if (response.writableEnded || response.destroyed) return;
    const mapped = error instanceof WorkspaceHttpError ? error : mapFsError(error);
    if (mapped === void 0) context.logger("oh-story").error("game preview route failed", error);
    send(response, mapped?.status ?? 500, errorBody(mapped));
  }
}
function buildConnectionFetchRoutes(context, options, previewSecret) {
  const preflights = createMediaPreflights(context);
  return [
    {
      path: "/api/oh-story/config",
      methods: ["GET"],
      requestBody: "buffered",
      fetch: (request) => handleApiFetch(context, preflights, "config", request, options, previewSecret)
    },
    {
      path: "/api/oh-story/workspace",
      methods: ["GET"],
      requestBody: "buffered",
      fetch: (request) => handleApiFetch(context, preflights, "workspace", request, options, previewSecret)
    },
    {
      path: "/api/oh-story/file",
      methods: ["GET", "POST"],
      requestBody: "buffered",
      fetch: (request) => handleApiFetch(context, preflights, "file", request, options, previewSecret)
    },
    {
      path: "/api/oh-story/media",
      methods: ["GET", "HEAD"],
      requestBody: "buffered",
      fetch: (request) => handleApiFetch(context, preflights, "media", request, options, previewSecret)
    },
    {
      path: "/api/oh-story/media-settings",
      methods: ["POST"],
      requestBody: "buffered",
      fetch: (request) => handleApiFetch(context, preflights, "media-settings", request, options, previewSecret)
    },
    {
      path: "/api/oh-story/drama-preflight",
      methods: ["GET"],
      requestBody: "buffered",
      fetch: (request) => handleApiFetch(context, preflights, "drama-preflight", request, options, previewSecret)
    },
    {
      path: "/api/oh-story/skill-shadows",
      methods: ["GET"],
      requestBody: "buffered",
      fetch: (request) => handleApiFetch(context, preflights, "skill-shadows", request, options, previewSecret)
    },
    {
      path: "/api/oh-story/video-preflight",
      methods: ["GET"],
      requestBody: "buffered",
      fetch: (request) => handleApiFetch(context, preflights, "video-preflight", request, options, previewSecret)
    }
  ];
}
function registerWorkspaceRoute(context, options) {
  const previewSecret = options.previewTokenSecret ?? createPreviewTokenSecret();
  const fetchRoutes = buildConnectionFetchRoutes(context, options, previewSecret);
  void context.inject(["connection"], (connCtx) => {
    connCtx.effect(() => {
      const disposers = fetchRoutes.map((route) => connCtx.connection.fetch.register(route));
      return async () => {
        await Promise.all(disposers.map((dispose) => dispose().catch(() => void 0)));
      };
    }, "oh-story: DSH connection.fetch API");
  });
  context.on("webserver/request", async (request, response, next) => {
    const pathname = new URL(request.url ?? "/", "http://127.0.0.1").pathname;
    if (!pathname.startsWith("/oh-story/game-preview/")) {
      await next();
      return;
    }
    await handleGamePreview(context, request, response, previewSecret);
  });
  context.effect(() => {
    const disposeWeb = context.webServer.register({
      kind: "prefix",
      path: "/oh-story/game-preview",
      auth: "anonymous",
      handler: (request, response) => handleGamePreview(context, request, response, previewSecret)
    });
    return disposeWeb;
  }, "oh-story: DSH-session workspace API");
}

// src/index.ts
var name = "oh-story";
var inject = ["skills", "subagents", "tools", "typert", "webServer"];
async function apply(context, config) {
  const logger = context.logger("oh-story");
  void context.inject(["settings"], (child) => {
    child.effect(() => child.settings.configure({ auto: false }, context.fiber));
  });
  const onSkip = (path, error) => {
    logger.warn("bundled Skill %s skipped: %s", path, error);
  };
  const providers = [
    createOhStorySkillProvider(void 0, { onSkip }),
    createDramaSkillProvider(void 0, { onSkip }),
    createNovelToGameSkillProvider(void 0, { onSkip }),
    createVideoRecapSkillProvider(void 0, { onSkip })
  ];
  for (const provider of providers) context.skills.registerProvider(() => provider);
  const published = new PublishedSkills(providers);
  context.on("tools/pre-execute", createSkillShadowCheck(context.skills, published, logger));
  registerOhStoryHooks(context);
  registerOhStoryProductionTool(context);
  registerOhStoryMediaRunTool(context);
  registerWorkspaceRoute(context, {
    maxBytes: config.editorMaxBytes,
    welcomeGuide: () => readWelcomeGuideConfig(config.welcomeGuide),
    skillShadows: (agent, cwd, signal) => skillShadows(context.skills, published, agent, cwd, signal)
  });
  context.effect(() => {
    let disposed = false;
    void mediaPython(DRAMA_PYTHON, hostCommandProbe(context.get("subprocess"))).then((probe) => {
      if (disposed || context.fiber.uid === null || probe.command === void 0) return;
      return ensureDramaAdapterConfig(defaultDramaSkillRoot(), { python: probe.command });
    }).catch((error) => {
      logger.warn("preparing the bundled Drama adapter config failed: %s", error);
    });
    return () => {
      disposed = true;
    };
  }, "oh-story: drama adapter prewarm");
  await registerOhStoryRoleTool(context);
}
var index_default = { name, inject, Config, apply };
export {
  Config,
  apply,
  index_default as default,
  inject,
  name
};
//# sourceMappingURL=index.js.map
