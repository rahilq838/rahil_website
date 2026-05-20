// Discovery script — print actionable structure from a saved LinkedIn HTML.

import { readFileSync } from "node:fs";
import { argv } from "node:process";
import { load } from "cheerio";

const html = readFileSync(argv[2], "utf8");
const $ = load(html);

const clean = (s) => (s || "").replace(/\s+/g, " ").trim();

console.log("=== <title> ===");
console.log($("title").text());

console.log("\n=== h1 elements ===");
$("h1").each((i, el) => {
  console.log(`[h1 #${i}]`, clean($(el).text()).slice(0, 200));
});

console.log("\n=== h2 elements (first 20) ===");
$("h2").slice(0, 20).each((i, el) => {
  console.log(`[h2 #${i}]`, clean($(el).text()).slice(0, 200));
});

console.log("\n=== Elements with id attribute (first 60) ===");
let count = 0;
$("[id]").each((i, el) => {
  if (count >= 60) return;
  const id = $(el).attr("id");
  if (!id || id.startsWith("ember") || id.startsWith("ad-")) return;
  console.log(`[id=${id}]`, el.tagName, clean($(el).text()).slice(0, 80));
  count++;
});

console.log("\n=== <section> top-level children with anchor ids ===");
$("section").each((i, el) => {
  const $s = $(el);
  const inner = $s.find("[id]").first();
  const anchorId = inner.attr("id");
  if (anchorId) {
    const h2 = $s.find("h2").first();
    console.log(`[section ${i}] anchor=${anchorId}`, clean(h2.text()).slice(0, 80));
  }
});

console.log("\n=== Around 'About' h2 (first match) ===");
const aboutH2 = $("h2").filter((_, el) => /^about$/i.test(clean($(el).text()))).first();
if (aboutH2.length) {
  const section = aboutH2.closest("section");
  console.log("section HTML length:", section.html()?.length);
  console.log("section text (first 800 chars):", clean(section.text()).slice(0, 800));
}

console.log("\n=== Around 'Experience' h2 ===");
const expH2 = $("h2").filter((_, el) => /^experience$/i.test(clean($(el).text()))).first();
if (expH2.length) {
  const section = expH2.closest("section");
  console.log("section text (first 1500 chars):", clean(section.text()).slice(0, 1500));
}

console.log("\n=== Around 'Education' h2 ===");
const eduH2 = $("h2").filter((_, el) => /^education$/i.test(clean($(el).text()))).first();
if (eduH2.length) {
  const section = eduH2.closest("section");
  console.log("section text (first 800 chars):", clean(section.text()).slice(0, 800));
}

console.log("\n=== Around 'Skills' h2 ===");
const skH2 = $("h2").filter((_, el) => /^skills$/i.test(clean($(el).text()))).first();
if (skH2.length) {
  const section = skH2.closest("section");
  console.log("section text (first 1200 chars):", clean(section.text()).slice(0, 1200));
}

console.log("\n=== Around 'Projects' h2 ===");
const prH2 = $("h2").filter((_, el) => /^projects$/i.test(clean($(el).text()))).first();
if (prH2.length) {
  const section = prH2.closest("section");
  console.log("section text (first 1200 chars):", clean(section.text()).slice(0, 1200));
}

console.log("\n=== All h2 texts ===");
$("h2").each((i, el) => {
  console.log(`[h2 #${i}]`, clean($(el).text()).slice(0, 120));
});
