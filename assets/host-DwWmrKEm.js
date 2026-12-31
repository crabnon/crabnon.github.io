const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/directory-BhZ2tMLi.js","assets/access-CpkSHKb0.js","assets/access-CQWPs7lJ.css","assets/card-DrRv1N8O.js","assets/papers-K2t-O5A_.js","assets/card-Bk42k1CO.css"])))=>i.map(i=>d[i]);
import{n as e,t}from"./sky-BGcVv5W3.js";async function n(){let t=document.getElementById(`profiles`);if(t)return JSON.parse(t.textContent);let{publishedDirectory:n}=await e(async()=>{let{publishedDirectory:e}=await import(`./directory-BhZ2tMLi.js`).then(e=>e.r);return{publishedDirectory:e}},__vite__mapDeps([0,1,2]));return(await n())?.profiles??[]}async function r(){let t=document.querySelectorAll(`.credit a.author`);if(!t.length)return;let[r,{profileLink:i,profilePath:a}]=await Promise.all([n(),e(()=>import(`./card-DrRv1N8O.js`).then(e=>e.n),__vite__mapDeps([3,1,2,4,5]))]);for(let e of t){let t=e.getAttribute(`href`),n=r.find(({orcid:e})=>e&&(t===a(e)||t===`https://orcid.org/`+e));n&&(e.classList.remove(`external`),i(e,n))}}var i=`@font-face {
  font-family: Newsreader;
  src: url("/newsreader.woff2") format("woff2");
  font-display: swap;
}
:root {
  color-scheme: light;
  --ink: #252437;
  --paper: #fffdf8;
  --muted: #615f70;
  --rule: #e3e0da;
  --quiet: var(--muted);
  --line: var(--rule);
  font:
    16px/1.55 "Helvetica Neue",
    Arial,
    sans-serif;
  color: var(--ink);
  background: var(--paper);
}
:root[data-theme="dark"] {
  color-scheme: dark;
  --ink: #fff6e7;
  --paper: #191b2f;
  --muted: #dcd9f0;
  --rule: #393a52;
}
* {
  box-sizing: border-box;
}
body {
  width: min(880px, 88%);
  margin: 0 auto;
  display: flow-root;
}
p,
h2,
h3 {
  margin: 0;
}
button,
input {
  font-family: inherit;
}
h2,
h3 {
  font-family: Newsreader, Georgia, serif;
  font-weight: 400;
}
output {
  font-variant-numeric: tabular-nums;
}
input[type="range"] {
  touch-action: pan-y;
}

/* Avoid a nested scrollbar between layout and the host's resize.
   At the host height limit, keep excess content reachable. */
@media (height < 16384px) {
  html {
    overflow: clip;
  }
}
`,a=`(() => {
  const dialogs = document.querySelectorAll("dialog");
  window.addEventListener("message", ({ source, data }) => {
    if (source !== parent) return;
    if (data?.type === "demo:viewport") {
      const height = Math.max(0, innerHeight - data.top - data.bottom - 24);
      for (const { style } of dialogs) {
        style.insetBlock = data.top + "px " + data.bottom + "px";
        style.setProperty("--panel-limit", height + "px");
      }
      return;
    }
    if (data?.type !== "demo:theme") return;
    if (data.theme === "light" || data.theme === "dark")
      document.documentElement.dataset.theme = data.theme;
  });
  // Pointer and focus events stop at the frame boundary.
  const interact = () => parent.postMessage({ type: "demo:interact" }, "*");
  window.addEventListener("pointerdown", interact, true);
  window.addEventListener("focus", interact);

  const sections = [
    ...document.querySelectorAll("main > section[data-contents]"),
  ];
  const report = () =>
    parent.postMessage(
      {
        type: "demo:height",
        sections: sections.map((section) => ({
          label: section.dataset.contents,
          top: section.getBoundingClientRect().top + window.scrollY,
        })),
        height: Math.ceil(document.body.getBoundingClientRect().height),
      },
      "*",
    );
  // A sandbox cannot reliably scroll its parent with scrollIntoView.
  document.addEventListener("demo:reveal", ({ target }) => {
    report();
    const top = target.getBoundingClientRect().top + window.scrollY;
    parent.postMessage({ type: "demo:reveal", top }, "*");
  });
  document.fonts.ready.then(() => {
    report();
    new ResizeObserver(report).observe(document.body);
  });
})();
`;function o({markup:e,styles:n,script:o}){r();let s=document.querySelector(`iframe[data-demo]`);s.title=`${document.querySelector(`.heading h1`).textContent.trim()} · Interactive figure`;let c=document.documentElement,l=()=>c.classList.contains(`dark`)?`dark`:`light`,u=()=>s.contentWindow?.postMessage({type:`demo:theme`,theme:l()},`*`),d=document.querySelector(`[data-demo-status]`),f=function(e){let t=document.querySelector(`header`),n=document.createElement(`nav`);n.className=`contents`,n.setAttribute(`aria-label`,`Article sections`);let r=[],i=-1;function a(){let t=innerHeight*.3-e.getBoundingClientRect().top,a=0;r.forEach(({top:e},n)=>{e<=t&&(a=n)}),scrollY+innerHeight>=document.documentElement.scrollHeight-2&&(a=r.length-1),a!==i&&(n.children[i]?.removeAttribute(`aria-current`),n.children[a].setAttribute(`aria-current`,`location`),i=a)}return i=>{!Array.isArray(i)||i.length<2||i.length>12||!i.every(e=>typeof e?.label==`string`&&e.label.length<=48&&Number.isFinite(e.top)&&e.top>=0&&e.top<=16384)||n.isConnected&&i.length!==r.length||(r=i,n.isConnected||(r.forEach(({label:i},a)=>{let o=document.createElement(`button`);o.textContent=i,o.onclick=()=>window.scrollBy(0,e.getBoundingClientRect().top+r[a].top-t.offsetHeight-12),n.append(o)}),e.before(n),window.addEventListener(`scroll`,a,{passive:!0}),window.addEventListener(`resize`,a)),a())}}(s),p=e.includes(`<dialog`),m=document.querySelector(`header`);function h(){if(!p)return;let e=s.getBoundingClientRect();s.contentWindow?.postMessage({type:`demo:viewport`,top:Math.max(0,m.offsetHeight-e.top),bottom:Math.max(0,e.bottom-innerHeight)},`*`)}p&&(window.addEventListener(`scroll`,h,{passive:!0}),window.addEventListener(`resize`,h));let g=setTimeout(()=>{s.hasAttribute(`data-ready`)||(d.textContent=`The figure could not load. Reload the page to try again.`,s.hidden=!0,s.removeAttribute(`aria-busy`))},1e4);window.addEventListener(`message`,({source:e,data:n})=>{if(e!==s.contentWindow)return;if(n?.type===`demo:interact`)return t();if(n?.type===`demo:reveal`){let e=s.getBoundingClientRect();if(!Number.isFinite(n.top)||n.top<0||n.top>=e.height)return;window.scrollBy({top:e.top+n.top-m.offsetHeight-16,behavior:matchMedia(`(prefers-reduced-motion: reduce)`).matches?`instant`:`smooth`});return}if(n?.type!==`demo:height`||!Number.isFinite(n.height))return;clearTimeout(g);let r=String(Math.max(120,Math.min(16384,Math.ceil(n.height))));s.height!==r&&(s.height=r),s.hidden=!1,s.dataset.ready=``,s.removeAttribute(`aria-busy`),d.textContent=``,f(n.sections),h()}),new MutationObserver(u).observe(c,{attributes:!0,attributeFilter:[`class`]}),s.onload=u,s.srcdoc=`<!doctype html><html lang="en" data-theme="${l()}"><head>
    <meta charset="utf-8">
    <title>Interactive figure</title>
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src ${location.origin}/newsreader.woff2; img-src data:; base-uri 'none'; form-action 'none'">
    <style>${i}
${n}</style>
    </head><body>${e}<script>${o}<\/script><script>${a}<\/script></body></html>`}var s=document.querySelector(`button.cite`),c=document.querySelector(`.credit code`);if(s&&c){let e,t=()=>{s.dataset.icon=`copy`,s.textContent=`Cite`};s.hidden=!1,s.onclick=async()=>{clearTimeout(e);try{await navigator.clipboard.writeText(c.textContent),c.hidden=!0,s.dataset.icon=`check`,s.textContent=`Copied`,e=window.setTimeout(t,1800)}catch{t(),c.hidden=!c.hidden,c.hidden||(c.focus(),window.getSelection()?.selectAllChildren(c))}}}export{o as t};