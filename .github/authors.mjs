import assert from "node:assert/strict";
import { inlineProfiles, json } from "./people.mjs";

// Only Identity's verified field establishes membership. Never match profile links or names.
export function linkAuthors(html, profiles) {
  const members = new Map();
  for (const profile of profiles) {
    if (profile.orcid === null) continue;
    assert(/^(?:\d{4}-){3}\d{3}[\dX]$/.test(profile.orcid));
    const url = "https://orcid.org/" + profile.orcid;
    assert(!members.has(url), "Duplicate ORCID");
    members.set(url, profile);
  }

  const tag = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/;
  const match = html.match(tag);
  assert(match, "Missing article metadata");
  const article = JSON.parse(match[1]);
  assert.equal(article["@type"], "ScholarlyArticle");
  const contributors = new Set();
  for (const author of article.author) {
    const member = members.get(author.sameAs);
    if (!member) continue;
    contributors.add(member);
    const path = "/people/" + member.orcid + "/";
    author["@id"] = "https://crabnon.org" + path + "#person";
    html = html.replaceAll(
      `class="author external" href="${author.sameAs}"`,
      `class="author" href="${path}"`,
    );
    author.memberOf = { "@id": "https://crabnon.org/#lab" };
    const website = member.links.find((link) => link.label === "Website");
    if (website) author.url = website.url;
  }
  // A paper needs only its own authors, even if the directory grows.
  return html.replace(
    tag,
    () =>
      `<script type="application/ld+json">${json(article)}</script>` +
      inlineProfiles([...contributors]),
  );
}
