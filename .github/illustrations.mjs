import assert from "node:assert/strict";

// Reuse the pictures and their order from each published Research figure.
export function illustrations(index) {
  const pictures = new Map();
  for (const [, slug, content] of index.matchAll(
    /<article data-project="([a-z0-9-]+)">([\s\S]*?)<\/article>/g,
  )) {
    const figure = content.match(/<a class="figure[^"]*"[^>]*>(.*?)<\/a>/s);
    if (!figure) continue;
    const images = Array.from(
      figure[1].matchAll(/<img [^>]*src="([^"]+)"/g),
      ([, src]) => {
        const match = src.match(
          /^\/((?:[\w-]+\/)*[\w.-]+\.(svg|png|jpe?g|webp|avif))$/,
        );
        assert(match, "Use a local preview image for " + slug);
        const [, path, format] = match;
        const type = { svg: "svg+xml", jpg: "jpeg" }[format] ?? format;
        return { path, type: "image/" + type };
      },
    );
    assert(images.length, "Missing preview image for " + slug);
    pictures.set(slug, images);
  }
  return pictures;
}
