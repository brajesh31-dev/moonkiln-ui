// Copyright (c) 2026 Brajesh Kumar. MIT licensed.
const art = `<style>
:host{display:block;font:14px system-ui;color:#fff0da}figure{position:relative;margin:0;overflow:hidden;border:1px solid #c693645e;border-radius:22px;background:radial-gradient(ellipse at 50% 50%,#55403b,#201f27 68%);isolation:isolate}figcaption{position:absolute;left:18px;top:16px;font-size:10px;letter-spacing:.24em}svg{display:block;width:100%;height:auto;max-height:360px}
.heat{transform-origin:250px 224px;transition:opacity .8s,transform .75s cubic-bezier(.14,.78,.2,1.3);transform:scaleY(.2);opacity:.23}.door{transition:transform .65s cubic-bezier(.22,.8,.25,1.12);transform:translateY(-7px)}.spark{opacity:0}.on .heat{transform:scaleY(1);opacity:.94}.on .door{transform:translateY(-67px)}.on .spark{animation:ember 1.7s ease-out 1 both}.on .spark:nth-child(2){animation-delay:.14s}.on .spark:nth-child(3){animation-delay:.35s}@keyframes ember{0%{transform:translate(0,14px);opacity:0}25%{opacity:.85}100%{transform:translate(18px,-68px);opacity:0}}
button{appearance:none;display:block;margin:0 auto 20px;padding:9px 16px;border:1px solid #e6b988;border-radius:30px;color:#fff0da;background:#492e2c;font:inherit;cursor:pointer;min-height:44px}button:focus-visible{outline:2px solid #ffe0ac;outline-offset:4px}@media(prefers-reduced-motion:reduce){.heat,.door{transition:none}.on .spark{animation:none}}</style>
<figure><figcaption aria-hidden="true">BISQUE / 02</figcaption><svg viewBox="0 0 500 310" aria-hidden="true">
<defs><radialGradient id="fire"><stop stop-color="#ffe2aa"/><stop offset=".35" stop-color="#ffa16a"/><stop offset=".72" stop-color="#cc4739"/><stop offset="1" stop-color="#c23a32" stop-opacity="0"/></radialGradient><linearGradient id="brick" x2="1" y2="1"><stop stop-color="#9c6f5b"/><stop offset=".52" stop-color="#654840"/><stop offset="1" stop-color="#352a2e"/></linearGradient><linearGradient id="metal" x2="0" y2="1"><stop stop-color="#d8b290"/><stop offset=".11" stop-color="#5f5055"/><stop offset=".76" stop-color="#302d38"/><stop offset="1" stop-color="#ae866b"/></linearGradient><clipPath id="gate"><path d="M148 227V130a102 88 0 0 1 204 0v97z"/></clipPath><filter id="soft"><feGaussianBlur stdDeviation="9"/></filter><pattern id="mortar" patternUnits="userSpaceOnUse" width="64" height="34"><path d="M0 0h64M15 0v17M0 17h64m48 0v17" stroke="#d8b195" fill="none" opacity=".23" stroke-width="1.4"/></pattern></defs>
<ellipse cx="250" cy="253" rx="155" ry="18" fill="#17151c" opacity=".83" filter="url(#soft)"/>
<path d="M109 243V131a141 113 0 0 1 282 0v112Z" fill="url(#brick)" stroke="#866957" stroke-width="4"/>
<path d="M111 241V132a139 112 0 0 1 278 0v109Z" fill="url(#mortar)"/>
<path d="M145 228v-99a105 91 0 0 1 210 0v99Z" fill="#191a22" stroke="#aa826c" stroke-width="6"/>
<path d="M155 221v-92a95 80 0 0 1 190 0v92Z" fill="#140e13" stroke="#1f1921" stroke-width="6"/>
<g clip-path="url(#gate)"><g class="heat"><ellipse cx="250" cy="221" rx="131" ry="119" fill="url(#fire)"/><path d="M187 229q39-61 44-23 12 1 26-75 5 64 21 70 16-45 28-47-7 34 16 75" fill="#f8ae61" opacity=".82" filter="url(#soft)"/><path d="M181 228q33-23 69-8 45-17 71 8" fill="none" stroke="#ffe199" stroke-width="6"/></g>
<g class="door"><path d="M142 77h216v130q-105 38-216 0z" fill="url(#metal)" stroke="#d1a88d" stroke-width="3"/><path d="M154 95h192m-192 14h192m-192 14h192m-192 14h192m-192 14h192m-192 14h192m-192 14h192m-192 14h192" stroke="#211d27" stroke-width="2" opacity=".64"/><path d="M233 186q17 23 34 0" fill="none" stroke="#f3c298" stroke-width="5" stroke-linecap="round"/></g>
<g fill="#ffda9e"><circle class="spark" cx="218" cy="213" r="2"/><circle class="spark" cx="257" cy="204" r="3"/><circle class="spark" cx="281" cy="227" r="2.5"/></g></g>
<path d="M101 241h298v10H101z" fill="#856653"/><path d="M137 228h226" stroke="#ecb584" stroke-width="2" opacity=".45"/>
</svg><button type="button" aria-pressed="false">Open kiln damper</button></figure>`;
export class MoonkilnKilnDamper extends HTMLElement {
  #figure; #button;
  constructor() {
    super();
    this.attachShadow({mode:'open'}).innerHTML=art;
    this.#figure=this.shadowRoot.querySelector('figure');
    this.#button=this.shadowRoot.querySelector('button');
    this.#button.addEventListener('click',()=>{
      this.open=!this.open;
      this.dispatchEvent(new CustomEvent('moonkiln-change',{bubbles:true,composed:true,detail:{open:this.open}}));
    });
  }
  get open(){return this.#figure.classList.contains('on');}
  set open(value){
    this.#figure.classList.toggle('on',Boolean(value));
    this.#button.setAttribute('aria-pressed',String(this.open));
    this.#button.textContent=this.open?'Close kiln damper':'Open kiln damper';
  }
}
if(!customElements.get('moonkiln-kiln-damper'))customElements.define('moonkiln-kiln-damper',MoonkilnKilnDamper);
