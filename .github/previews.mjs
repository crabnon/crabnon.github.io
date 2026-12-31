import assert from "node:assert/strict";
import { illustrations } from "./illustrations.mjs";
import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const read = (path) => readFileSync(path, "utf8");
const escape = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const image = (data, type = "image/svg+xml") =>
  `<img src="data:${type};base64,${Buffer.from(data).toString("base64")}">`;
const font = readFileSync("newsreader.woff2").toString("base64");
const mark = image(read("infinity.svg"));
const crab = image(read("logos/original.svg"));
const { profiles } = JSON.parse(read("people/directory.json"));
const portraits = profiles.slice(0, 8).map((p) => image(p.artwork));
function orbit() {
  const dots = Array.from({ length: 168 }, (_, i) => {
    const t = (i * Math.PI) / 84;
    const x = Math.round(296 * Math.sin(t));
    const y = Math.round(98 * Math.sin(2 * t));
    return `<rect x="${x - 3}" y="${y - 3}" width="6" height="6"/>`;
  });
  const glyphs = read("about/index.html").match(
    /<g id="zero">[\s\S]*?<g id="one">.*?<\/g>/,
  )[0];
  return `<svg width="720" height="280" viewBox="-360 -140 720 280">
    <defs>${glyphs}</defs>
    <g fill="#c8bfea">${dots.join("")}</g>
    <use href="#zero" transform="translate(-210 -98) scale(2.6)" fill="#6553a9"/>
    <use href="#one" transform="translate(210 98) scale(2.6)" fill="#e56955"/>
  </svg>`;
}

const cards = {
  people: `<h1>People</h1><section style="--size:${Math.min(260, 980 / Math.max(1, portraits.length))}px">
    ${portraits.join("") || crab}</section>`,
  about: `<h1>We study computation.</h1>${orbit()}<p>From zero and one, infinity.</p>`,
  research: `<h1>Research</h1><section>${crab.repeat(3)}</section>`,
};

const redirects = new Map();
const figures = illustrations(read("research/index.html"));
for (const folder of readdirSync("research", { withFileTypes: true })) {
  if (!folder.isDirectory()) continue;
  const path = "research/" + folder.name;
  const html = read(path + "/index.html");
  const redirect = html.match(
    /<meta http-equiv="refresh" content="0;url=\/(research\/[a-z0-9-]+)\/">/,
  );
  if (redirect) {
    redirects.set(path, redirect[1]);
    continue;
  }
  const data = html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
  );
  if (!data) continue;
  const paper = JSON.parse(data[1]);
  if (!["ScholarlyArticle", "WebPage"].includes(paper["@type"])) continue;
  const byline =
    paper["@type"] === "WebPage"
      ? "Interactive demo"
      : paper.author.map((a) => a.name).join("\u00a0· ");
  const images = figures.get(folder.name);
  const figure = images
    ? `<section>${images.map(({ path, type }) => image(readFileSync(path), type)).join("")}</section>`
    : "";
  cards[path] =
    `${figure}<h1 style="--letters:${paper.name.length}">${escape(paper.name)}</h1><p>${escape(byline)}</p>`;
}

function document(path, content) {
  return `<!doctype html><meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; font-src data:">
    <style>
      @font-face { font-family: Newsreader; src: url(data:font/woff2;base64,${font}) }
      body { color-scheme:light; margin:0; color:#26233c; background:#fffcf7; font:40px Newsreader }
      header, main, section { display:flex; align-items:center; justify-content:center }
      header { gap:16px; height:130px; letter-spacing:-2px }
      header img { width:52px; margin-top:-8px }
      main { flex-direction:column; height:424px; gap:20px }
      h1, p { margin:0; font-weight:400; letter-spacing:-.055em }
      p { color:#6656a4; font-size:40px; letter-spacing:-.03em }
      .people { background:radial-gradient(#dbd5f2 1px, transparent 1.5px) 0 0/24px 24px #f3f0fc }
      .people section img { padding:0; width:var(--size); image-rendering:pixelated }
      .people section { gap:14px }
      .research { background:#191b30; color:#fff7ea }
      .research header img { filter:brightness(2.3) }
      .research section, .paper section { border-radius:22px; overflow:hidden }
      .research section img { width:216px; padding:56px }
      .research section img, .paper section img:first-child:not(:only-child) { background:#eee }
      .research section img:nth-child(2) { background:#bcb2ed }
      .research section img:last-child, .paper section img + img { background:#181818 }
      .research h1, .people h1 { font-size:112px }
      .paper main { --measure:1050px; gap:16px; margin:auto; max-width:var(--measure); text-align:center; overflow-wrap:anywhere }
      .paper section { container-type:size; width:650px; flex:0 1 214px }
      .paper section img { min-width:0; width:100%; height:100%; box-sizing:border-box; object-fit:contain }
      .paper section img:not(:only-child) { padding-block:18cqh }
      .paper h1, .paper p { flex:none; display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:3; overflow:hidden; line-height:1.1; text-wrap:balance }
      /* Aim for two lines at an average glyph width of 0.45em. */
      .paper h1 { font-size:clamp(48px, 2 * var(--measure) / (.45 * var(--letters)), 72px) }
      .paper section + h1 { margin-top:16px }
      .paper p { -webkit-line-clamp:2 }
      .about main { gap:8px }
    </style>
    <body class="${path.startsWith("research/") ? "paper" : path}"><header>${mark} Crab Canon</header><main>${content}</main>`;
}

// Render only local, self-contained documents in a disposable browser profile.
const chrome =
  process.platform === "darwin"
    ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    : "google-chrome";
const temp = mkdtempSync(join(tmpdir(), "previews-"));
try {
  const file = join(temp, "card.html");
  for (const [path, content] of Object.entries(cards)) {
    const output = resolve(path, "share.png");
    writeFileSync(file, document(path, content));
    execFileSync(
      chrome,
      [
        "--headless",
        "--disable-gpu",
        "--disable-background-networking",
        "--no-first-run",
        `--user-data-dir=${temp}/profile`,
        "--force-device-scale-factor=1",
        "--window-size=1200,630",
        "--virtual-time-budget=1500",
        `--screenshot=${output}`,
        pathToFileURL(file).href,
      ],
      { timeout: 30000, stdio: "pipe" },
    );
    const png = readFileSync(output);
    assert.equal(png.toString("ascii", 1, 4), "PNG");
    assert.equal(png.readUInt32BE(16), 1200);
    assert.equal(png.readUInt32BE(20), 630);
  }
  // Previously shared links may still request the original image.
  for (const [from, to] of redirects) {
    assert(Object.hasOwn(cards, to), "Missing preview for " + to);
    copyFileSync(join(to, "share.png"), join(from, "share.png"));
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}
