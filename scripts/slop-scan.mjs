#!/usr/bin/env node
// Looks for the usual signs of an AI-made page in a project's source. A hint list, not a verdict.
// Usage: node slop-scan.mjs <project-folder>
import fs from "node:fs";
import path from "node:path";

const root = process.argv[2];
if (!root || !fs.existsSync(root)) {
  console.error("usage: node slop-scan.mjs <project-folder>");
  process.exit(2);
}

const RULES = [
  ["gradient text", /bg-clip-text|background-clip:\s*text/],
  ["purple or indigo gradient", /(from|via|to)-(purple|violet|indigo|fuchsia)-\d{3}/],
  ["glass panel", /backdrop-blur|backdrop-filter:\s*blur/],
  ["drop shadow", /\bshadow-(sm|md|lg|xl|2xl)\b|box-shadow:(?!\s*none)|text-shadow:(?!\s*none)|drop-shadow/],
  ["spaced uppercase eyebrow", /uppercase[^"'`]*tracking-(wide|wider|widest)|tracking-(wide|wider|widest)[^"'`]*uppercase/],
  ["arrow in a button or link", /[→↗]\s*<\/(a|button|Link)>|<ArrowRight\b/],
  ["emoji in copy", /\p{Extended_Pictographic}(?<![©®™])/u],
  ["stock or placeholder image host", /images\.unsplash\.com|picsum\.photos|placehold(er)?\.co/],
  ["stock phrase", /where vision meets|elevate your|unlock|seamless(ly)?|crafting (spaces|experiences)|bespoke solutions|passionate about/i],
];
const SKIP = new Set(["node_modules", ".next", ".git", "dist", "build", "out", ".open-next"]);
const EXT = /\.(tsx?|jsx?|css|html|astro|svelte|vue|mdx?)$/;

const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isSymbolicLink() || SKIP.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (EXT.test(e.name)) files.push(p);
  }
})(root);

let hits = 0;
for (const file of files) {
  fs.readFileSync(file, "utf8").split("\n").forEach((line, i) => {
    for (const [name, re] of RULES) {
      if (!re.test(line)) continue;
      hits++;
      console.log(`${path.relative(root, file)}:${i + 1}  ${name}`);
    }
  });
}
console.log(`\n${hits} thing(s) to look at in ${files.length} file(s).`);
process.exit(hits ? 1 : 0);
