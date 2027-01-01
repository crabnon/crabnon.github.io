import"./sky-Bag4Mxxw.js";import{t}from"./host-CEVrQPNb.js";import{t as e}from"./figure-re2-moLUJrMR.js";t({markup:e,styles:`:root {
  color-scheme: light dark;
  --paper: light-dark(#fffdf8, #191b2f);
  --ink: light-dark(#252437, #fff6e7);
  --quiet: light-dark(#615f70, #dcd9f0);
  --line: light-dark(#e3e0da, #393a52);
  --soft: light-dark(#f1eff9, #282843);
  --action: light-dark(#6656a4, #e6d5ff);
  --signal: light-dark(#c13f37, #ff877b);
  background: var(--paper);
  color: var(--ink);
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
  width: min(880px, 88%);
  margin: 0 auto 32px;
}
header,
main {
  max-width: 880px;
  margin: auto;
}
header {
  text-align: center;
  padding-top: clamp(10px, 2vw, 28px);
  border-bottom: 1px solid var(--line);
  margin-top: 38px;
  padding-bottom: clamp(28px, 4vw, 52px);
}
h1,
h2,
h3 {
  margin: 0;
  font:
    400 34px/1.13 Newsreader,
    Georgia,
    serif;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
h1 {
  font-size: clamp(26px, 4.2vw, 41px);
  line-height: 1.05;
  letter-spacing: -0.032em;
}
header p {
  max-width: 660px;
  margin: 14px auto 0;
  text-wrap: balance;
  font-size: clamp(16px, 1.35vw, 18px);
}
@media (max-width: 700px) {
  header {
    margin-top: 22px;
  }
  header p {
    font-size: 15px;
    line-height: 1.4;
    text-wrap: balance;
  }
}
h2 {
  font-size: clamp(29px, 3.6cqw, 37px);
}
h3 {
  font-size: clamp(23px, 2.7cqw, 28px);
}
p {
  margin: 10px 0 0;
  color: var(--quiet);
  font-size: clamp(16px, 2cqw, 18px);
  text-wrap: pretty;
}
main {
  --a: light-dark(#155c8c, #88cbff);
  --b: light-dark(#ad3625, #ff9985);
  --c: light-dark(#716c7f, #c6bfde);
  --dense: light-dark(#215994, #91c9ff);
  --sparse: light-dark(#8b4c10, #ffc885);
  --good: light-dark(#096747, #83e7bf);
  --rose: color-mix(in srgb, var(--b) 8%, var(--paper));
  --section-space: clamp(36px, 6cqw, 56px);
  --figure-space: clamp(18px, 2.6cqw, 27px);
  --gutter: clamp(14px, 2cqw, 20px);
  container-type: inline-size;
  font-variant-numeric: tabular-nums;
}
strong {
  color: var(--ink);
  font-weight: 600;
}
b {
  color: var(--b);
}
section {
  padding: var(--section-space) 0;
}
section > h2 + p,
.intro .example {
  text-wrap: balance;
  max-width: 64ch;
  margin: 12px auto 0;
}
.intro .example strong:not([class]) {
  color: var(--ink);
}
.intro .example {
  max-width: 68ch;
}
.intro,
.experiment {
  padding-bottom: 0;
}
.ways {
  padding-bottom: var(--figure-space);
}
section + section,
details {
  border-top: 1px solid var(--line);
}
.intro {
  text-align: center;
}
.intro strong {
  color: var(--source);
}
.intro .query {
  font:
    400 clamp(20px, 2.4cqw, 26px) / 1.3 Newsreader,
    Georgia,
    serif;
  color: var(--ink);
}
.spaces {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--gutter);
  margin: var(--figure-space) 0;
  text-align: left;
}
.spaces figure {
  color: var(--source);
  border-radius: 18px;
  background: color-mix(in srgb, currentColor 5%, var(--paper));
  overflow: hidden;
  container-type: inline-size;
}
.spaces figcaption {
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 16px 5cqw 12px;
  font-size: clamp(18px, 4.6cqw, 22px);
  font-weight: 600;
}
.spaces figcaption span {
  font-size: clamp(13px, 3.5cqw, 16px);
  font-weight: 400;
  color: var(--quiet);
}
.spaces svg {
  display: block;
  width: 100%;
  font:
    600 17px "Helvetica Neue",
    Arial,
    sans-serif;
  fill: currentColor;
}
.point text:first-of-type {
  text-anchor: middle;
  dominant-baseline: central;
  fill: var(--paper);
  font-size: 16px;
}
.point text:last-child {
  font-weight: 400;
  fill: var(--ink);
}
.terms {
  height: 45cqw;
  display: grid;
  grid-template-rows: repeat(3, 1fr);
  padding: 2cqw 5cqw 4cqw;
  font-size: clamp(14px, 4cqw, 19px);
}
.terms div {
  display: flex;
  align-items: center;
  gap: 3cqw;
  color: var(--ink);
}
.terms div + div {
  border-top: 1px solid color-mix(in srgb, var(--source) 18%, transparent);
}
.terms strong {
  background: var(--source);
  color: var(--paper);
  text-align: center;
  width: 6cqw;
  line-height: 6cqw;
  border-radius: 4px;
  font-size: clamp(12px, 3.6cqw, 17px);
}
.terms mark {
  background: color-mix(in srgb, var(--source) 13%, var(--paper));
  color: var(--source);
  padding: 3px 1cqw;
  border-radius: 4px;
  font-weight: 600;
}

.spaces .range {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 10px 5cqw 14px;
  border-top: 1px solid color-mix(in srgb, currentColor 14%, transparent);
  font-size: clamp(14px, 3.8cqw, 17px);
}
.range strong {
  font-variant-numeric: tabular-nums;
}
.intro .insight {
  margin-top: 16px;
  font:
    400 clamp(20px, 2.4cqw, 25px) / 1.3 Newsreader,
    Georgia,
    serif;
  letter-spacing: -0.025em;
  color: var(--ink);
  text-wrap: balance;
}
.insight strong {
  color: var(--ink);
  background: linear-gradient(
    transparent 75%,
    color-mix(in srgb, var(--action) 17%, transparent) 75%
  );
}
.scale-note,
.full-method {
  margin-top: var(--figure-space);
}
.scale-note > div {
  max-width: 700px;
  margin-inline: auto;
  text-align: left;
}
.scale-note p {
  font-size: 16px;
  margin-top: 0;
}
.scale-note table {
  border-collapse: collapse;
  width: 100%;
  margin: 20px auto;
  font-size: 16px;
  text-align: center;
}
.scale-note th,
.scale-note td {
  padding: 10px 0;
  border-bottom: 1px solid var(--line);
}
.scale-note th:first-child {
  text-align: left;
}
.scale-note th {
  font-weight: 500;
}
.scale-note thead,
.scale-note caption {
  color: var(--quiet);
  font-size: 14px;
}
.scale-note caption {
  caption-side: bottom;
  padding-top: 8px;
}
.scale-note tr strong {
  color: var(--source);
}
@container (max-width:550px) {
  .scale-note th,
  .scale-note td,
  .scale-note caption {
    font-size: 13px;
  }
  .scale-note p {
    font-size: 15px;
  }
}
figure {
  margin: 0;
  min-width: 0;
}
.dense,
.illustration > :first-child {
  --source: var(--dense);
}
.sparse,
.illustration > :last-child {
  --source: var(--sparse);
}
.illustration > div > :first-child {
  color: var(--source);
  font-weight: 600;
}

i {
  font:
    600 18px Georgia,
    serif;
  display: inline-block;
  width: 1.4em;
}
.ways,
.experiment,
.evidence {
  text-align: center;
}
.columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--gutter);
  margin: var(--figure-space) 0 0;
  text-align: left;
}
.columns figure {
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: clamp(16px, 2.4cqw, 25px);
}
small {
  font:
    600 15px Arial,
    sans-serif;
  color: var(--action);
  float: right;
  letter-spacing: 0;
  margin-top: 7px;
}
.columns p {
  font-size: clamp(15px, 1.6cqw, 17px);
  min-height: 3.1em;
  margin: 10px 0 16px;
}
.illustration {
  display: grid;
  align-content: center;
  gap: 12px;
  height: 94px;
}
.scale,
.ranks {
  display: grid;
  align-items: center;
  gap: 9px;
  height: 35px;
  grid-template-columns: max(18%, 48px) 12% 7% 1fr 13%;
}
.scale span:nth-child(2),
.scale b,
.ranks span:last-child {
  text-align: right;
}
.scale span:nth-child(3) {
  color: var(--quiet);
}
.scale > div {
  border-radius: 4px;
  overflow: hidden;
  background: color-mix(in srgb, var(--source) 10%, var(--paper));
  height: 12px;
}
.scale > div > div {
  height: 100%;
  background: var(--source);
}
.scale b {
  color: var(--source);
}
.ranks {
  grid-template-columns: max(18%, 48px) repeat(3, 1fr) 13%;
}
.ranks > :nth-child(n + 2):nth-child(-n + 4) {
  text-align: center;
  background: color-mix(in srgb, var(--source) 5%, var(--paper));
  line-height: 34px;
  border-radius: 5px;
}
.ranks b:nth-child(3) {
  color: var(--source);
  background: color-mix(in srgb, var(--source) 8%, var(--paper));
  border: 1px solid var(--source);
}
.ranks span:last-child {
  color: var(--source);
  font-weight: 600;
}
.columns figcaption {
  font-size: 15px;
  color: var(--quiet);
  margin-top: 12px;
}
dl {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 10px 6px;
  margin: 16px 0 0;
  padding-top: 16px;
  border-top: 1px solid var(--line);
}
.good {
  color: var(--good);
}
.bad {
  color: var(--b);
}
dd {
  margin: 0;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  font-weight: 700;
  font-size: 18px;
  border-radius: 50%;
  background: color-mix(in srgb, currentColor 10%, var(--paper));
}
.research-question {
  border-bottom: 1px solid var(--line);
  padding: clamp(26px, 4cqw, 42px) 0;
  background: radial-gradient(
    ellipse at center,
    color-mix(in srgb, var(--good) 5%, transparent),
    transparent 70%
  );
  font-size: clamp(25px, 4.2cqw, 43px);
  line-height: 1.18;
  text-align: center;
}
.research-question em {
  color: var(--good);
  margin-inline-end: 0.1em;
}
@container (min-width:560px) {
  .research-question span {
    display: block;
  }
}
@container (max-width:710px) {
  .spaces {
    grid-template-columns: 1fr;
    max-width: 500px;
    margin: 18px auto;
    gap: 12px;
  }
  .spaces figure {
    margin: 0;
    width: 100%;
  }
}
@container (max-width:380px) {
  dl {
    font-size: 14px;
  }
}
.motivation,
.evidence > p,
details p {
  max-width: 660px;
  margin-inline: auto;
}
.method {
  font-size: 14px;
  color: var(--quiet);
  font-weight: 600;
  margin-bottom: 9px;
}
.ours .method,
.ours p strong {
  color: var(--good);
}
.columns .ours {
  border-color: var(--good);
  box-shadow: inset 0 0 0 1px var(--good);
  background: linear-gradient(var(--tint), transparent 200px);
}
.experiment figure:first-child figcaption strong {
  color: var(--signal);
}
.target-hit output::before {
  content: "✓" / "";
  display: inline-grid;
  place-content: center;
  border-radius: 50%;
  color: var(--paper);
  background: var(--good);
  font-size: 0.7em;
  width: 1.4em;
  height: 1.4em;
  margin-right: 8px;
  vertical-align: 0.1em;
}
.target-hit .graph {
  background: color-mix(in srgb, var(--good) 13%, var(--paper));
}
.target-hit figcaption strong {
  color: var(--good);
}

.experiment figure:first-child p strong {
  color: var(--action);
}
.pipeline {
  display: block;
  width: 100%;
  font:
    18px "Helvetica Neue",
    Arial,
    sans-serif;
  text-anchor: middle;
  fill: var(--ink);
  margin-bottom: 8px;
}
.pipeline rect {
  fill: var(--paper);
  stroke: var(--line);
  stroke-width: 1.5;
}
.pipeline path {
  fill: none;
  stroke: var(--quiet);
  stroke-width: 1.5;
}
.pipeline polygon {
  fill: var(--quiet);
}
.pipeline .title {
  font-weight: 600;
}
.pipeline .hot {
  fill: var(--b);
  font-weight: 600;
}
.pipeline .list-step {
  fill: var(--soft);
  stroke: var(--action);
}
.pipeline .doc-step {
  fill: var(--tint);
  stroke: var(--b);
}
.pipeline .dense {
  fill: var(--dense);
  font-weight: 600;
}
.pipeline .sparse {
  fill: var(--sparse);
  font-weight: 600;
}
.pipeline .percent {
  font-size: 27px;
  fill: var(--action);
  font-weight: 600;
}
.graph,
.controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.experiment {
  --b: var(--good);
  --tint: color-mix(in srgb, var(--good) 6%, var(--paper));
}
.experiment h2 span {
  display: inline-block;
}
.experiment h2 em {
  margin-right: 0.08em;
  white-space: nowrap;
  color: var(--action);
}
.experiment h2 span:last-child em {
  color: var(--good);
}
.experiment h2 svg {
  width: 0.82em;
  height: 0.82em;
  margin-right: 0.12em;
  vertical-align: -0.06em;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.experiment input {
  accent-color: var(--winner);
}
.adjust {
  min-height: 112px;
  margin-block: 10px 16px;
}
.ends {
  display: flex;
  justify-content: space-between;
  color: var(--quiet);
  font-size: 14px;
}
.automatic {
  display: grid;
  align-content: center;
  gap: 12px;
  text-align: center;
}
.switch {
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: var(--soft);
  border-radius: 24px;
  padding: 3px;
}
.switch button {
  color: var(--quiet);
  background: transparent;
  border: 0;
}
.switch [aria-pressed="true"] {
  background: var(--paper);
  color: var(--ink);
  font-weight: 600;
  box-shadow: 0 1px 4px #0002;
}
.fixed {
  color: var(--quiet);
  font-size: 14px;
}
.graph output {
  color: var(--winner);
  font-size: clamp(21px, 2.7cqw, 29px);
  letter-spacing: -0.03em;
}
.graph {
  background: color-mix(in srgb, var(--winner) 8%, var(--paper));
  border-radius: 7px;
  padding: 6px 12px;
  margin-bottom: 8px;
}
.bars > div:not(.leading) span::before {
  opacity: 0.58;
}

.bars > div {
  display: grid;
  grid-template-columns: 1em 1fr 5ch;
  align-items: center;
  gap: 10px;
  height: 35px;
  text-align: right;
}
.bars i {
  width: auto;
}
.bars .leading {
  color: var(--winner);
  font-weight: 600;
}
.bars span {
  height: 13px;
  background: var(--soft);
  border-radius: 3px;
  overflow: hidden;
}
.bars span::before {
  content: "";
  display: block;
  width: var(--width);
  height: 100%;
  background: var(--c);
}
.bars div:first-child span::before {
  background: var(--a);
}
.bars div:nth-child(2) span::before {
  background: var(--b);
}
output {
  color: var(--action);
  font-weight: 600;
}
.controls {
  font-size: 15px;
}
input,
button,
summary {
  min-height: 44px;
  min-width: 44px;
  cursor: pointer;
  font: inherit;
  touch-action: manipulation;
}
input {
  width: 100%;
  margin: 0 auto;
  display: block;
  touch-action: pan-y;
  accent-color: var(--action);
}
button {
  background: var(--soft);
  background-clip: padding-box;
  border: 4px solid transparent;
  padding: 0 13px;
  border-radius: 24px;
  color: var(--action);
  font-size: 14px;
}
button:hover {
  text-decoration: underline;
}
:focus-visible {
  outline: 2px solid var(--action);
  outline-offset: 2px;
}
.takeaway {
  max-width: 65ch;
  margin: var(--figure-space) auto 0;
  text-wrap: balance;
}
.flow {
  padding: 0 3%;
  text-align: center;
}
.story {
  display: grid;
  grid-template-columns: 21% 5% 48% 5% 21%;
  align-items: center;
}
.story button {
  display: grid;
  justify-items: center;
  gap: 5px;
  padding: 12px 0;
  background: transparent;
  border: 0;
  font-size: clamp(14px, 1.6cqw, 16px);
  font-weight: 600;
  letter-spacing: -0.02em;
}
.story button:hover {
  background: var(--soft);
  text-decoration: none;
}
.story span {
  margin-top: 10px;
  color: var(--ink);
}
.story small {
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0;
  color: inherit;
}

.paths > strong {
  display: block;
  font-size: 16px;
  margin-bottom: 14px;
  color: var(--teal);
}
.steps {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 26px;
  position: relative;
}
.steps button {
  position: relative;
  align-content: start;
  border-radius: 16px;
  background: color-mix(in srgb, currentColor 6%, var(--paper));
  padding: 12px 4px;
}
.steps button:hover {
  box-shadow: inset 0 0 0 1px currentColor;
}
.steps svg {
  max-width: 160px;
}
.steps span {
  margin-top: 2px;
}
.steps small {
  font-size: 13px;
}
.steps .expand,
.steps .margins {
  color: var(--dense);
}
.anchor {
  color: var(--sparse);
}
.boost {
  color: var(--good);
}
.steps .expand::after,
.steps .anchor::after,
.steps .margins::after {
  position: absolute;
  content: "→" / "";
  left: 100%;
  width: 26px;
  top: calc(50% - 13px);
  font-size: 18px;
  line-height: 26px;
}
.steps .margins::after {
  content: "↓" / "";
  top: 100%;
  left: calc(50% - 13px);
  color: var(--good);
}

.fusion {
  color: var(--good);
}
.story svg,
.stage-content svg {
  width: 100%;
  max-width: 220px;
  height: auto;
  stroke-linejoin: round;
  stroke-linecap: round;
  text-anchor: middle;
  font:
    600 16px -apple-system,
    BlinkMacSystemFont,
    sans-serif;
}
.bridge {
  height: 2px;
  background: var(--line);
  position: relative;
  bottom: 34px;
}
.bridge:after {
  content: "";
  position: absolute;
  right: 0;
  top: -4px;
  width: 8px;
  height: 8px;
  border: solid var(--quiet);
  border-width: 2px 2px 0 0;
  transform: rotate(45deg);
}
.replay {
  max-width: 290px;
  margin: 24px auto 0;
}
.flow[data-applied="true"] .move-b {
  transform: translateX(-62px);
}
.flow[data-applied="true"] .move-c {
  transform: translateX(62px);
}
.flow[data-applied="false"] .last-line,
.flow[data-applied="false"] .lift {
  opacity: 0;
}
.flow[data-applied="false"] .move-b rect {
  fill: var(--sparse);
}
.flow[data-applied="false"] .fusion {
  color: var(--quiet);
}
@media (prefers-reduced-motion: no-preference) {
  .story .move-b,
  .story .move-c,
  .story .lift,
  .story svg {
    transition:
      transform 0.42s,
      opacity 0.3s;
  }
  .story button:hover svg {
    transform: translateY(-4px);
  }
}
.story button,
.flow > section {
  scroll-margin-top: 110px;
}
.story button[aria-expanded="true"] {
  box-shadow: inset 0 0 0 1.5px currentColor;
  background: color-mix(in srgb, currentColor 9%, var(--paper));
}
.story button[aria-expanded="true"]::before {
  content: "−" / "";
}
.flow > section {
  position: relative;
  max-width: 740px;
  margin: 24px auto 0;
  padding: clamp(18px, 3cqw, 28px) 0 0;
  text-align: left;
  border-top: 1px solid var(--line);
}
.flow > section:focus {
  outline: none;
}
.dismiss {
  position: absolute;
  right: 0;
  top: clamp(9px, 2cqw, 18px);
  padding: 0;
  font-size: 22px;
  line-height: 1;
}
.dismiss:hover {
  text-decoration: none;
  color: var(--ink);
}
.stage-content {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 24%;
  column-gap: 24px;
  align-items: start;
}
.stage-content strong {
  grid-column: 1 / -1;
  padding-right: 48px;
  color: var(--stage);
  font-size: 15px;
}
.stage-content svg {
  grid-area: 2 / 2 / 5;
  align-self: center;
  color: var(--stage);
}
.stage-content h3 {
  grid-column: 1;
  font-size: clamp(24px, 3.4cqw, 30px);
  margin: 10px 0 0;
}
.stage-content p {
  font-size: 16px;
  margin: 12px 0 0;
}
.stage-content .instance {
  border-left: 2px solid var(--stage);
  padding-left: 14px;
  color: var(--ink);
}
@container (max-width: 620px) {
  .stage-content {
    display: block;
  }
  .stage-content svg {
    display: block;
    width: 144px;
    margin: 16px auto;
  }
}
.math-note var {
  font:
    italic 1.1em Georgia,
    serif;
  color: var(--ink);
}
.math-note {
  grid-column: 1 / -1;
  text-align: center;
  margin-top: 20px;
  border-radius: 14px;
  background: var(--soft);
  padding: clamp(10px, 2cqw, 20px);
}
.math-note math {
  font-size: 19px;
  margin: 6px auto;
  color: var(--ink);
}
@container (min-width: 680px) {
  .math-note:has(math + math) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
  .math-note math {
    margin-inline: 0;
  }
  .math-note p {
    grid-column: 1 / -1;
  }
}
.math-note p {
  font-size: 14px;
  margin-top: 10px;
}
@container (max-width:800px) {
  .story {
    grid-template-columns: 1fr;
    gap: 6px;
  }
  .story > button {
    grid-template-columns: 40% 1fr;
    gap: 2px;
    padding: 8px 0;
    text-align: left;
    justify-items: start;
    font-size: clamp(14px, 4cqw, 18px);
  }
  .story > button svg {
    grid-row: 1/3;
    max-width: 150px;
    justify-self: center;
  }
  .story > button span {
    align-self: end;
    margin: 0;
  }
  .story > button small {
    align-self: start;
    font-size: 13px;
  }
  .bridge {
    width: 20px;
    bottom: 0;
    left: calc(50% - 10px);
    transform: rotate(90deg);
  }
  .steps button {
    font-size: clamp(13px, 3cqw, 16px);
  }
  .steps small {
    font-size: 12px;
  }
  .steps svg {
    max-width: 130px;
  }
  .paths > strong {
    margin-top: 10px;
  }
  .math-note math {
    font-size: 16px;
  }
  .replay {
    margin-top: 14px;
  }
  .flow {
    padding: 0;
  }
}
.evidence {
  padding-bottom: var(--figure-space);
}
.comparisons,
.bound {
  max-width: 820px;
  margin: var(--figure-space) auto 0;
}
.comparisons {
  padding-inline: 4cqw;
}
.comparisons > div {
  display: grid;
  grid-template-columns: 0.8fr 1.5fr 0.7fr;
  gap: 12px;
  align-items: center;
  text-align: left;
  padding: 12px 18px;
  border-radius: 12px;
}
.comparisons > div + div {
  background: color-mix(in srgb, var(--good) 6%, var(--paper));
}
.comparisons span:nth-child(2) {
  color: var(--quiet);
  text-align: left;
}
.comparisons strong {
  color: var(--good);
  text-align: right;
  font-size: clamp(20px, 2.4cqw, 25px);
  letter-spacing: -0.02em;
}
.benchmark {
  text-align: center;
}
.benchmark > p {
  max-width: 65ch;
  margin-inline: auto;
  text-wrap: balance;
}
.comparisons > div:first-child strong {
  color: var(--quiet);
  font-weight: 500;
}
.evidence > p:first-of-type {
  font-size: clamp(16px, 2cqw, 18px);
}
.evidence > p strong {
  color: var(--good);
}
.evidence .sample {
  font-size: 14px;
}
.matrix {
  margin: 14px auto 18px;
  width: calc(100% - 12px);
  max-width: 760px;
  table-layout: fixed;
  border-spacing: 6px;
  text-align: center;
  line-height: 1.3;
}
.matrix caption {
  caption-side: bottom;
  color: var(--quiet);
  font-size: 14px;
  padding-top: 6px;
}
.matrix th,
.matrix td {
  padding: 10px 0;
  border-radius: 10px;
  font-weight: 600;
}
.matrix th {
  font-size: 16px;
}
.matrix thead th:first-child,
.matrix tbody th,
.matrix tfoot th {
  text-align: left;
}

.matrix .rg,
.matrix tbody th,
.matrix tfoot th {
  color: var(--purple);
}
.matrix .ri,
.matrix thead tr:last-child th[scope="col"]:not(.rg) {
  color: var(--teal);
}
.matrix tbody th,
.matrix thead tr:last-child th:nth-child(2),
.matrix thead tr:last-child th:nth-child(3) {
  background: color-mix(in srgb, currentColor 10%, var(--paper));
  text-align: center;
}
.matrix .rg,
.matrix tfoot th {
  text-align: center;
}
.matrix tfoot th,
.matrix .ri:last-child {
  font-size: 14px;
}
.matrix tbody td {
  padding: 13px 0;
  font-size: clamp(20px, 2.8cqw, 29px);
  font-weight: 500;
  background: color-mix(in srgb, var(--ink) 4%, var(--paper));
}

.matrix tbody td:last-child {
  background: transparent;
  font-size: clamp(18px, 2.4cqw, 24px);
  color: var(--ink);
  font-weight: 700;
}
.matrix tfoot td {
  font-size: 18px;
  color: var(--quiet);
}
.benchmark .finding strong {
  color: var(--teal);
}
.benchmark .cost {
  font-size: 16px;
}
.benchmark .cost strong {
  color: var(--purple);
}
@container (max-width:550px) {
  .matrix {
    border-spacing: 3px;
  }
  .matrix th,
  .matrix caption {
    font-size: 13px;
  }
  .matrix .rg {
    font-size: 12px;
    overflow-wrap: anywhere;
  }
  .matrix tfoot th,
  .matrix .ri:last-child {
    font-size: 12px;
    overflow-wrap: anywhere;
  }
  .matrix tbody td,
  .matrix tbody td:last-child,
  .matrix tfoot td {
    font-size: clamp(14px, 4.6cqw, 18px);
  }
  .matrix thead tr:first-child th {
    font-size: 12px;
  }
}
.bound figcaption {
  font:
    400 clamp(21px, 2.6cqw, 26px) / 1.25 Newsreader,
    Georgia,
    serif;
  letter-spacing: -0.025em;
}
.bound {
  border-top: 1px solid var(--line);
  padding: var(--figure-space) 4cqw 0;
}
.bound p {
  max-width: 66ch;
  margin: 10px auto 0;
  font-size: 16px;
  text-wrap: balance;
}
.bound strong {
  color: var(--good);
}
.gain {
  display: grid;
  grid-template-columns: 71.16fr 28.84fr;
  gap: 3px;
  border-radius: 4px;
  overflow: hidden;
  margin-top: 20px;
}
.gain span {
  height: 14px;
  background: color-mix(in srgb, var(--quiet) 15%, var(--paper));
}
.gain span + span {
  background: var(--good);
}
.legend {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 14px;
  color: var(--quiet);
  margin-top: 6px;
  text-align: left;
}
.legend span + span {
  color: var(--good);
  font-weight: 600;
  text-align: right;
}
@container (max-width:710px) {
  .bound,
  .comparisons {
    max-width: 500px;
  }
  .comparisons,
  .bound {
    padding-inline: 0;
  }
  .comparisons > div {
    grid-template-columns: 1fr auto;
    padding: 10px;
    gap: 2px;
  }
  .comparisons strong {
    grid-column: 2;
    grid-row: 1/3;
  }
  .comparisons span:nth-child(2) {
    grid-column: 1;
    text-align: left;
    font-size: 14px;
  }
  .benchmark {
    text-align: left;
  }
  .benchmark > p {
    text-wrap: pretty;
  }
  .bound p {
    text-wrap: pretty;
  }
  .legend {
    font-size: 13px;
  }
}
.ways figcaption {
  min-height: 3.1em;
}
@container (min-width:900px) {
  .ways figcaption {
    min-height: 0;
  }
}
@container (max-width:710px) {
  .ways figcaption {
    min-height: 0;
  }
}
summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding-block: 18px;
  text-align: left;
  font-weight: 500;
}
summary::-webkit-details-marker {
  display: none;
}
summary::after {
  content: "+" / "";
  flex: none;
  font-size: 22px;
  line-height: 1;
}
details[open] summary::after {
  content: "−" / "";
}
details[open] {
  padding-bottom: 22px;
}
details p {
  margin-bottom: 16px;
}
@container (max-width:820px) {
  .columns {
    gap: 12px;
  }
  .columns figure {
    padding: 15px;
  }
  .columns p {
    min-height: 4.65em;
  }
  .columns,
  .controls {
    font-size: 14px;
  }
}
@container (max-width:710px) {
  section > h2 + p,
  .intro .example {
    font-size: 16px;
    text-wrap: pretty;
  }
  .intro .example {
    text-wrap: balance;
  }
  .ways h2,
  .experiment h2,
  .evidence h2 {
    font-size: clamp(26px, 6.8cqw, 32px);
  }
  .intro,
  .columns {
    display: block;
  }
  section {
    padding-block: 30px;
  }
  figure {
    max-width: 500px;
    margin: 18px auto 0;
  }
  .columns p {
    min-height: 0;
  }
  .ways,
  .experiment,
  .evidence {
    text-align: left;
  }

  .scale,
  .ranks {
    font-size: 14px;
    gap: 5px;
  }
}
@container (max-width:365px) {
  .columns figure {
    padding: 11px;
  }
  small {
    font-size: 12px;
  }
  .experiment .controls {
    font-size: 13px;
  }
  button {
    padding: 0 7px;
    font-size: 13px;
  }
}
main {
  --purple: light-dark(#6345b9, #d1bcff);
  --teal: light-dark(#006e73, #78e0d5);
}
#prompts {
  --tone: var(--action);
}
#output p {
  font-size: 14px;
  margin-top: 4px;
}
#output ol {
  padding-left: 24px;
  margin-bottom: 0;
}
#output li {
  padding: 10px 0 10px 5px;
  border-top: 1px solid var(--line);
  font-size: 15px;
}
#output li::marker {
  color: var(--action);
  font-weight: 600;
}
.inspector h3 {
  margin-right: 48px;
}
.inspector .switch {
  max-width: 360px;
  margin: 18px 0;
}
.inspector .switch button {
  padding-inline: 5px;
}
.inspector h4 {
  font-size: 13px;
  color: var(--tone);
  margin: 16px 0 4px;
}
.inspector pre,
.inspector p {
  font:
    15px/1.5 -apple-system,
    BlinkMacSystemFont,
    "Helvetica Neue",
    sans-serif;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  color: var(--quiet);
  margin: 0;
}
.inspector pre:last-child {
  background: var(--soft);
  padding: 12px;
  border-radius: 12px;
}
.matrix thead th.rg {
  text-align: center;
}
.steps .margins svg,
.stage-content svg:has(.cutoff) {
  stroke-linecap: butt;
}
.steps button span {
  line-height: 1.3;
  text-wrap: balance;
}
.steps button small {
  margin-top: auto;
  line-height: 1.3;
  text-wrap: balance;
}
.steps button {
  grid-template-rows: auto 1fr auto;
  gap: 8px;
}
.story button {
  min-width: 0;
}
.story .generate {
  color: var(--purple);
}
@container (max-width:400px) {
  .matrix .rg,
  .matrix thead tr:first-child th {
    font-size: 11px;
  }
  .steps button span {
    min-height: 2.6em;
    display: grid;
    align-items: center;
  }
}

.steps button::before,
.story .fusion::before {
  content: "+" / "";
  position: absolute;
  top: 6px;
  right: 8px;
  font-size: 16px;
  font-weight: 500;
  line-height: 20px;
  width: 20px;
  border-radius: 50%;
  background: color-mix(in srgb, currentColor 10%, var(--paper));
}
.story .fusion {
  position: relative;
}
@container (max-width:800px) {
  .story .fusion::before {
    top: calc(50% - 10px);
    text-align: center;
  }
}
@container (max-width:400px) {
  .steps button::before {
    font-size: 14px;
    width: 16px;
    line-height: 16px;
    right: 4px;
    top: 4px;
  }
}

.benchmark > p {
  font-size: 16px;
  margin-block: 0;
}
.benchmark .cost {
  margin-top: 0;
}
@container (max-width:710px) {
  .benchmark > p,
  .benchmark .cost {
    font-size: 15px;
  }
}

.notes > div {
  max-width: 900px;
  margin-inline: auto;
}
.notes p {
  display: grid;
  grid-template-columns: 11em 1fr;
  gap: 18px;
  max-width: 100%;
  font-size: 15px;
  line-height: 1.55;
  margin: 0;
  padding: 16px 0;
}
.notes p + p {
  border-top: 1px solid var(--line);
}
.notes p:first-child {
  padding-top: 0;
}
.notes p:last-child {
  padding-bottom: 0;
}
.scale-note p:last-child {
  margin-bottom: 0;
}
@container (max-width:710px) {
  .notes p {
    grid-template-columns: 1fr;
    gap: 4px;
  }
  .intro .insight strong {
    display: block;
    background: none;
  }
  .columns p {
    margin-bottom: 10px;
  }
  .columns figcaption {
    margin-top: 10px;
  }
}
@container (min-width:711px) {
  @supports (grid-template-rows: subgrid) {
    .columns figure {
      display: grid;
      grid-template-rows: subgrid;
      row-gap: 0;
      grid-row: span 5;
    }
    .experiment .columns figure {
      grid-row: span 8;
    }
    .columns figure p,
    .ways figure figcaption {
      min-height: 0;
    }
  }
}

details:not([open]) > :not(summary) {
  display: none;
}
.bound figcaption,
.evidence .sample {
  text-wrap: balance;
}
`,script:`const $ = (selector) => document.querySelector(selector);
const docs = ["A", "B", "C"];
const sparse = [3.5, 5, 8];
const dense = [0.8, 0.7, 0.3];

// The left path groups whole lists. Only the right path changes Sparse ranks.
function pipeline(target, apply = false) {
  const arrow = target.id + "-arrow";
  const box = (x, y, w, h, cls = "") =>
    \`<rect x="\${x}" y="\${y}" width="\${w}" height="\${h}" rx="8" class="\${cls}"/>\`;
  const label = (x, y, value, cls = "", id = "") =>
    \`<text x="\${x}" y="\${y}" class="\${cls}" \${id ? 'id="' + id + '"' : ""}>\${value}</text>\`;
  const path = (d) => \`<path d="\${d}" marker-end="url(#\${arrow})"/>\`;
  const input = (x, title, order, values) =>
    box(x, 2, 186, 84) +
    label(x + 93, 26, title, title.toLowerCase()) +
    order
      .map((i, j) => {
        const cx = x + 35 + j * 58;
        return label(cx, 51, docs[i], "title") + label(cx, 74, values[i]);
      })
      .join("");
  const common =
    \`<defs><marker id="\${arrow}" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><polygon points="0,0 6,3 0,6"/></marker></defs>\` +
    input(
      2,
      "Dense",
      [0, 1, 2],
      dense.map((v) => v.toFixed(2)),
    ) +
    input(212, "Sparse", [2, 1, 0], sparse);

  if (target.id === "lists") {
    const whole = (x, order, id) =>
      path(\`M\${x + 93} 86V144\`) +
      box(x, 146, 186, 102, "list-step") +
      label(x + 93, 177, order, "title") +
      label(x + 93, 211, "", "percent", id) +
      label(x + 93, 235, "whole list") +
      path(\`M\${x + 93} 248V286\`);
    target.innerHTML =
      common +
      whole(2, "A › B › C", "dw") +
      whole(212, "C › B › A", "sw") +
      box(2, 288, 396, 42, "list-step") +
      label(200, 316, "Weighted RRF", "title");
    return;
  }

  const boosts = dense.map((v) =>
    apply ? (v - dense[2]) / (dense[0] - dense[2]) : 0,
  );
  const scores = sparse.map((v, i) => v * (1 + boosts[i]));
  const order = [0, 1, 2].sort((a, b) => scores[b] - scores[a]);
  const cards = docs
    .map((doc, i) => {
      const x = 42 + i * 121;
      return (
        box(x, 139, 112, 78, apply ? "doc-step" : "") +
        label(
          x + 56,
          168,
          doc + "  +" + Math.round(boosts[i] * 100) + "%",
          apply ? "hot" : "title",
        ) +
        label(
          x + 56,
          198,
          sparse[i] === scores[i]
            ? String(sparse[i])
            : sparse[i] + " → " + Number(scores[i].toFixed(2)),
        )
      );
    })
    .join("");
  target.innerHTML =
    common +
    path("M20 86V235") +
    path("M128 86V106") +
    path("M305 86V106") +
    label(
      219,
      127,
      apply ? "Automatic Sparse boosts" : "Original Sparse scores",
      "title",
    ) +
    cards +
    '<path d="M98 217V225H340V217 M219 217V225"/>' +
    path("M305 225V235") +
    box(2, 237, 186, 33) +
    label(95, 260, "A › B › C", "title") +
    box(212, 237, 186, 33) +
    label(
      305,
      260,
      order.map((i) => docs[i]).join(" › "),
      apply ? "hot" : "title",
      "order",
    ) +
    path("M95 270V286") +
    path("M305 270V286") +
    box(2, 288, 396, 42) +
    label(200, 316, "Equal-weight RRF", "title");
  return order;
}

function fusion(order, share) {
  const scores = docs.map(
    (_, i) => (share / (i + 1) + (100 - share) / (order.indexOf(i) + 1)) / 100,
  );
  const leaders = docs.filter(
    (_, i) => Math.max(...scores) - scores[i] < 1e-10,
  );
  return { scores, leaders };
}

function show(plot, output, { scores, leaders }) {
  output
    .closest("figure")
    .classList.toggle("target-hit", leaders.length === 1 && leaders[0] === "B");
  output.textContent =
    leaders.join(" and ") + (leaders.length === 1 ? " wins" : " tie");
  output
    .closest("figure")
    .style.setProperty(
      "--winner",
      leaders.length === 1
        ? "var(--" + leaders[0].toLowerCase() + ")"
        : "var(--action)",
    );
  plot.innerHTML = scores
    .map(
      (v, i) =>
        \`<div class="\${leaders.includes(docs[i]) ? "leading" : ""}"><i>\${docs[i]}</i><span style="--width:\${v * 100}%"></span>\${v.toFixed(3)}</div>\`,
    )
    .join("");
}

function weightLists() {
  const value = +$("#weight").value;
  $("#share").textContent = $("#dw").textContent = value + "%";
  $("#sw").textContent = 100 - value + "%";
  $("#weight").setAttribute("aria-valuetext", value + " percent dense");
  show($("#before"), $("#winner"), fusion([2, 1, 0], value));
}

function compare(apply) {
  const order = pipeline($("#documents"), apply);
  $(".flow").dataset.applied = apply;
  $(".replay button:first-child").setAttribute("aria-pressed", String(!apply));
  $(".replay button:last-child").setAttribute("aria-pressed", String(apply));
  $("#shift").textContent = apply
    ? "B moves up in Sparse"
    : "B is second in both lists";
  $("#finish").textContent = apply ? "B wins" : "A and C tie";
  $(".leader").textContent = apply ? "B" : "A, C";
  $(".second").textContent = apply ? "A" : "B";
  $(".third").textContent = apply ? "C" : "";
  $("#original").setAttribute("aria-pressed", String(!apply));
  $("#boosted").setAttribute("aria-pressed", String(apply));
  show($("#after"), $("#result"), fusion(order, 50));
  updateExplanation();
  $("#outcome").innerHTML = apply
    ? "<strong>B wins.</strong> Its Sparse score rises from 5 to 9, overtaking C at 8. B now ranks first in Sparse and second in Dense."
    : "<strong>A and C tie.</strong> Each leads one list. B is still second in both. Apply RE² to see which ranking changes.";
}

$("#weight").oninput = weightLists;
$("#equal").onclick = () => {
  $("#weight").value = 50;
  weightLists();
};
$(".replay button:first-child").onclick = $("#original").onclick = () =>
  compare(false);
$(".replay button:last-child").onclick = $("#boosted").onclick = () =>
  compare(true);
pipeline($("#lists"));
weightLists();
compare(true);

function updateExplanation() {
  const explanation = $("#stage-info .explain");
  if (explanation)
    explanation.textContent =
      $(".flow").dataset.applied === "true"
        ? "B is second in Dense and first in Sparse. It wins with 0.750, ahead of A at 0.667 and C at 0.417."
        : "A and C each lead one list and finish last in the other. Both score 0.667, ahead of B at 0.500.";
}

function reveal(element) {
  element.focus({ preventScroll: true });
  if (window !== parent) {
    element.dispatchEvent(new Event("demo:reveal", { bubbles: true }));
    return;
  }
  element.scrollIntoView({
    block: "start",
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}

let active;
function collapse(restore = true) {
  if (!active) return;
  active.setAttribute("aria-expanded", "false");
  document.getElementById(active.getAttribute("aria-controls")).hidden = true;
  if (restore) reveal(active);
  active = null;
}

for (const stage of document.querySelectorAll(".story button")) {
  stage.onclick = () => {
    if (stage === active) return collapse(false);
    collapse(false);
    active = stage;
    stage.setAttribute("aria-expanded", "true");
    const panel = document.getElementById(stage.getAttribute("aria-controls"));
    if (panel.id === "prompts") {
      selectGenerationView("ours-prompt");
    } else {
      const title = document.createElement("strong");
      title.textContent = stage.querySelector("span").textContent;
      $(".stage-content").replaceChildren(
        title,
        stage.querySelector("svg").cloneNode(true),
        stage.nextElementSibling.content.cloneNode(true),
      );
      panel.style.setProperty("--stage", getComputedStyle(stage).color);
      updateExplanation();
    }
    panel.hidden = false;
    reveal(panel);
  };
}
for (const close of document.querySelectorAll(".flow .dismiss"))
  close.onclick = () => collapse();
$(".flow").addEventListener("keydown", (event) => {
  if (event.key === "Escape") collapse();
});
$(".full-method").addEventListener("toggle", (event) => {
  if (!event.target.open) collapse(false);
});

function selectGenerationView(id) {
  for (const tab of document.querySelectorAll("#prompts .switch button")) {
    const panel = tab.getAttribute("aria-controls");
    tab.setAttribute("aria-pressed", String(panel === id));
    document.getElementById(panel).hidden = panel !== id;
  }
}
for (const tab of document.querySelectorAll("#prompts .switch button")) {
  tab.onclick = () => selectGenerationView(tab.getAttribute("aria-controls"));
}
`});