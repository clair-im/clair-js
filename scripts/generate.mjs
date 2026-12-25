// Writes src/generated/ from Clair's public OpenAPI specs, which llms.txt lists.
//
//   npm run generate

import { mkdirSync, writeFileSync } from "node:fs";

const SITE = "https://clair.im";
const HEADER = "// Generated from https://clair.im/openapi by scripts/generate.mjs. Do not edit.\n";

const fetchOk = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  return response;
};
const llms = await (await fetchOk(`${SITE}/llms.txt`)).text();
const specUrls = [...new Set(llms.match(/https:\/\/clair\.im\/openapi\/[\w-]+\.json/g))].sort();
const specs = await Promise.all(specUrls.map(async (url) => (await fetchOk(url)).json()));

const words = (text) => text.split(/[/_-]/).filter(Boolean);
const pascal = (text) => words(text).map((w) => w[0].toUpperCase() + w.slice(1)).join("");
const camel = (text) => pascal(text).replace(/^./, (c) => c.toLowerCase());
const key = (name) => (/^[A-Za-z_$][\w$]*$/.test(name) ? name : JSON.stringify(name));
const doc = (text, pad) => {
  if (!text) return "";
  const lines = text.replaceAll("*/", "*\\/").trim().split("\n");
  if (lines.length === 1) return `${pad}/** ${lines[0]} */\n`;
  return `${pad}/**\n${lines.map((l) => `${pad} * ${l}`.trimEnd()).join("\n")}\n${pad} */\n`;
};

/** A response's JSON Schema as a TypeScript type. */
function type(schema, pad = "") {
  if (schema.const !== undefined) return JSON.stringify(schema.const);
  const union = schema.anyOf ?? schema.oneOf;
  if (union) return [...new Set(union.map((s) => type(s, pad)))].join(" | ");
  if (Array.isArray(schema.type)) {
    return [...new Set(schema.type.map((t) => type({ ...schema, type: t }, pad)))].join(" | ");
  }
  if (schema.type === "null") return "null";
  if (schema.enum) {
    // Clair may add values to a set, so an unknown string is allowed too.
    const values = schema.enum.filter((v) => v !== null).map((v) => JSON.stringify(v));
    if (schema.type === "string") values.push("(string & {})");
    if (schema.enum.includes(null)) values.push("null");
    return values.join(" | ");
  }
  if (schema.type === "integer" || schema.type === "number") return "number";
  if (schema.type === "string" || schema.type === "boolean") return schema.type;
  if (schema.type === "array") return `Array<${type(schema.items ?? {}, pad)}>`;
  if (schema.type === "object") {
    if (!schema.properties) return `Record<string, ${type(schema.additionalProperties || {}, pad)}>`;
    const required = new Set(schema.required);
    const inner = `${pad}  `;
    const fields = Object.entries(schema.properties).map(
      ([name, s]) => `${doc(s.description, inner)}${inner}${key(name)}${required.has(name) ? "" : "?"}: ${type(s, inner)};`,
    );
    return `{\n${fields.join("\n")}\n${pad}}`;
  }
  return "unknown";
}

/** A query parameter's type. The specs send flags, prices and JSON as strings; here they are values. */
function paramType(p) {
  if (p.name === "actions") return "ReadonlyArray<Record<string, unknown>>";
  if (p.schema.enum) return p.schema.enum.map((v) => JSON.stringify(v)).join(" | ");
  if (p.schema.type === "integer" || p.schema.type === "number") return "number";
  if (p.schema.type === "boolean" || /^`true`/.test(p.description)) return "boolean";
  if (/^(min|max)_|_ms$|^(width|height)$/.test(p.name)) return "number | string";
  return "string";
}

const types = [];
const groups = new Map();
for (const spec of specs) {
  for (const [path, { get }] of Object.entries(spec.paths)) {
    const [group, name] = path.replace("/v1/", "").split("/");
    const base = pascal(path.replace("/v1/", ""));
    const params = get.parameters.map(
      (p) => `${doc(p.description, "  ")}  ${key(p.name)}${p.required ? "" : "?"}: ${paramType(p)};`,
    );
    types.push(`export type ${base}Params = {\n${params.join("\n")}\n};`);
    types.push(`export type ${base}Response = ${type(get.responses["200"].content["application/json"].schema)};`);
    const optional = get.parameters.some((p) => p.required) ? "" : " = {}";
    const about = `${get.summary}: \`GET ${path}\`\n\n${get.description}`;
    const call = (pad) =>
      `(params: ${base}Params${optional}, options?: RequestOptions): Promise<${base}Response> =>\n${pad}  this.get("${path}", params, options)`;
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push({ name, about, call });
  }
}

const members = [...groups].sort(([a], [b]) => a.localeCompare(b)).map(([group, calls]) => {
  if (calls.length === 1 && !calls[0].name) {
    return `${doc(calls[0].about, "  ")}  readonly ${camel(group)} = ${calls[0].call("  ")};`;
  }
  const inner = calls.map((c) => `${doc(c.about, "    ")}    ${camel(c.name)}: ${c.call("    ")},`);
  return `  readonly ${camel(group)} = {\n${inner.join("\n\n")}\n  };`;
});

mkdirSync("src/generated", { recursive: true });
writeFileSync("src/generated/types.ts", `${HEADER}\n${types.join("\n\n")}\n`);
writeFileSync(
  "src/generated/endpoints.ts",
  `${HEADER}
import type { RequestOptions } from "../client.js";
import type * as t from "./types.js";

/** One method per endpoint, named after its path: \`/v1/google-maps/search\` is \`googleMaps.search\`. */
export abstract class Endpoints {
  abstract get<T>(path: string, params?: object, options?: RequestOptions): Promise<T>;

${members.join("\n\n").replace(/\b(\w+(?:Params|Response))\b(?=[ >,])/g, "t.$1")}
}
`,
);
const count = types.length / 2;
console.log(`${specs.length} APIs, ${count} endpoints`);
