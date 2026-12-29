const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/directory-z74BsbtB.js","assets/access-CzGNkOTY.js"])))=>i.map(i=>d[i]);
import{n,t}from"./sky-DRGpLZee.js";import{i,r}from"./card-DqX09TTu.js";async function e(){let t=document.getElementById(`profiles`);if(t)return JSON.parse(t.textContent);let{publishedDirectory:i}=await n(async()=>{let{publishedDirectory:n}=await import(`./directory-z74BsbtB.js`).then(n=>n.r);return{publishedDirectory:n}},__vite__mapDeps([0,1]));return(await i())?.profiles??[]}async function a(){let n=document.querySelectorAll(`.credit a.author`);if(!n.length)return;let t=await e();for(let e of n){let n=e.getAttribute(`href`),a=t.find(({orcid:t})=>t&&(n===i(t)||n===`https://orcid.org/`+t));a&&(e.classList.remove(`external`),r(e,a))}}var o=document.querySelector(`button.cite`),s=document.querySelector(`.credit code`);if(o&&s){let n,t=()=>{o.dataset.icon=`copy`,o.textContent=`Cite`};o.hidden=!1,o.onclick=async()=>{clearTimeout(n);try{await navigator.clipboard.writeText(s.textContent),s.hidden=!0,o.dataset.icon=`check`,o.textContent=`Copied`,n=window.setTimeout(t,1800)}catch{t(),s.hidden=!s.hidden,s.hidden||(s.focus(),window.getSelection()?.selectAllChildren(s))}}}(function({markup:n,styles:i,script:r}){a();let e=document.querySelector(`iframe[data-demo]`);e.title=`${document.querySelector(`.heading h1`).textContent.trim()} · Interactive figure`;let o=document.documentElement,s=()=>o.classList.contains(`night`)?`dark`:`light`,c=()=>e.contentWindow?.postMessage({type:`demo:theme`,theme:s()},`*`),l=document.querySelector(`[data-demo-status]`),u=setTimeout(()=>{e.hasAttribute(`data-ready`)||(l.textContent=`The figure could not load. Reload the page to try again.`,e.hidden=!0,e.removeAttribute(`aria-busy`))},1e4);window.addEventListener(`message`,({source:n,data:i})=>{if(n!==e.contentWindow)return;if(i?.type===`demo:interact`)return t();if(i?.type!==`demo:height`||!Number.isFinite(i.height))return;clearTimeout(u);let r=String(Math.max(120,Math.min(4096,Math.ceil(i.height))));e.height!==r&&(e.height=r),e.hidden=!1,e.dataset.ready=``,e.removeAttribute(`aria-busy`),l.textContent=``}),new MutationObserver(c).observe(o,{attributes:!0,attributeFilter:[`class`]}),e.onload=c,e.srcdoc=`<!doctype html><html lang="en" data-theme="${s()}"><head>
    <meta charset="utf-8">
    <title>Interactive figure</title>
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src ${location.origin}/newsreader.woff2; img-src data:; base-uri 'none'; form-action 'none'">
    <style>@font-face {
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
  width: min(1080px, 88%);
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

${i}</style>
    </head><body>${n}<script>${r}<\/script><script>(() => {
  window.addEventListener("message", ({ source, data }) => {
    if (source !== parent || data?.type !== "demo:theme") return;
    if (data.theme === "light" || data.theme === "dark")
      document.documentElement.dataset.theme = data.theme;
  });
  // Pointer and focus events stop at the frame boundary.
  const interact = () => parent.postMessage({ type: "demo:interact" }, "*");
  window.addEventListener("pointerdown", interact, true);
  window.addEventListener("focus", interact);

  const report = () =>
    parent.postMessage(
      {
        type: "demo:height",
        height: Math.ceil(document.body.getBoundingClientRect().height),
      },
      "*",
    );
  document.fonts.ready.then(() => {
    report();
    new ResizeObserver(report).observe(document.body);
  });
})();
<\/script></body></html>`})({markup:`<main>
      <div class="toolbar">
        <div role="group" aria-label="Examples">
          <button data-example="paper" aria-pressed="true">Light &amp; dark</button>
          <button data-example="reverse" aria-pressed="false">Reverse</button>
          <button data-example="loss" aria-pressed="false">Contrast loss</button>
        </div>
        <button id="reset" aria-label="Reset" title="Reset">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M3 4v6h6M3 10a9 9 0 1 1 2 8" />
          </svg>
          <span>Reset</span>
        </button>
      </div>
      <noscript>Enable JavaScript to compare the two backgrounds.</noscript>
      <div id="canvases"></div>
      <template id="mark">
        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="65 112 404 300">
          <g fill-rule="evenodd">
            <path
              fill="#F05B50"
              d="M65 190H86V210H105V222H128V210H148V190H168V234H155V249H129V267H154V280H171V239H181V230H191V220H199V210H345V221H357V232H368V240H380V276H426V290H439V315H459V326H469V364H452V344H441V330H416V344H402V364H387V325H397V315H410V299H380V342H370V354H360V368H341V354H325V368H304V354H256V368H235V354H218V368H198V352H188V343H176V304H135V293H121V280H108V248H79V234H65Z M219 248H244V296H219Z M304 248H329V296H304Z"
            />
            <path
              fill="#B77516"
              d="M98 112H137V124H150V187H137V200H98V187H86V124H98ZM106 132V181H130V132Z M418 341H441V393H455V412H401V393H418V367H407V354H418Z"
            />
            <path
              fill="#8275BC"
              d="M221 112H255V124H267V136H279V124H292V112H326V124H339V166H326V179H292V166H279V155H267V166H255V179H221V166H208V124H221Z M224 132V160H251V151H261V141H251V132Z M323 132H296V141H286V151H296V160H323Z"
            />
          </g>
        </svg>
      </template>
      <template id="panel">
        <section>
          <div class="columns" aria-hidden="true">
            <span>Original · α = 1</span>
            <span class="factor"></span>
          </div>
          <div class="pair">
            <figure aria-label="Original body contrast">
              <figcaption><b></b></figcaption>
            </figure>
            <figure aria-label="Adjusted body contrast">
              <figcaption><b></b></figcaption>
            </figure>
          </div>
        </section>
      </template>
      <div class="adjust">
        <div class="slider">
          <div class="alpha-head">
            <label for="alpha">Alpha</label>
            <output id="value" for="alpha"></output>
            <button id="flip">Flip sign</button>
          </div>
          <input id="alpha" type="range" min="-2.5" max="2.5" step="0.01" />
          <div class="ticks" role="group" aria-label="Set alpha">
            <button data-alpha="-2.5">−2.5</button>
            <button data-alpha="-1">−1</button>
            <button data-alpha="0">0</button>
            <button data-alpha="1">1</button>
            <button data-alpha="2.5">2.5</button>
          </div>
        </div>
        <div class="colors">
          <label>
            Body
            <input type="color" id="source" />
            <span></span>
          </label>
          <label>
            Background 1
            <input type="color" />
            <span></span>
          </label>
          <label>
            Background 2
            <input type="color" />
            <span></span>
          </label>
        </div>
      </div>
      <div class="outcome" aria-live="polite">
        <p id="note"></p>
        <p id="direction"></p>
      </div>
      <details id="method">
        <summary>How it works</summary>
        <p class="lesson">
          At α = 0, the logo blends into the background. At 1, you see its original colors. Go past
          1 to amplify the difference, or try −1 to reverse it.
        </p>
        <div
          class="equation"
          role="math"
          aria-label="Raw color equals background plus alpha times the difference between source and background"
        >
          <i>C</i>
          <sub>raw</sub>
          =
          <i>C</i>
          <sub>b</sub>
          + α (
          <i>C</i>
          <sub>s</sub>
          −
          <i>C</i>
          <sub>b</sub>
          )
        </div>
        <div class="scale-head">
          <span>Drag either strip.</span>
          <output id="probe-value" for="probe"></output>
        </div>
        <div class="ribbons">
          <div class="axis" aria-hidden="true">
            <span>−2.5</span>
            <span>
              0
              <span>· Background</span>
            </span>
            <span>
              1
              <span>· Source</span>
            </span>
            <span>2.5</span>
          </div>
          <div class="track"><span></span></div>
          <div class="track"><span></span></div>
          <input type="range" id="probe" aria-label="Explore alpha on both color scales" />
        </div>
        <div class="ratio">
          <math
            aria-label="Contrast equals lighter luminance plus 0.05 divided by darker luminance plus 0.05"
          >
            <mtext>Contrast</mtext>
            <mo>=</mo>
            <mfrac>
              <mrow>
                <msub>
                  <mi>Y</mi>
                  <mtext>lighter</mtext>
                </msub>
                <mo>+</mo>
                <mn>0.05</mn>
              </mrow>
              <mrow>
                <msub>
                  <mi>Y</mi>
                  <mtext>darker</mtext>
                </msub>
                <mo>+</mo>
                <mn>0.05</mn>
              </mrow>
            </mfrac>
          </math>
          <span>
            We compare the body and its background after clipping in linear RGB. The examples use
            3∶1 as a reference.
          </span>
        </div>
      </details>
    </main>
`,styles:`:root {
  color-scheme: light dark;
  --ink: light-dark(#252437, #fff6e7);
  --paper: light-dark(#fffdf8, #191b2f);
  --quiet: light-dark(#615f70, #dcd9f0);
  --line: light-dark(#e3e0da, #393a52);
  --soft: light-dark(#f1eff9, #282843);
  --action: light-dark(#6656a4, #e6d5ff);
  color: var(--ink);
  background: var(--paper);
  font:
    16px/1.55 "Helvetica Neue",
    Arial,
    sans-serif;
  -webkit-text-size-adjust: 100%;
}
:root[data-theme="light"] {
  color-scheme: only light;
}
:root[data-theme="dark"] {
  color-scheme: only dark;
}
* {
  box-sizing: border-box;
}
body:has(> header) {
  display: flow-root;
  width: min(1080px, 88%);
  margin: auto;
}
.bar,
nav,
strong,
.toolbar,
.toolbar div,
label,
.adjust,
.colors,
.alpha-head,
#reset,
.ticks {
  display: flex;
  align-items: center;
}
.bar,
.toolbar,
.ticks,
.colors {
  justify-content: space-between;
}
.bar {
  height: 76px;
  border-bottom: 1px solid var(--line);
}
strong {
  letter-spacing: 0.08em;
  gap: 14px;
}
.bar i {
  width: 21px;
  height: 21px;
  background: var(--ink);
  border-radius: 50%;
  margin-right: 9px;
  box-shadow: 10px 0 #f28565;
}
nav {
  gap: 26px;
  font-size: 14px;
}
a {
  color: inherit;
  text-decoration: none;
}
a.external::after {
  content: "";
  display: inline-block;
  width: 0.8em;
  height: 0.8em;
  margin-left: 0.32em;
  background: currentColor;
  mask: url("data:image/svg+xml,%3Csvg viewBox='0 0 16 16' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2 14 14 2M6 2h8v8' stroke='black' stroke-width='1.6' fill='none'/%3E%3C/svg%3E")
    center / contain no-repeat;
}
nav a {
  padding: 12px 0;
}
@media (hover: hover) {
  a:hover,
  #reset:hover,
  .ticks button:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  .toolbar div button:hover {
    background-color: var(--soft);
  }
  #flip:enabled:hover {
    background-color: var(--line);
  }
}
h1 {
  font:
    normal clamp(36px, 4.5vw, 56px) / 1.05 Newsreader,
    Georgia,
    serif;
  letter-spacing: -0.032em;
  margin: 0 0 9px;
}
.intro {
  margin: 0;
  font-size: clamp(16px, 1.35vw, 18px);
  color: var(--quiet);
}
button,
input,
summary,
label:has(input),
a {
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: color-mix(in srgb, var(--action) 14%, transparent);
}
button {
  background: none;
  border: none;
  color: inherit;
  font: inherit;
  padding: 0;
}
:focus-visible {
  outline: 2px solid var(--action);
  outline-offset: 3px;
}
.toolbar {
  margin-bottom: 14px;
  font-size: 15px;
  font-weight: 500;
}
.toolbar div {
  gap: 4px;
}
.toolbar button,
#flip {
  min-height: 44px;
}
.toolbar div button {
  color: var(--quiet);
  border-radius: 22px;
  border-block: 4px solid transparent;
  background-clip: padding-box;
  padding-inline: 14px;
}
.toolbar div button[aria-pressed="true"] {
  background-color: var(--soft);
  color: var(--action);
}
#reset {
  justify-content: center;
  gap: 6px;
  min-width: 44px;
  color: var(--quiet);
}
#canvases,
.columns,
.pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  text-align: center;
}
#canvases {
  gap: 12px;
}
.columns {
  margin-bottom: 12px;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  color: var(--quiet);
}
.pair {
  padding: 30px 0 22px;
  border-radius: 12px;
}
figure {
  margin: 0;
}
figure svg {
  display: block;
  width: 62%;
  max-width: 157px;
  margin: auto;
}
figcaption {
  margin-top: 16px;
}
b,
output {
  font:
    500 18px/1.4 ui-monospace,
    Menlo,
    monospace;
}
.adjust {
  gap: 6%;
  margin-top: 20px;
  font-size: 15px;
  font-weight: 500;
}
.colors {
  padding-left: 6%;
  border-left: 1px solid var(--line);
  display: grid;
  gap: 2px;
}
.colors label {
  display: grid;
  grid-template-columns: 1fr 44px auto;
  align-items: center;
  font-size: 14px;
  font-weight: 400;
}
.colors span {
  color: var(--quiet);
  font:
    13px ui-monospace,
    Menlo,
    monospace;
}
input[type="color"] {
  appearance: none;
  margin: 0;
  padding: 8px;
  width: 44px;
  height: 44px;
  border: none;
  background: transparent;
  border-radius: 50%;
}
input::-webkit-color-swatch-wrapper {
  padding: 0;
}
input::-webkit-color-swatch {
  border: 1px solid color-mix(in srgb, var(--ink) 20%, transparent);
  border-radius: 50%;
}
input::-moz-color-swatch {
  border: 1px solid color-mix(in srgb, var(--ink) 20%, transparent);
  border-radius: 50%;
}
.slider {
  flex: 1;
  min-width: 0;
}
.alpha-head {
  gap: 12px;
}
#flip {
  margin-left: auto;
  padding: 0 14px;
  border-block: 5px solid transparent;
  background: var(--soft);
  background-clip: padding-box;
  color: var(--action);
  border-radius: 22px;
  font-size: 14px;
}
#flip:disabled {
  opacity: 0.5;
  cursor: default;
}
input[type="range"] {
  width: 100%;
  display: block;
  accent-color: var(--action);
  touch-action: pan-y;
  margin: 0;
  height: 44px;
}
.ticks {
  position: relative;
  color: var(--quiet);
  font-size: 13px;
}
.ticks button {
  min-height: 44px;
  min-width: 44px;
}
.ticks button:first-child {
  text-align: left;
}
.ticks button:last-child {
  text-align: right;
}
.ticks button:not(:first-child, :last-child) {
  position: absolute;
  left: var(--position);
  transform: translateX(-50%);
}
#direction {
  margin: 3px 0 0;
  text-wrap: pretty;
  color: var(--quiet);
  font-size: 14px;
}
#note {
  margin: 0;
  text-wrap: balance;
  font:
    21px/1.4 Newsreader,
    Georgia,
    serif;
}
.affiliation {
  padding: 22px 0;
  border-top: 1px solid var(--line);
  font-size: 13px;
  color: var(--quiet);
}
.heading {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 24px;
  margin: 38px 0 26px;
  padding-bottom: 28px;
  border-bottom: 1px solid var(--line);
}
.formula {
  display: grid;
  justify-items: center;
  gap: 9px;
  padding-inline: clamp(20px, 3vw, 48px);
  border-left: 1px solid var(--line);
}
math {
  font: 26px math;
}
.formula span {
  color: var(--quiet);
  font-size: 15px;
}
.outcome {
  container-type: inline-size;
  margin: 24px 0;
}
/* Keep the controls below the result still as either sentence wraps. */
@container (width < 26rem) {
  #note,
  #direction {
    min-height: 2lh;
  }
  #note {
    align-content: end;
  }
}
.lesson {
  color: var(--quiet);
  max-width: 72ch;
  text-wrap: pretty;
  margin: 0 0 20px;
}
.equation {
  display: none;
}
.credit {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  border-top: 1px solid var(--line);
  gap: 12px;
  padding: 24px 0;
  font-size: 13px;
  color: var(--quiet);
}
.credit a {
  white-space: nowrap;
  text-decoration: underline;
  text-underline-offset: 3px;
}
@media (max-width: 980px) {
  .heading {
    grid-template-columns: 1fr;
    gap: 18px;
    margin: 22px 0;
    padding-bottom: 18px;
  }
  .formula {
    display: flex;
    gap: 20px;
    padding: 0;
    border: 0;
    align-items: center;
    flex-wrap: wrap;
  }
  math {
    font-size: 22px;
  }
  .pair {
    padding: 22px 0 16px;
  }
  figcaption {
    margin-top: 12px;
  }
  .adjust {
    gap: 5%;
  }
  .colors {
    padding-left: 5%;
  }
}
@media (max-width: 700px) {
  .bar {
    height: 58px;
  }
  nav {
    font-size: 13px;
    gap: 16px;
  }
  h1 {
    font-size: clamp(25px, 8vw, 42px);
  }
  .intro {
    font-size: 15px;
    line-height: 1.4;
    text-wrap: balance;
  }
  .heading {
    margin: 22px 0 8px;
    padding-bottom: 12px;
  }
  .formula {
    display: none;
  }
  .toolbar {
    margin-bottom: 6px;
    font-size: clamp(13px, 3.6vw, 15px);
  }
  .toolbar div {
    gap: 0;
  }
  .toolbar div button {
    padding-inline: clamp(6px, 2.4vw, 14px);
  }
  #reset {
    margin-right: -10px;
  }
  #reset span {
    display: none;
  }
  #canvases {
    gap: 8px;
  }
  .columns {
    font-size: 13px;
    margin-bottom: 7px;
  }
  .pair {
    padding: 16px 0 12px;
  }
  figcaption {
    margin-top: 8px;
  }
  b {
    font-size: 16px;
  }
  .adjust {
    display: block;
    margin-top: 8px;
  }
  .colors {
    grid-template-columns: repeat(3, auto);
    border: none;
    padding: 0;
    margin: 10px 0 0;
  }
  .colors label {
    display: flex;
    flex-direction: column;
    gap: 0;
    font-size: clamp(12px, 3.5vw, 14px);
    min-width: 25vw;
  }
  .colors span {
    font-size: clamp(12px, 3vw, 13px);
  }
  #note {
    font-size: 19px;
  }
  .lesson {
    font-size: 15px;
  }
  .equation {
    display: block;
    font:
      clamp(20px, 5.6vw, 23px) Georgia,
      serif;
    margin: 0 0 20px;
  }
  .credit span {
    text-wrap: balance;
  }
  .outcome {
    margin: 14px 0;
  }
}

@media (max-width: 559px) {
  #canvases {
    grid-template-columns: 1fr;
    gap: 0;
  }
  section + section .columns {
    display: none;
  }
  .pair {
    border-radius: 12px 12px 0 0;
  }
  section + section .pair {
    border-radius: 0 0 12px 12px;
  }
  figure svg {
    width: min(24vw, 115px);
  }
}
@media (max-width: 360px) {
  .pair {
    padding: 12px 0 10px;
  }
}

#method {
  border-top: 1px solid var(--line);
}
#method[open] {
  padding-bottom: 22px;
}
#method summary {
  padding: 18px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 500;
}
#method summary::-webkit-details-marker {
  display: none;
}
#method summary::after {
  content: "+";
  font-size: 22px;
  line-height: 1;
}
#method[open] summary::after {
  content: "−";
}
.scale-head,
.ratio {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  color: var(--quiet);
  font-size: 15px;
}
.scale-head {
  margin: 0 0 20px;
}
#probe-value {
  color: var(--ink);
  white-space: nowrap;
}
.axis {
  position: absolute;
  inset: -26px 0 auto;
  font-size: 13px;
}
.axis > span {
  position: absolute;
}
.axis > span:nth-child(2) {
  left: 50%;
  transform: translateX(-50%);
}
.axis > span:nth-child(3) {
  left: 70%;
  transform: translateX(-50%);
}
.axis > span:last-child {
  right: 0;
}
.ribbons {
  position: relative;
  margin: 46px 0 50px;
}
.track {
  position: relative;
  height: 36px;
  margin-top: 32px;
  border-radius: 5px;
  box-shadow: inset 0 0 0 1px #8883;
}
.track::after {
  content: "";
  position: absolute;
  left: var(--position);
  top: -3px;
  bottom: -3px;
  width: 2px;
  background: #151515;
  box-shadow:
    0 0 0 2px white,
    0 0 0 3px #15151555;
  pointer-events: none;
}
#probe {
  position: absolute;
  inset: 0;
  height: 100%;
  width: 100%;
  margin: 0;
  opacity: 0;
  cursor: ew-resize;
}
.ribbons:has(:focus-visible) {
  outline: 2px solid var(--action);
  outline-offset: 5px;
}
.track span {
  position: absolute;
  top: 41px;
  color: var(--quiet);
  font:
    13px/1.5 ui-monospace,
    monospace;
}
.ratio {
  margin-top: 22px;
  justify-content: flex-start;
  gap: 32px;
}
.ratio math {
  font-size: 21px;
  color: var(--ink);
}
.ratio span {
  max-width: 54ch;
}
@media (max-width: 650px) {
  .ratio {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  .axis {
    font-size: 13px;
  }
  .axis span span {
    display: none;
  }
  .track span {
    font-size: 12px;
  }
  .scale-head,
  .ratio {
    font-size: 14px;
  }
}

.swatch {
  display: inline-block;
  width: 0.88em;
  height: 0.88em;
  vertical-align: -0.04em;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 32%, transparent);
}

@media (forced-colors: active) {
  .pair,
  .swatch,
  .track {
    forced-color-adjust: none;
  }
  .toolbar button[aria-pressed="true"] {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
}
`,script:`// Decode a six-digit sRGB hex color to three linear-light components.
function decode(hex) {
  return [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
}

// One expression covers contraction, expansion and reversal.
function rawChannel(source, background, alpha) {
  return background + alpha * (source - background);
}

// Clip in linear light. Keep this precision for the contrast calculation.
function composite(source, background, alpha) {
  return source.map((s, i) => {
    const raw = rawChannel(s, background[i], alpha);
    return Math.max(0, Math.min(1, raw));
  });
}

function encode(color) {
  return color.map((c) => {
    const encoded = c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
    return Math.round(255 * encoded);
  });
}

function luminance([r, g, b]) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(color, background) {
  const a = luminance(color);
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}


const examples = {
  paper: { colors: ["#f05b50", "#eeeeee", "#181818"], alpha: 1.1 },
  reverse: { colors: ["#e56b4f", "#b08a96", "#beaa80"], alpha: -1 },
  loss: { colors: ["#0000cf", "#ffff00", "#171722"], alpha: 1.4 },
};
const colors = Array.from(document.querySelectorAll('input[type="color"]'));
const [source, ...backgrounds] = colors;
const alpha = document.querySelector("#alpha");
const options = document.querySelectorAll("[data-example]");
const mark = document.querySelector("#mark").content;
const [, ...accents] = Array.from(mark.querySelectorAll("path"), (path) =>
  decode(path.getAttribute("fill")),
);
const panels = backgrounds.map((background, index) => {
  const panel = document.querySelector("#panel").content.firstElementChild.cloneNode(true);
  const label = "Background " + (index + 1);
  panel.setAttribute("aria-label", label);
  const figures = Array.from(panel.querySelectorAll("figure"), (figure) => {
    figure.prepend(mark.cloneNode(true));
    return { paths: figure.querySelectorAll("path"), ratio: figure.querySelector("b") };
  });
  document.querySelector("#canvases").append(panel);
  return {
    background,
    label,
    figures,
    pair: panel.querySelector(".pair"),
    factor: panel.querySelector(".factor"),
  };
});

const method = document.querySelector("#method");
const probe = document.querySelector("#probe");
const tracks = document.querySelectorAll(".track");
const min = Number(alpha.min);
const max = Number(alpha.max);
const position = (value) => (100 * (value - min)) / (max - min) + "%";
const steps = Math.round((max - min) / Number(alpha.step));
probe.min = alpha.min;
probe.max = alpha.max;
probe.step = alpha.step;
probe.oninput = () => {
  alpha.value = probe.value;
};
method.ontoggle = render;

function drawScales(ink, a) {
  document.querySelector("#probe-value").textContent = "α = " + a.toFixed(2);
  method.style.setProperty("--position", position(a));
  panels.forEach(({ background }, i) => {
    const bg = decode(background.value);
    const track = tracks[i];
    const key = source.value + background.value;
    if (key !== track.dataset.colors) {
      const stops = Array.from({ length: steps + 1 }, (_, step) => {
        const rgb = encode(composite(ink, bg, min + ((max - min) * step) / steps));
        return "rgb(" + rgb.join(",") + ")";
      });
      track.style.backgroundImage = "linear-gradient(to right," + stops.join(",") + ")";
      track.dataset.colors = key;
    }
    const clipped = ["R", "G", "B"].filter((_, j) => {
      const raw = rawChannel(ink[j], bg[j], a);
      return raw < -1e-12 || raw > 1 + 1e-12;
    });
    track.firstElementChild.textContent =
      background.value.toUpperCase() +
      " · " +
      (clipped.length ? clipped.join(", ") + " clipped" : "No clipping");
  });
}

function swatch(index) {
  const { background, label } = panels[index];
  const dot = document.createElement("span");
  dot.className = "swatch";
  dot.style.backgroundColor = background.value;
  dot.title = background.value.toUpperCase();
  dot.setAttribute("role", "img");
  dot.setAttribute("aria-label", label + ", " + dot.title);
  return dot;
}

function renderPanel({ background, pair, factor, figures }, original, a) {
  const canvas = decode(background.value);
  pair.style.background = background.value;
  pair.style.color =
    contrast([0, 0, 0], canvas) > contrast([1, 1, 1], canvas) ? "#000000" : "#ffffff";
  factor.textContent = "Adjusted · α = " + a.toFixed(2);
  const adjusted = original.map((color) => composite(color, canvas, a));
  const [before, after] = [original, adjusted].map((palette, i) => {
    const { paths, ratio } = figures[i];
    paths.forEach((path, j) => {
      path.style.fill = "rgb(" + encode(palette[j]).join(",") + ")";
    });
    const value = contrast(palette[0], canvas);
    ratio.textContent = value.toFixed(2) + ":1";
    return value;
  });
  const delta = after - before;
  const change = luminance(adjusted[0]) - luminance(original[0]);
  const light = Math.abs(change) < 1e-10 ? "unchanged" : change > 0 ? "lighter" : "darker";
  return {
    light,
    before,
    after,
    trend: Math.abs(delta) < 1e-10 ? "stays the same" : delta > 0 ? "rises" : "falls",
  };
}

function render() {
  const a = Number(alpha.value);
  const ink = decode(source.value);
  probe.value = a;
  if (method.open) drawScales(ink, a);
  document.querySelector("#flip").disabled = a === 0;
  document.querySelector("#direction").textContent =
    a < 0
      ? "Negative α reverses the color difference before clipping."
      : a === 0
        ? "Try −1 to move in the opposite direction."
        : a < 1
          ? "Each color falls between its source and background."
          : a === 1
            ? "Go past one to move colors away from each background."
            : "Colors move away from their backgrounds until they clip.";
  document.querySelector("#value").value = a.toFixed(2);
  for (const input of colors) input.nextElementSibling.textContent = input.value.toUpperCase();
  for (const button of options) {
    const match = colors.every(
      (input, i) => examples[button.dataset.example].colors[i] === input.value,
    );
    button.setAttribute("aria-pressed", String(match));
  }
  const original = [ink, ...accents];
  const changes = panels.map((panel) => renderPanel(panel, original, a));
  describe(changes, a);
}

function describe(changes, a) {
  const [first, second] = changes;
  if (a > 1 && first.light !== second.light) {
    document
      .querySelector("#direction")
      .replaceChildren(
        "The body is " + first.light + " on\\u00a0",
        swatch(0),
        " and " + second.light + " on\\u00a0",
        swatch(1),
        ".",
      );
  }
  const note = document.querySelector("#note");
  const crossings = changes.filter((item) => item.before < 3 && item.after >= 3);
  if (a === 0) {
    note.textContent = "At zero, both adjusted logos disappear.";
  } else if (a === 1) {
    note.textContent = "At one, both logos use the source colors.";
  } else if (crossings.length === 2) {
    note.textContent = "Contrast crosses 3∶1 on both backgrounds.";
  } else if (crossings.length === 1 && first.trend === second.trend) {
    const item = crossings[0];
    note.textContent = "Contrast passes 3∶1 on background " + (item === first ? "1" : "2") + ".";
  } else if (first.trend !== second.trend) {
    note.replaceChildren(
      "Contrast " + first.trend + " on\\u00a0",
      swatch(0),
      " and " + second.trend + " on\\u00a0",
      swatch(1),
      ".",
    );
  } else {
    note.textContent = "Contrast " + first.trend + " on both backgrounds.";
  }
}

function select(name) {
  colors.forEach((input, i) => {
    input.value = examples[name].colors[i];
  });
  alpha.value = examples[name].alpha;
  render();
}
for (const option of options) option.onclick = () => select(option.dataset.example);
for (const tick of document.querySelectorAll("[data-alpha]")) {
  tick.style.setProperty("--position", position(Number(tick.dataset.alpha)));
  tick.onclick = () => {
    alpha.value = tick.dataset.alpha;
    render();
  };
}
document.querySelector("#flip").onclick = () => {
  alpha.value = -Number(alpha.value);
  render();
};
let frame;
document.querySelector("main").oninput = () => {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = undefined;
    render();
  });
};
document.querySelector("#reset").onclick = () => select("paper");
document.querySelector('a[href="#method"]')?.addEventListener("click", () => {
  method.open = true;
});
select("paper");
`});