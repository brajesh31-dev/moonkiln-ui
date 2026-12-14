// Copyright (c) 2026 Brajesh Kumar. MIT licensed.
const art=`<style>
:host{display:block;font:14px system-ui;color:#ebf5ec}figure{position:relative;margin:0;overflow:hidden;border:1px solid #9abbab59;border-radius:22px;background:radial-gradient(ellipse at 50% 58%,#496760,#1b2f34 69%)}figcaption{position:absolute;left:18px;top:16px;font-size:10px;letter-spacing:.24em}svg{display:block;width:100%;height:auto;max-height:360px}
.dye{opacity:.05;transform:scale(.6);transform-origin:250px 157px;transition:opacity .7s,transform 1.1s cubic-bezier(.13,.8,.23,1.14)}.in .dye{opacity:.87;transform:scale(1)}.dye:nth-child(2){transition-delay:80ms}.dye:nth-child(3){transition-delay:165ms}.wave{transform-origin:250px 157px;opacity:0}.in .wave{animation:wave 1s .12s ease-out both}@keyframes wave{0%{opacity:.75;transform:scale(.2)}100%{opacity:0;transform:scale(1.08)}}.brush{transition:transform .65s cubic-bezier(.2,.66,.25,1.11);transform-origin:315px 79px;transform:translate(22px,-25px) rotate(9deg)}.in .brush{transform:translate(-13px,14px) rotate(-4deg)}
button{appearance:none;display:block;margin:0 auto 20px;padding:9px 16px;border:1px solid #b0cec2;border-radius:30px;color:#e9ffef;background:#284744;font:inherit;cursor:pointer;min-height:44px}button:focus-visible{outline:2px solid #ffe0ac;outline-offset:4px}@media(prefers-reduced-motion:reduce){.dye,.brush{transition:none}.in .wave{animation:none}}</style>
<figure><figcaption aria-hidden="true">WASH / 04</figcaption><svg viewBox="0 0 500 310" aria-hidden="true">
<defs><radialGradient id="water" cx=".34" cy=".27" r=".72"><stop stop-color="#accfba"/><stop offset=".39" stop-color="#628f84"/><stop offset=".86" stop-color="#315e61"/><stop offset="1" stop-color="#1d373e"/></radialGradient><linearGradient id="rim" x2="1" y2="1"><stop stop-color="#f2dbbc"/><stop offset=".41" stop-color="#9fae96"/><stop offset=".71" stop-color="#426767"/><stop offset="1" stop-color="#d4bd9f"/></linearGradient><radialGradient id="pigment"><stop stop-color="#202642"/><stop offset=".4" stop-color="#272a4b" stop-opacity=".85"/><stop offset="1" stop-color="#322640" stop-opacity="0"/></radialGradient><linearGradient id="brush" x2="0" y2="1"><stop stop-color="#c0a181"/><stop offset=".5" stop-color="#715344"/><stop offset="1" stop-color="#3a3031"/></linearGradient><filter id="soft"><feGaussianBlur stdDeviation="10"/></filter><clipPath id="pool"><ellipse cx="250" cy="158" rx="138" ry="83"/></clipPath></defs>
<ellipse cx="250" cy="252" rx="166" ry="26" fill="#11272c" filter="url(#soft)"/>
<path d="M94 154c4 59 73 108 156 109 78 0 152-46 156-109" fill="url(#rim)"/>
<ellipse cx="250" cy="155" rx="156" ry="99" fill="url(#rim)" stroke="#d4ccb0" stroke-width="3"/>
<ellipse cx="250" cy="158" rx="144" ry="89" fill="url(#water)" stroke="#e2d5b7" stroke-width="2"/>
<g clip-path="url(#pool)"><g><path class="dye" d="M95 181c34-47 107-35 126-66 38-47 81-25 104 2 34 21 61 5 79 34-13 51-92 66-153 73-95-5-123-15-156-43Z" fill="url(#pigment)"/><path class="dye" d="M119 191c60-43 68-4 119-34 77-77 122-16 145 21-27 44-74 47-140 47-55-1-106-15-124-34Z" fill="url(#pigment)"/><ellipse class="dye" cx="250" cy="158" rx="89" ry="54" fill="url(#pigment)"/></g>
<path d="M130 136c46-41 114-53 180-34m-103 88q44 13 95-6m-115-76q46-17 83-11m-81 136q34 7 101 0" fill="none" stroke="#b3dcc9" stroke-width="2" opacity=".44"/>
<ellipse class="wave" cx="250" cy="157" rx="128" ry="65" fill="none" stroke="#f4e6c0" stroke-width="3"/></g>
<g class="brush"><path d="m279 130 113-100 17 18-117 97z" fill="url(#brush)" stroke="#c5a284" stroke-width="1.4"/><path d="m275 128 17 16-17 12-15-15z" fill="#bda582" stroke="#ece0b3"/><path d="M261 140c-6 5-18 9-17 21-1 4-5 8-8 13 20-2 35-7 40-19Z" fill="#273141"/></g>
</svg><button type="button" aria-pressed="false">Rinse the brush</button></figure>`;
export class MoonkilnInkRinse extends HTMLElement {
  #figure; #button;
  constructor(){
    super();this.attachShadow({mode:'open'}).innerHTML=art;this.#figure=this.shadowRoot.querySelector('figure');this.#button=this.shadowRoot.querySelector('button');
    this.#button.addEventListener('click',()=>{
      this.inked=!this.inked;
      this.dispatchEvent(new CustomEvent('moonkiln-change',{bubbles:true,composed:true,detail:{inked:this.inked}}));
    });
  }
  get inked(){return this.#figure.classList.contains('in');}
  set inked(value){
    this.#figure.classList.toggle('in',Boolean(value));
    this.#button.setAttribute('aria-pressed',String(this.inked));
    this.#button.textContent=this.inked?'Refresh the water':'Rinse the brush';
  }
}
if(!customElements.get('moonkiln-ink-rinse'))customElements.define('moonkiln-ink-rinse',MoonkilnInkRinse);
