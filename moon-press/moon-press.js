// Copyright (c) 2026 Brajesh Kumar. MIT licensed.
const art=`<style>
:host{display:block;font:14px system-ui;color:#fff0da}figure{position:relative;margin:0;overflow:hidden;border:1px solid #b29dc15e;border-radius:22px;background:radial-gradient(ellipse at 56% 31%,#69526b,#252333 67%)}figcaption{position:absolute;left:18px;top:16px;font-size:10px;letter-spacing:.24em}svg{display:block;width:100%;height:auto;max-height:360px}
.head{transition:transform .45s cubic-bezier(.19,.83,.28,1.15);transform:translateY(-26px)}.lunar{opacity:.12;transition:opacity .45s}.ray{opacity:0}.pressed .head{animation:press .65s cubic-bezier(.2,.68,.27,1) both}.pressed .lunar{opacity:1}.pressed .ray{animation:pulse .66s .19s ease-out both;transform-origin:250px 219px}@keyframes press{0%,100%{transform:translateY(-26px)}48%{transform:translateY(52px)}}@keyframes pulse{0%{opacity:.7;transform:scale(.75)}100%{opacity:0;transform:scale(1.5)}}
button{appearance:none;display:block;margin:0 auto 20px;padding:9px 16px;border:1px solid #d3b3d6;border-radius:30px;color:#fff0ef;background:#463653;font:inherit;cursor:pointer;min-height:44px}button:focus-visible{outline:2px solid #ffe0ac;outline-offset:4px}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}@media(prefers-reduced-motion:reduce){.head,.lunar{transition:none}.pressed .head,.pressed .ray{animation:none}}</style>
<figure><figcaption aria-hidden="true">IMPRESS / 03</figcaption>
<svg viewBox="0 0 500 310" aria-hidden="true"><defs><radialGradient id="clay" cx=".35" cy=".17" r=".83"><stop stop-color="#fce4cd"/><stop offset=".45" stop-color="#d6a8a8"/><stop offset=".9" stop-color="#986e83"/><stop offset="1" stop-color="#503c57"/></radialGradient><linearGradient id="wood" x2="1" y2="0"><stop stop-color="#423044"/><stop offset=".43" stop-color="#b98984"/><stop offset=".68" stop-color="#8b6369"/><stop offset="1" stop-color="#3a2d43"/></linearGradient><linearGradient id="wire" x2="1" y2="1"><stop stop-color="#ffdab3"/><stop offset=".55" stop-color="#956a80"/><stop offset="1" stop-color="#372b48"/></linearGradient><filter id="soft"><feGaussianBlur stdDeviation="10"/></filter><pattern id="grain" width="11" height="20" patternUnits="userSpaceOnUse"><path d="M2 0q-4 11 2 20m3-20q-2 8 0 20m3-20q-4 9 0 20" stroke="#e1a58a" opacity=".24" fill="none"/></pattern></defs>
<ellipse cx="250" cy="249" rx="160" ry="21" fill="#1a1527" filter="url(#soft)"/>
<path d="M103 215c12-27 71-53 147-53 75 0 139 27 147 53 7 34-66 55-147 55-83 0-155-22-147-55Z" fill="#75596d"/>
<ellipse cx="250" cy="215" rx="147" ry="44" fill="url(#clay)"/>
<ellipse cx="250" cy="216" rx="121" ry="32" fill="none" stroke="#a57b8b" stroke-opacity=".55"/>
<ellipse class="ray" cx="250" cy="219" rx="86" ry="25" stroke="#ffe8c3" fill="none" stroke-width="2"/>
<g class="lunar"><ellipse cx="250" cy="216" rx="53" ry="24" fill="#573049" opacity=".22"/><path d="M254 193c-30 5-49 15-43 27 6 11 30 18 55 13-15-1-27-9-28-18-1-8 7-15 16-22Z" fill="#6e4368" stroke="#e4bac0" stroke-width="2"/><path d="m271 207 13-1m-8-4 3 9m18 9 9 2m-5-5v8" stroke="#71455f" stroke-linecap="round" stroke-width="2"/></g>
<g class="head"><path d="M218 23h64l-6 85 37 17v27q-62 29-126 0v-27l37-17Z" fill="url(#wood)" stroke="#d0a09a" stroke-width="2"/><path d="M223 24h54l-5 86 39 18v20q-62 17-122 0v-20l39-18Z" fill="url(#grain)"/><ellipse cx="250" cy="151" rx="63" ry="20" fill="url(#wire)"/><ellipse cx="250" cy="152" rx="51" ry="14" fill="none" stroke="#e6bfa0" stroke-width="1.5"/><path d="M255 140q-30 11 10 20-43 4-44-8 1-7 34-12Z" fill="#3f3049"/></g>
</svg><button type="button">Press the moon seal</button><span class="sr" role="status"></span></figure>`;
export class MoonkilnMoonPress extends HTMLElement {
  #figure; #count=0;
  constructor(){
    super();this.attachShadow({mode:'open'}).innerHTML=art;this.#figure=this.shadowRoot.querySelector('figure');
    this.shadowRoot.querySelector('button').addEventListener('click',()=>this.press());
  }
  get count(){return this.#count;}
  press(){
    this.#count++;
    this.#figure.classList.remove('pressed');this.#figure.offsetWidth;this.#figure.classList.add('pressed');
    this.shadowRoot.querySelector('[role=status]').textContent='Moon seal pressed '+this.count+(this.count===1?' time.':' times.');
    this.dispatchEvent(new CustomEvent('moonkiln-change',{bubbles:true,composed:true,detail:{count:this.count}}));
  }
}
if(!customElements.get('moonkiln-moon-press'))customElements.define('moonkiln-moon-press',MoonkilnMoonPress);
