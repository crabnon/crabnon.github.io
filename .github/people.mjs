import assert from "node:assert/strict";

const base = "https://crabnon.org/people/";
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
export const json = (value) => JSON.stringify(value).replaceAll("<", "\\u003c");

export const inlineProfiles = (profiles) =>
  `<script type="application/json" id="profiles">${json(profiles)}</script>`;

function row({ name, artwork, bio, orcid, links }, index) {
  const id = orcid && "https://orcid.org/" + orcid;
  const items = [...links];
  if (id && !items.some((item) => item.url === id))
    items.push({ label: "ORCID", url: id });
  const href = orcid ? "/people/" + orcid + "/" : null;
  const label = href ? `<a href="${href}">${escape(name)}</a>` : escape(name);
  const image =
    "data:image/svg+xml;charset=utf-8," + encodeURIComponent(artwork);
  const list = items.map(({ label, url }) => {
    const link = new URL(url);
    assert(link.protocol === "https:" && !link.username && !link.password);
    return `<a class="external" rel="noopener noreferrer ugc" href="${escape(url)}">${escape(label)}</a>`;
  });
  return `<article><span class="portrait"><img src="${image}" width="192" height="192" alt="" decoding="async"${index >= 6 ? ' loading="lazy"' : ""}></span>
    <div><h2>${label}</h2>${list.length ? '<div class="links">' + list.join("") + "</div>" : ""}
    ${bio ? '<p class="introduction">' + escape(bio) + "</p>" : ""}</div></article>`;
}

export function peoplePages(template, profiles) {
  const pages = new Map();
  const seen = new Set();
  function page(path, html, members, schema) {
    const target = '<div id="directory"></div>';
    assert(html.includes(target));
    const rows = members.map(row).join("");
    // Reuse the rendered image sources instead of embedding a second set of sprites.
    const data = members.map(({ artwork, ...fields }) => fields);
    pages.set(
      path,
      html
        .replace(
          target,
          () => `<div id="directory">${rows}</div>${inlineProfiles(data)}`,
        )
        .replace(
          "</head>",
          () =>
            `<script type="application/ld+json">${json({ "@context": "https://schema.org", ...schema })}</script></head>`,
        ),
    );
  }
  const people = [];
  for (const member of profiles) {
    const { name, orcid, bio } = member;
    if (orcid === null) continue;
    assert(/^(?:\d{4}-){3}\d{3}[\dX]$/.test(orcid) && !seen.has(orcid));
    seen.add(orcid);
    const url = base + orcid + "/";
    const person = {
      "@type": "Person",
      "@id": url + "#person",
      url,
      name,
      sameAs: "https://orcid.org/" + orcid,
      memberOf: { "@id": "https://crabnon.org/#lab" },
    };
    people.push(person);
    const title = escape(name) + " · Crab Canon";
    const description = escape(bio || name + " at Crab Canon.");
    const html = template
      .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
      .replace(
        /(<meta property="og:title" content=")[^"]*"/,
        (_, start) => start + title + '"',
      )
      .replace(
        /(<meta (?:name="description"|property="og:description") content=")[^"]*"/g,
        (_, start) => start + description + '"',
      )
      .replaceAll(base + '"', url + '"');
    page("people/" + orcid + "/index.html", html, [member], {
      "@type": "ProfilePage",
      mainEntity: person,
    });
  }
  page("people/index.html", template, profiles, {
    "@type": "ItemList",
    itemListElement: people,
  });
  return pages;
}
