// Copyright (c) 2026 Brajesh Kumar. MIT licensed.
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
export function snapGlaze(position, velocity = 0) {
  return clamp(Math.round((position + clamp(velocity, -1.4, 1.4) * 62) / 10) * 10, 0, 100);
}
const html = `<style>
:host{display:block;color:#f4e4c9;--ink:#1a2127;font-family:system-ui,sans-serif}
figure{margin:0;position:relative;border-radius:24px;border:1px solid #d5ae805e;overflow:hidden;background:radial-gradient(ellipse at 64% 11%,#62566b 0,#33353d 31%,#20282d 67%,#131a21 100%);box-shadow:inset 0 1px #f6d2a766;isolation:isolate}
figure:before{content:"";position:absolute;inset:0;opacity:.34;pointer-events:none;background:repeating-linear-gradient(143deg,transparent 0 3px,#b1937b16 4px 5px,transparent 6px 8px);mix-blend-mode:screen}
.ceramic{width:100%;display:block;position:relative;max-height:430px}
.surface{transform-box:view-box;transform-origin:50% 49%;transform:rotate(var(--tilt,0deg));will-change:transform}
.ink{transform-box:view-box;transform-origin:50% 63%;transform:scaleY(var(--pool,0.3));will-change:transform}
.halo{opacity:var(--light,.3)}
label{display:grid;gap:7px;padding:0 22px 22px;color:#f0dcc1;position:relative;font-size:14px}
label span{display:flex;justify-content:space-between}
input{width:100%;margin:0;accent-color:#dfb991;min-height:28px}
input:focus-visible{outline:2px solid #f6cf95;outline-offset:4px}
.grab{cursor:grab;touch-action:none}.grab:active{cursor:grabbing}
figcaption{position:absolute;left:18px;top:16px;font-size:10px;letter-spacing:.24em;color:#fddcc2;opacity:.85}
</style>
<figure><figcaption aria-hidden="true">PORCELAIN / 01</figcaption>
<svg class="ceramic" viewBox="0 0 500 330" aria-hidden="true">
<defs>
<radialGradient id="body" cx=".35" cy=".29" r=".78"><stop stop-color="#fbecd5"/><stop offset=".42" stop-color="#d8c7b0"/><stop offset=".69" stop-color="#908b86"/><stop offset=".86" stop-color="#3c464b"/><stop offset=".95" stop-color="#e0c4a0"/><stop offset="1" stop-color="#4f4241"/></radialGradient>
<linearGradient id="lip" x2="1" y2="1"><stop stop-color="#fff0d2"/><stop offset=".37" stop-color="#9c7f75"/><stop offset=".68" stop-color="#31353d"/><stop offset="1" stop-color="#ecb984"/></linearGradient>
<radialGradient id="glaze" cx=".26" cy=".12" r=".92"><stop stop-color="#b4aab2"/><stop offset=".31" stop-color="#5c6479"/><stop offset=".69" stop-color="#283d52"/><stop offset="1" stop-color="#111d34"/></radialGradient>
<linearGradient id="sheen" x2="1" y2="1"><stop stop-color="#f9deb9" stop-opacity=".85"/><stop offset=".4" stop-color="#f5cdb0" stop-opacity=".05"/><stop offset="1" stop-color="#6f8fd3" stop-opacity=".5"/></linearGradient>
<radialGradient id="glow"><stop stop-color="#f2bb91" stop-opacity=".76"/><stop offset="1" stop-color="#e0ab8c" stop-opacity="0"/></radialGradient>
<clipPath id="bowl"><ellipse cx="250" cy="145" rx="129" ry="84"/></clipPath>
<filter id="shadow"><feGaussianBlur stdDeviation="14"/></filter>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".34" seed="15" numOctaves="3"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".19"/></feComponentTransfer><feBlend in2="SourceGraphic" mode="soft-light"/></filter>
</defs>
<ellipse cx="250" cy="271" rx="163" ry="29" fill="#0e111b" filter="url(#shadow)"/>
<ellipse class="halo" cx="250" cy="183" rx="190" ry="144" fill="url(#glow)"/>
<g class="surface"><g class="grab">
<path d="M100 143C102 213 183 265 250 270c71-6 147-50 150-127" fill="url(#body)"/>
<path d="M173 240q77 52 154 0m-107 26q30 7 61 0" stroke="#e2b99a" stroke-width="2" fill="none" opacity=".48"/>
<ellipse cx="250" cy="145" rx="150" ry="101" fill="url(#lip)"/>
<ellipse cx="250" cy="145" rx="143" ry="94" fill="url(#glaze)" stroke="#f2dcbc" stroke-width="2"/>
<g clip-path="url(#bowl)"><ellipse cx="250" cy="145" rx="131" ry="86" fill="url(#glaze)" filter="url(#grain)"/>
<g class="ink"><path d="M100 121C170 74 208 145 270 120s110-34 141-4v132H100z" fill="#8890b7" opacity=".68"/><path d="M100 141c60-48 118 17 185-18 60-31 101-14 169 15v107H100z" fill="#344c81"/><path d="M90 163c94-48 127 16 199-19 84-37 99 0 167 11l-3 94H90z" fill="#142845"/><path d="M111 157c78-29 123 13 190-20 50-24 74-17 114-3m-297 46c66-28 122 17 179-15 58-26 73-23 116-10m-242 51c58-28 99-9 172-23" fill="none" stroke="#d0a9ad" stroke-width="2" opacity=".55"/></g>
<path d="M105 122c49-76 170-79 229-59 29 10 47 21 56 37-113-37-194-10-285 22Z" fill="url(#sheen)"/>
<path d="M147 97q22-23 68-30l-21 25 19 27-13 18m-36-34 30-11m134 103 15-18 21 4m-21-4 3-30" stroke="#cfc4ba" stroke-opacity=".4" stroke-width="1" fill="none"/>
</g>
<path d="M118 196c42 46 135 59 211 33m20-8q20-10 31-25" fill="none" stroke="#fae0bd" stroke-width="2" opacity=".63"/>
</g></g></svg>
<label><span>Glaze spread <output>40%</output></span><input type="range" min="0" max="100" step="10" value="40"></label></figure>`;

