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

function profiles(html) {
  return JSON.parse(
    html.match(
      /<script type="application\/json" id="profiles">([\s\S]*?)<\/script>/,
    )[1],
  );
}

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
  assert.deepEqual(profiles(linkAuthors(html, [])), []);
  assert.deepEqual(profiles(linkAuthors(html, [unverified])), []);
  assert.throws(() => linkAuthors(html, [profile, profile]));
});

test("member permalinks work without scripts and guest ORCIDs remain external", () => {
  const author = (url) => `<a class="author external" href="${url}">A</a>`;
  const guest = author("https://orcid.org/0000-0000-0000-0002");
  const page = html + author(orcid) + guest;
  const result = linkAuthors(page, [profile]);
  assert(
    result.includes(`<a class="author" href="/people/${profile.orcid}/">A</a>`),
  );
  assert(result.includes(guest));
  assert(linkAuthors(page, []).includes(author(orcid)));
});

test("only include public cards for this paper and escape embedded content", () => {
  const author = { ...profile, bio: "</script><p>literal</p> $&" };
  const unrelated = {
    ...profile,
    orcid: "0000-0000-0000-0003",
    name: "Unrelated",
  };
  const result = linkAuthors(html, [author, unrelated]);
  assert(!result.includes("<p>literal"));
  assert(!result.includes(unrelated.name));
  assert.deepEqual(profiles(result), [author]);
});
