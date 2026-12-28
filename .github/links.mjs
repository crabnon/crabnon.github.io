import { readFileSync } from "node:fs";

const site = "https://crabnon.org";
const links = new Set([site + "/feed.xml", site + "/sitemap.xml", site + "/"]);
const html = readFileSync("research/index.html", "utf8");
for (const [, target] of html.matchAll(
  /href="(https:\/\/[^"]+|\/research\/[^"]*)"/g,
))
  links.add(new URL(target.replaceAll("&amp;", "&"), site).href);

const response = await fetch(site + "/people/directory.json", {
  signal: AbortSignal.timeout(15000),
});
if (!response.ok) throw Error("Directory unavailable");
const { profiles } = await response.json();
for (const member of profiles) {
  if (member.orcid) links.add(site + "/people/" + member.orcid + "/");
  // Only follow member-controlled destinations on known public hosts.
  for (const { label, url } of member.links) {
    const { protocol, hostname, port } = new URL(url);
    if (
      label === "Website" &&
      protocol === "https:" &&
      !port &&
      (hostname.endsWith(".crabnon.org") || hostname.endsWith(".github.io"))
    )
      links.add(url);
  }
}
for (const url of links) {
  try {
    const result = await fetch(url, {
      redirect: "manual",
      signal: AbortSignal.timeout(12000),
    });
    await result.body?.cancel();
    if (result.status === 404 || result.status === 410) {
      console.error("::error::Missing link " + url);
      process.exitCode = 1;
    } else if (!result.ok)
      console.warn("::warning::Review " + result.status + " " + url);
    else console.log(result.status, url);
  } catch {
    console.warn("::warning::Could not reach " + url);
  }
}
