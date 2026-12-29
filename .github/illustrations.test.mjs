import assert from "node:assert/strict";
import test from "node:test";
import { illustrations } from "./illustrations.mjs";

const item = (slug, images) =>
  `<article data-project="${slug}"><a class="figure" href="/">${images}</a></article>`;

test("use each project's own artwork, including split and text-only listings", () => {
  const icon = '<img src="/logos/mark.svg" alt="">';
  const index =
    item("pair", icon + icon) +
    item("sample", '<img loading="lazy" src="/figures/plot.webp">') +
    '<article data-project="paper"><h2>Paper</h2></article>';
  const figures = illustrations(index);
  const mark = { path: "logos/mark.svg", type: "image/svg+xml" };
  assert.deepEqual(figures.get("pair"), [mark, mark]);
  assert.deepEqual(figures.get("sample"), [
    { path: "figures/plot.webp", type: "image/webp" },
  ]);
  assert(!figures.has("paper"));
});

test("only accept site-local preview images", () => {
  for (const src of [
    "/../a.svg",
    "https://example.org/icon.svg",
    "/page.html",
  ]) {
    assert.throws(() => illustrations(item("demo", `<img src="${src}">`)));
  }
});
