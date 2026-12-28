import assert from "node:assert/strict";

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
  for (const author of article.author) {
    const member = members.get(author.sameAs);
    if (!member) continue;
    author["@id"] = "https://crabnon.org/people/" + member.orcid + "/#person";
    author.memberOf = { "@id": "https://crabnon.org/#lab" };
    const website = member.links.find((link) => link.label === "Website");
    if (website) author.url = website.url;
  }
  const data = JSON.stringify(article).replaceAll("<", "\\u003c");
  return html.replace(
    tag,
    () => `<script type="application/ld+json">${data}</script>`,
  );
}
