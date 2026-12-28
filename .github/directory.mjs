import { linkAuthors } from "./authors.mjs";
import assert from "node:assert/strict";
import { appendFile, readFile, writeFile } from "node:fs/promises";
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
const [directory, previous] = await Promise.all([
  read(source),
  read(published + "?check=" + updated, true),
]);
const profiles = directory.map(profile);
const changed =
  previous?.revision !== revision ||
  !isDeepStrictEqual(profiles, previous.profiles);
if (changed) {
  const page = "research/onjo/index.html";
  const html = await readFile(page, "utf8");
  await writeFile(page, linkAuthors(html, profiles));
  const snapshot = JSON.stringify({ revision, updated, profiles });
  await writeFile("people/directory.json", snapshot);
}
await appendFile(GITHUB_OUTPUT, `changed=${changed}\n`);
console.log(changed ? "Site or directory changed." : "Site and directory unchanged.");
