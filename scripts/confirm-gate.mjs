#!/usr/bin/env node
/**
 * Release gate: main cannot ship while docs/confirm-items.md lists open CONFIRM items.
 * Feature branches stay green so review can continue. Enforce on main with --enforce
 * or when GITHUB_REF is refs/heads/main.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const file = path.join(root, "docs/confirm-items.md");
const markdown = fs.readFileSync(file, "utf8");
const openBlock = markdown.split(/^## Closed/m)[0];
const openItems = [...openBlock.matchAll(/^### (.+)$/gm)].map(match => match[1].trim());
const enforce = process.argv.includes("--enforce") || process.env.GITHUB_REF === "refs/heads/main";

if (!markdown.includes("## Open")) {
  console.error("docs/confirm-items.md must include an ## Open section.");
  process.exit(1);
}

if (enforce && openItems.length > 0) {
  console.error(`Cannot merge to main: ${openItems.length} open CONFIRM item(s) in docs/confirm-items.md:`);
  for (const item of openItems) console.error(`- ${item}`);
  process.exit(1);
}

console.log(JSON.stringify({ file: "docs/confirm-items.md", open: openItems.length, items: openItems, enforce }));
