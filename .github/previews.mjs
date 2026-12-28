import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const read = path => readFileSync(path, "utf8");
const escape = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const image = svg => `<img src="data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}">`;
const font = readFileSync("newsreader.woff2").toString("base64");
const mark = image(read("infinity.svg"));
const crab = image(read("logos/original.svg"));
const { profiles } = JSON.parse(read("people/directory.json"));
const portraits = profiles.slice(0, 8).map(p => image(p.artwork));
const paper = JSON.parse(read("research/onjo/index.html")
  .match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);

function orbit() {
  const dots = Array.from({ length: 168 }, (_, i) => {
    const t = i * Math.PI / 84;
    const x = Math.round(296 * Math.sin(t));
    const y = Math.round(98 * Math.sin(2 * t));
    return `<rect x="${x - 3}" y="${y - 3}" width="6" height="6"/>`;
  });
  const glyphs = read("about/index.html").match(/<g id="zero">[\s\S]*?<g id="one">.*?<\/g>/)[0];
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
  "research/onjo": `<section>${crab.repeat(2)}</section><h1>${escape(paper.name)}</h1>
    <p>${escape(paper.author.map(a => a.name).join(" · "))}</p>`,
};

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
      .research section, .onjo section { border-radius:22px; overflow:hidden }
      section img { width:216px; padding:56px }
      .research section img, .onjo section img { background:#eee }
      .research section img:nth-child(2) { background:#bcb2ed }
      .research section img:last-child, .onjo section img:last-child { background:#181818 }
      .research h1, .people h1 { font-size:112px }
      .onjo h1 { margin-top:22px }
      .onjo section img { width:185px; padding:38px 70px }
      .about main { gap:8px }
    </style>
    <body class="${path.split("/").pop()}"><header>${mark} Crab Canon</header><main>${content}</main>`;
}

// Render only local, self-contained documents in a disposable browser profile.
const chrome = process.platform === "darwin"
  ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  : "google-chrome";
const temp = mkdtempSync(join(tmpdir(), "previews-"));
try {
  const file = join(temp, "card.html");
  for (const [path, content] of Object.entries(cards)) {
    const output = resolve(path, "share.png");
    writeFileSync(file, document(path, content));
    execFileSync(chrome, [
      "--headless", "--disable-gpu", "--disable-background-networking", "--no-first-run",
      `--user-data-dir=${temp}/profile`, "--force-device-scale-factor=1",
      "--window-size=1200,630", "--virtual-time-budget=1500",
      `--screenshot=${output}`, pathToFileURL(file).href,
    ], { timeout: 30000, stdio: "pipe" });
    const png = readFileSync(output);
    assert.equal(png.toString("ascii", 1, 4), "PNG");
    assert.equal(png.readUInt32BE(16), 1200);
    assert.equal(png.readUInt32BE(20), 630);
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}
