import"./sky-JL-SKtHi.js";import{i}from"./access-xm8aB4i9.js";import{r}from"./card-DZ6TyN3-.js";import{a}from"./directory-Cde5a299.js";async function t(){let t=document.querySelectorAll(`.credit a.author`);if(!t.length)return;let e=await a();if(e)for(let a of t){let t=e.profiles.find(i=>i.orcid&&`https://orcid.org/`+i.orcid===a.href);if(!t)continue;let n=i(a.textContent,()=>r(t));n.className=`author`,n.setAttribute(`aria-haspopup`,`dialog`),a.replaceWith(n)}}var e=document.querySelector(`button.cite`);if(e&&e.nextElementSibling instanceof HTMLElement){let i=e.nextElementSibling,r;e.hidden=!1,e.onclick=async()=>{clearTimeout(r);try{await navigator.clipboard.writeText(i.textContent),i.hidden=!0,e.textContent=`Copied ✓`,e.setAttribute(`aria-label`,`Copied BibTeX`),r=window.setTimeout(()=>{e.textContent=`Cite`,e.setAttribute(`aria-label`,`Copy BibTeX`)},1800)}catch{i.hidden=!i.hidden,i.hidden||(i.focus(),window.getSelection()?.selectAllChildren(i))}}}(function({title:i,question:r,markup:a,styles:e,script:n}){t(),i&&(document.querySelector(`.heading h1`).textContent=i),r&&(document.querySelector(`.heading .intro`).textContent=r);let o=document.querySelector(`iframe[data-demo]`);o.title=`${document.querySelector(`.heading h1`).textContent.trim()} · Interactive figure`;let s=document.documentElement,c=()=>s.classList.contains(`night`)?`dark`:`light`,l=()=>o.contentWindow?.postMessage({type:`demo:theme`,theme:c()},`*`),u=document.querySelector(`[data-demo-status]`),d=setTimeout(()=>{o.hasAttribute(`data-ready`)||(u.textContent=`The figure could not load. Reload the page to try again.`,o.hidden=!0,o.removeAttribute(`aria-busy`))},1e4);window.addEventListener(`message`,({source:i,data:r})=>{if(i!==o.contentWindow||r?.type!==`demo:height`||!Number.isFinite(r.height))return;clearTimeout(d);let a=String(Math.max(120,Math.min(4096,Math.ceil(r.height))));o.height!==a&&(o.height=a),o.hidden=!1,o.dataset.ready=``,o.removeAttribute(`aria-busy`),u.textContent=``}),new MutationObserver(l).observe(s,{attributes:!0,attributeFilter:[`class`]}),o.onload=l,o.srcdoc=`<!doctype html><html lang="en" data-theme="${c()}"><head>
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
  margin: 0;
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

${e}</style>
    </head><body>${a}<script>${n}<\/script><script>(() => {
  window.addEventListener("message", ({ source, data }) => {
    if (source !== parent || data?.type !== "demo:theme") return;
    if (data.theme === "light" || data.theme === "dark")
      document.documentElement.dataset.theme = data.theme;
  });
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
        <button id="reset">↺ Reset</button>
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
          <label>
            Background
            <input type="color" />
            <span></span>
          </label>
          <div class="pair">
            <figure>
              <figcaption>
                <span>Original · α = 1</span>
                <b></b>
              </figcaption>
            </figure>
            <figure>
              <figcaption>
                <span class="factor"></span>
                <b></b>
              </figcaption>
            </figure>
          </div>
        </section>
      </template>
      <div class="adjust">
        <label class="source">
          <span class="body-label">Body color</span>
          <input type="color" id="source" />
          <span></span>
        </label>
        <div class="slider">
          <div class="alpha-head">
            <label for="alpha">Alpha</label>
            <button id="flip">⇄ Flip sign</button>
            <output id="value" for="alpha"></output>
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
      </div>
      <div class="outcome" aria-live="polite">
        <p id="note"></p>
        <p id="direction"></p>
      </div>
      <details id="method">
        <summary>How it works</summary>
        <div class="scale-head">
          <span>Drag to see how the body color changes.</span>
          <output id="probe-value" for="probe"></output>
        </div>
        <div class="ribbons">
          <div class="axis" aria-hidden="true">
            <span>−2.5</span>
            <span>0 · Background</span>
            <span>1 · Source</span>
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
            We compare the crab body and its background using relative luminance after clipping in
            linear RGB.
          </span>
        </div>
      </details>
      <div class="reading">
        <div>
          <h2>One palette across backgrounds</h2>
          <p>
            Change either background. With one palette and a fixed α, the logo can get darker on one
            background and lighter on another.
          </p>
        </div>
        <div>
          <h2>Same arithmetic, wider range</h2>
          <p>
            The blend stays the same. Move α past one to amplify the color difference, or try −1 to
            reverse it.
          </p>
        </div>
      </div>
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
body {
  display: flow-root;
  width: min(1080px, 90%);
  margin: auto;
}
.bar,
nav,
strong,
.toolbar,
.toolbar div,
label,
.adjust,
.pair,
figcaption,
.ticks {
  display: flex;
  align-items: center;
}
.bar,
.toolbar,
.ticks,
.alpha-head {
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
  font-size: 14px;
}
.toolbar div {
  gap: 6px;
}
.toolbar div button {
  min-height: 44px;
  border-radius: 30px;
  border-block: 3px solid transparent;
  background-clip: padding-box;
  padding: 4px 15px;
}
.toolbar div button[aria-pressed="true"] {
  color: var(--paper);
  background-color: var(--ink);
}
#reset {
  min-height: 44px;
  min-width: 44px;
  text-align: right;
  color: var(--quiet);
}
#canvases {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
section {
  padding: 13px 24px 26px;
  border-radius: 12px;
}
label {
  gap: 9px;
  font-size: 14px;
  font-weight: 500;
}
label:has(input) {
  min-height: 44px;
}
label span,
b,
output {
  font:
    14px/1.4 ui-monospace,
    Menlo,
    monospace;
}
input[type="color"] {
  appearance: none;
  padding: 0;
  width: 26px;
  height: 26px;
  border: 1px solid currentColor;
  background: transparent;
  border-radius: 50%;
  overflow: hidden;
  color: inherit;
}
input::-webkit-color-swatch-wrapper {
  padding: 3px;
}
input::-webkit-color-swatch {
  border: 0;
  border-radius: 50%;
}
input::-moz-color-swatch {
  border: 3px solid transparent;
  border-radius: 50%;
}
section input {
  margin-left: auto;
}
.pair {
  margin-top: 13px;
}
figure {
  margin: 0;
  width: 50%;
  text-align: center;
}
svg {
  display: block;
  width: 70%;
  margin: auto;
  max-width: 157px;
  fill: currentColor;
}
figcaption {
  justify-content: center;
  flex-direction: column;
  gap: 2px;
  margin-top: 18px;
  font-size: 13px;
}
.adjust {
  gap: 6%;
  margin: 18px 0 0;
  align-items: center;
}
.source {
  display: grid;
  grid-template-columns: auto 1fr;
  padding-right: 6%;
  border-right: 1px solid var(--line);
}
.source input {
  margin-left: 0;
  width: 30px;
  height: 30px;
  grid-column: 1;
}
.slider {
  flex: 1;
  min-width: 0;
}
output {
  font-size: 18px;
  min-width: 9ch;
  text-align: right;
}
.alpha-head {
  display: flex;
  align-items: center;
}
#flip {
  margin-left: auto;
  padding: 0 12px;
  border-top: 5px solid transparent;
  border-bottom: 5px solid transparent;
  min-height: 44px;
  background: var(--soft);
  background-clip: padding-box;
  color: var(--action);
  border-radius: 22px;
  font-size: 13px;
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
.ticks button:nth-child(2),
.ticks button:nth-child(3),
.ticks button:nth-child(4) {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}
.ticks button:nth-child(2) {
  left: calc(30% + 3px);
}
.ticks button:nth-child(4) {
  left: calc(70% - 3px);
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
figcaption b {
  font-size: 19px;
  font-weight: 500;
}
.source span {
  font-size: 15px;
}
.source .body-label {
  grid-column: 1 / -1;
  font: inherit;
}
.outcome {
  margin: 10px 0 26px;
}
.reading {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6%;
  margin: 38px 0;
}
.reading h2 {
  margin: 0 0 10px;
  font:
    normal clamp(25px, 2.3vw, 31px) / 1.15 Newsreader,
    Georgia,
    serif;
  letter-spacing: -0.02em;
}
.reading p {
  margin: 0;
  color: var(--quiet);
  line-height: 1.6;
  text-wrap: pretty;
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
  section {
    padding: 9px 12px 18px;
  }
  figcaption {
    font-size: 12px;
    margin-top: 12px;
  }
  .adjust {
    gap: 5%;
  }
  .source {
    padding-right: 5%;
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
    font-size: clamp(26px, 8.2vw, 42px);
  }
  .intro {
    font-size: 15px;
    line-height: 1.35;
    text-wrap: balance;
  }
  .heading {
    margin: 18px 0 10px;
    gap: 13px;
    padding-bottom: 12px;
  }
  .formula {
    justify-content: space-between;
    gap: 4px;
  }
  math {
    font-size: clamp(17px, 5vw, 22px);
  }
  .formula span {
    font-size: clamp(11px, 3.2vw, 12px);
  }
  .toolbar {
    margin-bottom: 10px;
    font-size: clamp(12px, 3.2vw, 14px);
  }
  .toolbar div {
    gap: 0;
  }
  .toolbar div button {
    padding: 5px 1.8vw;
    border-block-width: 4px;
  }
  #canvases {
    grid-template-columns: 1fr;
    gap: 9px;
  }
  section {
    padding: 0 12px 12px;
  }
  .pair {
    margin-top: 0;
  }
  svg {
    width: min(22vw, 104px);
  }
  figcaption {
    margin-top: 8px;
    gap: 1px;
    font-size: 11px;
  }
  figcaption b {
    font-size: 15px;
  }
  label,
  label span,
  .source span {
    font-size: 13px;
  }
  .adjust {
    margin-top: 4px;
    display: block;
  }
  .source {
    display: flex;
    border: none;
    padding: 0;
    margin-bottom: 0;
  }
  .source input {
    margin-left: auto;
    width: 26px;
    height: 26px;
  }
  #note {
    font-size: 19px;
  }
  .reading {
    grid-template-columns: 1fr;
    gap: 22px;
    margin: 26px 0;
  }
  .reading p {
    font-size: 15px;
  }
  .credit span {
    text-wrap: balance;
  }
  .outcome {
    margin: 6px 0 20px;
  }
}

#method {
  border-block: 1px solid var(--line);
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
}
.axis {
  position: absolute;
  inset: -26px 0 auto;
  font-size: 13px;
}
.axis span {
  position: absolute;
}
.axis span:nth-child(2) {
  left: 50%;
  transform: translateX(-50%);
}
.axis span:nth-child(3) {
  left: 70%;
  transform: translateX(-50%);
}
.axis span:last-child {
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
    font-size: 11px;
  }
  .axis span:nth-child(2) {
    transform: translateX(-85%);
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
const source = document.querySelector("#source");
const alpha = document.querySelector("#alpha");
const options = document.querySelectorAll("[data-example]");
const panels = [0, 1].map((index) => {
  const panel = document.querySelector("#panel").content.firstElementChild.cloneNode(true);
  panel.setAttribute("aria-label", "Comparison " + (index + 1));
  const background = panel.querySelector("input");
  background.setAttribute("aria-label", "Background " + (index + 1));
  for (const figure of panel.querySelectorAll("figure")) {
    figure.prepend(document.querySelector("#mark").content.cloneNode(true));
  }
  const shapes = panel.querySelectorAll("svg");
  document.querySelector("#canvases").append(panel);
  return { panel, background, shapes, ratios: panel.querySelectorAll("b") };
});

const method = document.querySelector("#method");
const probe = document.querySelector("#probe");
const tracks = document.querySelectorAll(".track");
const min = Number(alpha.min);
const max = Number(alpha.max);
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
  method.style.setProperty("--position", (100 * (a - min)) / (max - min) + "%");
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
  const input = panels[index].background;
  const dot = document.createElement("span");
  dot.className = "swatch";
  dot.style.backgroundColor = input.value;
  dot.title = input.value.toUpperCase();
  dot.setAttribute("role", "img");
  dot.setAttribute("aria-label", input.getAttribute("aria-label") + ", " + dot.title);
  return dot;
}

function renderPanel({ panel, background, shapes, ratios }, ink, a) {
  const canvas = decode(background.value);
  panel.style.background = background.value;
  panel.style.color =
    contrast([0, 0, 0], canvas) > contrast([1, 1, 1], canvas) ? "#000000" : "#ffffff";
  panel.querySelector(".factor").textContent = "Adjusted · α = " + a.toFixed(2);
  const output = composite(ink, canvas, a);
  const values = [ink, output].map((color, i) => {
    shapes[i].querySelectorAll("path").forEach((path, j) => {
      let fill = color;
      if (j !== 0) {
        const original = decode(path.getAttribute("fill"));
        fill = i === 0 ? original : composite(original, canvas, a);
      }
      path.style.fill = "rgb(" + encode(fill).join(",") + ")";
    });
    const ratio = contrast(color, canvas);
    ratios[i].textContent = ratio.toFixed(2) + ":1";
    return ratio;
  });
  const delta = values[1] - values[0];
  const change = luminance(output) - luminance(ink);
  const light = Math.abs(change) < 1e-10 ? "unchanged" : change > 0 ? "lighter" : "darker";
  return {
    light,
    before: values[0],
    after: values[1],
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
          ? "Each adjusted color lies between its background and the source."
          : a === 1
            ? "Move past one to expand the difference from each background."
            : "The same source moves farther from each background until channels reach their limits.";
  document.querySelector("#value").value = "α " + a.toFixed(2);
  const colors = [source, ...panels.map((p) => p.background)];
  for (const input of colors) input.nextElementSibling.textContent = input.value.toUpperCase();
  for (const button of options) {
    const match = colors.every(
      (input, i) => examples[button.dataset.example].colors[i] === input.value,
    );
    button.setAttribute("aria-pressed", String(match));
  }
  const changes = panels.map((panel) => renderPanel(panel, ink, a));
  describe(changes, a);
}

function describe(changes, a) {
  const [first, second] = changes;
  if (a > 1 && first.light !== second.light) {
    document
      .querySelector("#direction")
      .replaceChildren(
        "At α = " + a.toFixed(2) + ", the body is " + first.light + " on\\u00a0",
        swatch(0),
        " and " + second.light + " on\\u00a0",
        swatch(1),
        ".",
      );
  }
  const note = document.querySelector("#note");
  const crossings = changes.filter((item) => item.before < 3 && item.after >= 3);
  if (a === 0) {
    note.textContent = "At zero, both adjusted logos disappear into the background.";
  } else if (a === 1) {
    note.textContent = "At one, the same source colors appear on both backgrounds.";
  } else if (crossings.length === 2) {
    note.textContent = "Body contrast crosses 3∶1 on both backgrounds.";
  } else if (crossings.length === 1 && first.trend === second.trend) {
    const item = crossings[0];
    note.textContent =
      "Body contrast passes 3∶1 on the " + (item === first ? "first" : "second") + " background.";
  } else if (first.trend !== second.trend) {
    note.replaceChildren(
      "Body contrast " + first.trend + " on\\u00a0",
      swatch(0),
      " and " + second.trend + " on\\u00a0",
      swatch(1),
      ".",
    );
  } else {
    note.textContent = "Body contrast " + first.trend + " on both backgrounds.";
  }
}

function select(name) {
  [source.value, panels[0].background.value, panels[1].background.value] = examples[name].colors;
  alpha.value = examples[name].alpha;
  render();
}
for (const option of options) option.onclick = () => select(option.dataset.example);
for (const tick of document.querySelectorAll("[data-alpha]")) {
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