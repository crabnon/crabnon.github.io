var e=document.querySelector(`#crab`),t=matchMedia(`(prefers-reduced-motion: reduce)`);e.onclick=()=>{if(e.querySelector(`svg`))return;e.insertAdjacentHTML(`beforeend`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="65 112 404 300" fill-rule="evenodd">
  <!-- Original Crab Canon artwork split at the joints. -->
  <defs>
    <path id="infinity" fill="#8275BC" d="M221 112H255V124H267V136H279V124H292V112H326V124H339V166H326V179H292V166H279V155H267V166H255V179H221V166H208V124H221Z M224 132V160H251V151H261V141H251V132Z M323 132H296V141H286V151H296V160H323Z"/>
    <clipPath id="half-shell"><rect width="301" height="420"/></clipPath>
    <path id="shell" d="M171 239H181V230H191V220H199V210H345V221H357V232H368V240H380V342H370V354H198V352H188V343H176V304H171Z M219 248H244V296H219Z M304 248H329V296H304Z"/>
    <path id="upper" d="M65 190H86V210H105V222H128V210H148V190H168V234H155V249H129V267H154V280H180V304H135V293H121V280H108V248H79V234H65Z"/>
    <path id="lower" d="M370 276H426V290H439V315H459V326H469V364H452V344H441V330H416V344H402V364H387V325H397V315H410V299H370Z"/>
    <path id="zero" d="M98 112H137V124H150V187H137V200H98V187H86V124H98ZM106 132V181H130V132Z"/>
    <path id="one" d="M418 341H441V393H455V412H401V393H418V367H407V354H418Z"/>
    <g id="feet"><path d="M198 347h20v21h-20zM304 347h21v21h-21z"/></g>
    <g id="copy">
      <g fill="#F05B50" opacity=".9">
        <use href="#shell"/>
        <use href="#upper"/>
        <use href="#lower"/>
        <use href="#feet"/>
        <use href="#feet" x="36"/>
      </g>
    </g>
  </defs>
  <g id="dancer">
    <g fill="#F05B50" opacity=".9">
      <use href="#shell"/>
      <use href="#upper"/>
      <use href="#lower"/>
      <use href="#feet"/>
      <use href="#feet" x="36"/>
    </g>
  </g>
  <use id="floating" href="#infinity"/>
  <use id="successor" href="#copy"/>
  <g fill="#B77516">
    <use id="left-bit" href="#zero"/>
    <use id="right-bit" href="#one"/>
  </g>
</svg>
`);let n=e.querySelector(`svg`);n.setAttribute(`aria-hidden`,`true`);let r=n.querySelector(`#dancer`),i=r.cloneNode(!0);i.removeAttribute(`id`),r.after(i);let a=[0,34,122,218,230,248,262,280,294,306,312,316,316,316,316];function o(e,t){let[,n,r,i,o]=e.querySelectorAll(`use`);return(s,c)=>{let l=t?24-Math.min(s,17):Math.min(s,17),u=[0,-6,-9,0,16,24,16,7][s-(t?26:23)]??0,d=Math.min(s,a.length-1);e.style.clipPath=d===1?`url(#half-shell)`:``,r.style.display=d<3?`none`:``;let f=d<10?[0,10,20,10][l%4]:0,p=[0,14,26,32,20,8,0][l-7]??0,g=267+(t?a[d]:-a[d]);e.setAttribute(`transform`,`translate(${g} ${262-f/2}) scale(${t?-c:c} ${c}) translate(-267 -262)`),i.setAttribute(`transform`,`translate(${f-10} ${-f/2})`),o.setAttribute(`transform`,`translate(${10-f} ${f/2-10})`);let _=d<9?[0,8,0,-8][l%4]:0,v=`rotate(${_+p+u} 174 292)`,y=18*h((s-m)/6),b=`rotate(${_-p/2+y} 375 288)`;return n.setAttribute(`transform`,v),r.setAttribute(`transform`,b),v}}let s=o(r,!1),c=o(i,!0),l=n.querySelector(`#floating`),u=n.querySelector(`#successor`),d=n.querySelector(`#left-bit`),f=n.querySelector(`#right-bit`);r.append(d),i.append(f),d.setAttribute(`fill`,`#B77516`),f.setAttribute(`fill`,`#B77516`);function p(e,t,r,i,a,o){e.parentNode!==n&&n.append(e);let s=t<267?-198:732,c=267+a*(t-267),l=4*i*(1-i),u=c+(s-c)*(1-i)**2+(e===f?74*i*l:0),d=156+(o+a*(r-262)-156)*i*i-62*l+(e===f?124*l*i**3:0),p=1+(a-1)*i;e.setAttribute(`transform`,`translate(${u} ${d}) scale(${p}) translate(${-t} ${-r})`)}let m=17;function h(e){let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function g(e){let t=h((e-46)/14),n=1-t,r=262+11*n,i=.12+.46*h((e-17)/10)+.42*t,a=s(e,n),o=c(e,n);e<26?d.setAttribute(`transform`,a):p(d,118,156,Math.min(1,(e-26)/10),i,r),e<29?f.setAttribute(`transform`,o+` translate(546 -220) scale(-1 1)`):p(f,428,376,Math.min(1,(e-29)/11),i,r);let m=`translate(267 ${r}) scale(${i}) translate(-267 -262)`;if(l.style.display=e<42?`none`:``,e>=42){let t=[.5,.85,1.12][e-42]??1;l.setAttribute(`transform`,`${m} translate(273 146) scale(${t}) translate(-273 -146)`)}u.style.display=e<17?`none`:``,u.setAttribute(`transform`,m)}if(t.matches){g(25),window.setTimeout(()=>n.remove(),800);return}let _=0;function v(){if(n.isConnected){if(++_>60)return n.remove();g(_),window.setTimeout(v,75)}}v()};