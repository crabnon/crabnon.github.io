import assert from "node:assert/strict";
import test from "node:test";
import { linkAuthors } from "./authors.mjs";

const orcid = "https://orcid.org/0000-0000-0000-0001";

const article = {
  "@type": "ScholarlyArticle",
  author: [{ name: "A", sameAs: orcid }, { name: "A" }],
};
const html = `<script type="application/ld+json">${JSON.stringify(article)}</script>`;
const profile = {
  orcid: orcid.split("/").at(-1),
  name: "Changed",
  links: [{ label: "Website", url: "https://example.org/" }],
};

test("preserve byline, match only the bound author and ignore names", () => {
  const result = linkAuthors(html, [profile]);

  const { author } = JSON.parse(result.split(">")[1].split("<")[0]);
  assert.equal(author[0].name, "A");
  assert.equal(author[0].url, profile.links[0].url);
  assert.equal(author[0].memberOf["@id"], "https://crabnon.org/#lab");
  assert.deepEqual(author[1], article.author[1]);
});

test("ignore unverified links and reject ambiguous records", () => {
  const unverified = { orcid: null, links: [{ label: "ORCID", url: orcid }] };
  assert.equal(linkAuthors(html, []), html);
  assert.equal(linkAuthors(html, [unverified]), html);
  assert.throws(() => linkAuthors(html, [profile, profile]));
});
