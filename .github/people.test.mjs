import assert from "node:assert/strict";
import test from "node:test";
import { peoplePages } from "./people.mjs";

const html =
  '<head><title>People</title><link rel="canonical" href="https://crabnon.org/people/"></head><div id="directory"></div>';
const member = {
  orcid: "0000-0000-0000-001X",
  name: 'A < B "C" $&',
  links: [{ label: "Website", url: "https://example.org/" }],
  bio: "</script><script>alert(1)</script>",
  artwork: '<svg xmlns="http://www.w3.org/2000/svg"/>',
};

test("publish only verified paths, escape profile content and remove withdrawn profiles", () => {
  const pages = peoplePages(html, [
    member,
    { ...member, name: "Guest", orcid: null },
  ]);
  assert.equal(pages.size, 2);
  const directory = pages.get("people/index.html");
  assert(directory.includes("Guest"));
  const path = "people/" + member.orcid + "/";
  assert(directory.includes('href="/' + path + '"'));
  const detail = pages.get(path + "index.html");
  assert(detail.includes('href="https://crabnon.org/' + path + '"'));
  assert(!detail.includes("Guest"));
  assert(!detail.includes("<script>alert"));
  assert(detail.includes("A &lt; B &quot;C&quot; $&amp;"));
  assert.equal(peoplePages(html, []).size, 1);
});

test("reject unsafe destinations, invalid or ambiguous paths", () => {
  assert.throws(() => peoplePages(html, [member, member]));
  assert.throws(() => peoplePages(html, [{ ...member, orcid: "../" }]));
  assert.throws(() =>
    peoplePages(html, [{ ...member, links: [{ url: "javascript:alert(1)" }] }]),
  );
});