export class MoonkilnGlazePull extends HTMLElement {
  #range; #grab; #figure; #position = 40; #display = 40; #velocity = 0; #frame = 0; #time = 0; #pointer = null; #motion; #controller;
  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = html;
    this.#range = root.querySelector('input');
    this.#grab = root.querySelector('.grab');
    this.#figure = root.querySelector('figure');
  }
  connectedCallback() {
    this.#controller?.abort();
    this.#controller = new AbortController();
    const { signal } = this.#controller;
    this.#motion = matchMedia('(prefers-reduced-motion: reduce)');
    this.#motion.addEventListener('change', () => this.#animate(), { signal });
    this.#range.addEventListener('input', () => this.#apply(Number(this.#range.value)), { signal });
    this.#range.addEventListener('change', () => this.#commit(), { signal });
    this.#grab.addEventListener('pointerdown', event => {
      if (this.#pointer || event.button !== 0) return;
      this.#pointer = { id: event.pointerId, x: event.clientX, time: event.timeStamp, start: this.#position, last: this.#position, v: 0 };
      this.#grab.setPointerCapture(event.pointerId);
    }, { signal });
    this.#grab.addEventListener('pointermove', event => {
      const drag = this.#pointer;
      if (!drag || drag.id !== event.pointerId) return;
      const width = this.#figure.getBoundingClientRect().width;
      const pos = clamp(drag.start + (event.clientX - drag.x) * 210 / width, 0, 100);
      drag.v = (pos - drag.last) / Math.max(8, event.timeStamp - drag.time);
      drag.time = event.timeStamp; drag.last = pos; this.#apply(pos);
    }, { signal });
    this.#grab.addEventListener('pointerup', event => {
      const drag = this.#pointer;
      if (!drag || drag.id !== event.pointerId) return;
      this.#pointer = null;
      this.#apply(snapGlaze(this.#position, event.timeStamp - drag.time < 70 ? drag.v : 0)); this.#commit();
    }, { signal });
    for (const type of ['pointercancel', 'lostpointercapture']) this.#grab.addEventListener(type, () => this.#cancel(), { signal });
    this.addEventListener('keydown', event => { if (event.key === 'Escape') this.#cancel(); }, { signal });
    this.#draw();
  }
  disconnectedCallback() { this.#controller?.abort(); this.#cancel(false); cancelAnimationFrame(this.#frame); this.#frame = 0; this.#time = 0; }
  get value() { return Math.round(this.#position); }
  set value(value) { value = Number(value); if (Number.isFinite(value)) this.#apply(snapGlaze(value)); }
  #cancel(animate = true) {
    const drag = this.#pointer; if (!drag) return;
    this.#pointer = null;
    if (this.#grab.hasPointerCapture(drag.id)) this.#grab.releasePointerCapture(drag.id);
    if (animate) this.#apply(drag.start); else this.#position = drag.start;
  }
  #apply(value) {
    this.#position = value;
    this.#range.value = String(snapGlaze(value));
    this.shadowRoot.querySelector('output').value = this.value + '%';
    this.#animate();
  }
  #draw() {
    this.#figure.style.setProperty('--tilt', (this.#display - 50) / 3.1 + 'deg');
    this.#figure.style.setProperty('--pool', String(.08 + this.#display / 100 * 1.14));
    this.#figure.style.setProperty('--light', String(.15 + this.#display / 160));
  }
  #animate() {
    if (!this.isConnected || this.#motion?.matches) {
      cancelAnimationFrame(this.#frame); this.#frame = 0; this.#time = 0;
      this.#display = this.#position; this.#velocity = 0; this.#draw(); return;
    }
    if (this.#frame) return;
    const tick = (timestamp) => {
      const dt = clamp((timestamp - (this.#time || timestamp - 16)) / 1000, .004, .025);
      this.#time = timestamp;
      this.#velocity += ((this.#position - this.#display) * 178 - this.#velocity * 17) * dt;
      this.#display += this.#velocity * dt;
      if (Math.abs(this.#position - this.#display) < .08 && Math.abs(this.#velocity) < .12) { this.#display = this.#position; this.#velocity = 0; this.#frame = 0; this.#time = 0; this.#draw(); return; }
      this.#draw(); this.#frame = requestAnimationFrame(tick);
    };
    this.#frame = requestAnimationFrame(tick);
  }
  #commit() { this.dispatchEvent(new CustomEvent('moonkiln-change', { detail: { value: this.value }, bubbles: true, composed: true })); }
}
if (!customElements.get('moonkiln-glaze-pull')) customElements.define('moonkiln-glaze-pull', MoonkilnGlazePull);
