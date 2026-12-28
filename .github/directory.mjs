import { peoplePages } from "./people.mjs";
import { dirname } from "node:path";
import { linkAuthors } from "./authors.mjs";
import assert from "node:assert/strict";
import {
  appendFile,
  mkdir,
  readFile,
  writeFile,
  readdir,
} from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";

const { GITHUB_OUTPUT, GITHUB_SHA: revision } = process.env;
const source = "https://auth.crabnon.org/people?avatars=inline";
const published = "https://crabnon.org/people/directory.json";

async function read(url, initial = false) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (initial && response.status === 404) return null;
  if (!response.ok)
    throw Error(`Directory request failed (${response.status})`);
  return response.json();
}

// Select public fields explicitly. Never log profiles or commit generated output.
function profile({ orcid, name, bio, links, artwork }) {
  assert(typeof name === "string" && name.trim());
  assert(typeof bio === "string" && Array.isArray(links));
  assert(typeof artwork === "string" && artwork.startsWith("<svg"));
  const publicLinks = links.map(({ label, url }) => {
    assert(typeof label === "string" && typeof url === "string");
    const link = new URL(url);
    assert(link.protocol === "https:" && !link.username && !link.password);
    return { label, url };
  });
  return { orcid, name, bio, links: publicLinks, artwork };
}

assert(GITHUB_OUTPUT && revision, "Run from the Pages workflow");
const updated = Date.now();
const [live, prior] = await Promise.allSettled([
  read(source),
  read(published + "?check=" + updated, true),
]);
const previous = prior.status === "fulfilled" ? prior.value : null;
if (live.status === "rejected") {
  if (!previous) throw live.reason;
  console.warn(
    "::warning::Identity unavailable. Using the last published directory.",
  );
}
const profiles = (
  live.status === "fulfilled" ? live.value : previous.profiles
).map(profile);
const changed =
  previous?.revision !== revision ||
  !isDeepStrictEqual(profiles, previous.profiles);
if (changed) {
  for (const dir of await readdir("research", { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    const file = "research/" + dir.name + "/index.html";
    const html = await readFile(file, "utf8");
    if (html.includes('"ScholarlyArticle"'))
      await writeFile(file, linkAuthors(html, profiles));
  }
  const pages = peoplePages(
    await readFile("people/index.html", "utf8"),
    profiles,
  );
  const urls = [];
  for (const [path, html] of pages) {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, html);
    if (path !== "people/index.html")
      urls.push(
        "  <url><loc>https://crabnon.org/" +
          path.replace(/index\.html$/, "") +
          "</loc></url>",
      );
  }
  const sitemap = await readFile("sitemap.xml", "utf8");
  await writeFile(
    "sitemap.xml",
    sitemap.replace("</urlset>", urls.join("\n") + "\n</urlset>"),
  );
  const snapshot = JSON.stringify({
    revision,
    updated: live.status === "fulfilled" ? updated : previous.updated,
    profiles,
  });
  await writeFile("people/directory.json", snapshot);
}
await appendFile(GITHUB_OUTPUT, `changed=${changed}\n`);
console.log(
  changed ? "Site or directory changed." : "Site and directory unchanged.",
);
