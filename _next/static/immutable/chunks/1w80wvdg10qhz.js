;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="69fc719b-8bfd-f079-1076-d894093fcb8d")}catch(e){}}();
(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,77350,17588,44315,65161,32456,18467,e=>{var t=e.i(91398),o=e.i(91788),r=e.i(60814),n=e.i(41158),i=e.i(3828);e.i(17746);var a=e.i(68893),s=e.i(30943),l=e.i(22182);let d=r.U.span.withConfig({displayName:"DropdownCaret__Glyph",componentId:"sc-1cc604bf-0"})`
  display: inline-block;
  font-size: 13.5px;
  line-height: 1;
  position: relative;
  top: -1px; /* nudge the arrow up 1px to sit visually centered with the mono caps beside it */
  transform: rotate(${e=>180*!!e.$open}deg);
  transition: transform 250ms ease;
`,c=({open:e=!1})=>(0,t.jsx)(d,{"aria-hidden":!0,$open:e,children:"▾"});e.s(["f",0,c],17588);let p=r.U.div.withConfig({displayName:"CountrySelector__Wrap",componentId:"sc-2cb059b3-0"})`
  position: relative;
  display: inline-flex;
`,u=r.U.button.withConfig({displayName:"CountrySelector__Trigger",componentId:"sc-2cb059b3-1"})`
  color: inherit;
  background: transparent;
  border: 0;
  padding: 0;
  margin: 0;
  cursor: pointer;
  transition: opacity 0.2s ease;
  opacity: ${e=>e.$forcedHover?.7:1};

  ${e=>"name"===e.$variant?`
    /* Inline in body copy (cart): match surrounding text, dotted underline, truncate to 300px. */
    font: inherit;
    text-transform: uppercase;
    text-decoration: underline dotted;
    text-underline-offset: 2px;
    display: inline-block;
    max-width: 300px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    vertical-align: bottom;
  `:`
    /* Compact nav trigger: uppercase ISO-2 code + caret. */
    font-size: 11px;
    font-family: inherit;
    text-transform: uppercase;
    letter-spacing: 0.02em;
    display: inline-flex;
    align-items: center;
    gap: 0.35em;
  `}

  &:hover {
    opacity: 0.7;
  }
`,h=r.U.span.withConfig({displayName:"CountrySelector__CodeLabel",componentId:"sc-2cb059b3-2"})`
  text-decoration: underline dotted;
  text-underline-offset: 2px;
`,m=e=>`color-mix(in srgb, ${e} 52%, transparent)`,f=e=>`color-mix(in srgb, ${e} 12%, transparent)`,g=r.U.div.withConfig({displayName:"CountrySelector__Panel",componentId:"sc-2cb059b3-3"})`
  position: fixed;
  z-index: 2147483647; /* in front of everything */
  width: 300px;
  /* max-height is set inline per-open — sized to the room above/below the trigger (see toggle()). */
  overflow-y: auto;
  padding: 0 0 4px;
  background: ${e=>e.$bg};
  color: ${e=>e.$fg};
  border: 1px solid ${e=>e.$fg};
  font-family: 'Suisse Mono', 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Mono', monospace;

  /* 3px gap between the sticky selection header's underline and the first country name. */
  & > button:first-of-type {
    margin-top: 3px;
  }
`,x=`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  text-align: left;
  font-size: 11px;
  font-family: inherit;
  letter-spacing: -0.02em;
  line-height: 1.18;
  padding: 5px 6px 3px;
  margin: 0;
`,y=r.U.div.withConfig({displayName:"CountrySelector__SelectedHeader",componentId:"sc-2cb059b3-4"})`
  ${x}
  position: sticky;
  top: 0;
  z-index: 1;
  /* Solid, not dotted — the same split the Library list makes between its column heads and its rows. */
  padding-top: 4px;
  padding-bottom: ${3}px;
  background: ${e=>e.$bg};
  color: ${e=>e.$fg};
  border-bottom: 1px solid ${e=>m(e.$fg)};

  /* Mobile: roomier vertical padding (+6px top & bottom). */
  @media (max-width: 899px) {
    padding-top: 10px;
    padding-bottom: 8px;
  }
`,v=r.U.button.withConfig({displayName:"CountrySelector__Row",componentId:"sc-2cb059b3-5"})`
  ${x}
  color: ${e=>e.$selected?e.$bg:"inherit"};
  border: 0;
  /* One row, one dotted rule — dotted so a long list of equivalent countries does not read as many sections. */
  border-bottom: 1px dotted ${e=>m(e.$fg)};
  background: ${e=>e.$selected?e.$fg:e.$focused?f(e.$fg):"transparent"};
  cursor: ${e=>e.$sanctioned?"default":"pointer"};
  opacity: ${e=>e.$sanctioned?.4:1};

  &:hover {
    background: ${e=>e.$selected?e.$fg:f(e.$fg)};
  }

  /* Sanctioned rows: swap the country name for "Shipping sanctioned" on hover (both labels rendered; toggled here). */
  .holo-sanctioned {
    display: none;
  }
  &:hover .holo-name {
    display: none;
  }
  &:hover .holo-sanctioned {
    display: inline;
  }

  /* Mobile keeps roomier tap targets and so deliberately does NOT take the 2px above: a list this long is unusable at
     desktop density on a phone. Base is LIST_PAD_TOP_PX / LIST_PAD_BOTTOM_PX from rowLayout. */
  @media (max-width: 899px) {
    padding-top: 7px;
    padding-bottom: 7px;
  }
`,b=r.U.span.withConfig({displayName:"CountrySelector__RowName",componentId:"sc-2cb059b3-6"})`
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-transform: uppercase;
`,w=r.U.span.withConfig({displayName:"CountrySelector__RowCode",componentId:"sc-2cb059b3-7"})`
  flex: 0 0 auto;
  opacity: 0.6;
  text-transform: uppercase;
`,C=null,k=({value:e,onChange:r,bg:n,fg:i,topPx:a,variant:d="code",forcedHover:m=!1,onHoverChange:f})=>{let[x,k]=(0,o.useState)(!1),[$,_]=(0,o.useState)(null),[N,S]=(0,o.useState)(null),I=(0,o.useRef)(null),j=(0,o.useRef)(null),M=(0,o.useRef)(-1),U=(0,o.useRef)({str:"",ts:0}),E=(0,o.useRef)(r);(0,o.useEffect)(()=>{E.current=r},[r]),(0,o.useEffect)(()=>{if(!x)return void S(null);let t=e=>{let t=j.current,o=t?.querySelector(`[data-idx="${e}"]`);if(!t||!o)return;let r=t.querySelector("[data-header]")?.offsetHeight??0,n=o.offsetTop,i=n+o.offsetHeight;n-r<t.scrollTop?t.scrollTop=n-r:i>t.scrollTop+t.clientHeight&&(t.scrollTop=i-t.clientHeight)},o=e=>{e<0||e>=l.v.length||(M.current=e,S(l.v[e].code),t(e))},r=l.v.findIndex(t=>t.code===e);M.current=r,S(r>=0?l.v[r].code:null),U.current={str:"",ts:0},r>=0&&requestAnimationFrame(()=>t(r));let n=e=>{let t=e.target;I.current?.contains(t)||j.current?.contains(t)||k(!1)},i=e=>{if("Escape"===e.key)return void k(!1);if("ArrowDown"===e.key){e.preventDefault(),o(Math.min(l.v.length-1,M.current+1));return}if("ArrowUp"===e.key){e.preventDefault(),o(Math.max(0,M.current-1));return}if("Home"===e.key){e.preventDefault(),o(0);return}if("End"===e.key){e.preventDefault(),o(l.v.length-1);return}if("Enter"===e.key){e.preventDefault();let t=l.v[M.current];t&&!t.sanctioned&&(E.current(t.code),k(!1));return}if(1===e.key.length&&/[a-z]/i.test(e.key)){let t,r;e.preventDefault();let n=e.key.toLowerCase(),i=e.timeStamp,a=U.current,s=i-a.ts>700;a.ts=i,s?(t=n,r=0):1===a.str.length&&a.str===n?(t=n,r=M.current+1):(t=a.str+n,r=0),a.str=t;let d=((e,t)=>{let o=e.toLowerCase();if(!o)return -1;for(let e=0;e<l.v.length;e+=1){let r=(t+e)%l.v.length;if(l.v[r].name.toLowerCase().startsWith(o))return r}return -1})(t,r);d>=0&&o(d)}};return document.addEventListener("mousedown",n),document.addEventListener("keydown",i),()=>{document.removeEventListener("mousedown",n),document.removeEventListener("keydown",i)}},[x,e]);let P=()=>{if(x)return void k(!1);let e=I.current?.getBoundingClientRect();if(e&&1){let t=window.innerHeight,o=Math.max(8,Math.round(window.innerWidth-e.right));if(null!=a){let e=Math.round(Math.min(400,Math.max(300,t-a-12)));_({top:a,right:o,maxHeight:e})}else{let r=t-e.bottom-6-12,n=e.top-6-12,i=r<300&&n>r,a=Math.round(Math.min(Math.min(400,t-24),Math.max(300,i?n:r))),s=i?Math.round(e.top-6-a):Math.round(e.bottom+6);_({top:s=Math.max(12,Math.min(s,t-12-a)),right:o,maxHeight:a})}}k(!0)},T=(0,o.useRef)(P),D=(0,o.useRef)(x);(0,o.useEffect)(()=>{T.current=P,D.current=x});let L="code"===d&&null!=a;(0,o.useEffect)(()=>{if(!L)return;let e=()=>{D.current||T.current()};return C=e,()=>{C===e&&(C=null)}},[L]);let H=(0,l.A)(e),F="name"===d?H?.name??e:H?.code??e.toUpperCase(),R=x&&$&&"u">typeof document?(0,s.createPortal)((0,t.jsxs)(g,{ref:j,"data-country-panel":!0,role:"listbox",style:{top:$.top,right:$.right,maxHeight:$.maxHeight},$bg:n,$fg:i,children:[H&&(0,t.jsxs)(y,{"data-header":!0,$bg:n,$fg:i,"aria-hidden":!0,children:[(0,t.jsx)(b,{children:H.name}),(0,t.jsx)(w,{children:H.code})]}),l.v.map((o,a)=>(0,t.jsxs)(v,{type:"button",role:"option","data-idx":a,"data-focused":o.code===N?"true":void 0,"aria-selected":o.code===e,"aria-disabled":o.sanctioned||void 0,$selected:o.code===e,$sanctioned:o.sanctioned,$focused:o.code===N,$bg:n,$fg:i,onPointerDown:e=>e.stopPropagation(),onClick:()=>{o.sanctioned||(r(o.code),k(!1))},children:[(0,t.jsx)(b,{children:o.sanctioned?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{className:"holo-name",children:o.name}),(0,t.jsx)("span",{className:"holo-sanctioned",children:"Shipping sanctioned"})]}):o.name}),(0,t.jsx)(w,{children:o.code})]},o.code))]}),document.body):null;return(0,t.jsxs)(p,{onMouseEnter:()=>f?.(!0),onMouseLeave:()=>f?.(!1),children:[(0,t.jsxs)(u,{ref:I,type:"button","data-country-trigger":"",onPointerDown:e=>e.stopPropagation(),onClick:()=>{"name"===d&&C&&window.matchMedia("(max-width: 899px)").matches?C():P()},$forcedHover:m,$variant:d,"aria-haspopup":"listbox","aria-expanded":x,title:H?`Inventory country: ${H.name}`:"Select country",children:["code"===d?(0,t.jsx)(h,{children:F}):F,"code"===d&&(0,t.jsx)(c,{})]}),R]})};e.s(["f",0,k],44315);var $=e.i(11452);function _(e){return(0,l.A)(e)?.name??e.toUpperCase()}function N(e){let t=_(e.newCountry),o=e.removed.reduce((e,t)=>e+t.quantity,0);return 1===o?`1 item from your cart is unavailable when shipping to ${t}.`:`${o} items from your cart are unavailable when shipping to ${t}.`}function S(e){let t=e.removed.reduce((e,t)=>e+t.quantity,0);return`${t} ${1===t?"item":"items"} can’t ship to ${e.newCountry.toUpperCase()}`}e.s(["z",0,function(e,t){let o=function(e,t){if(0===t.length)return[];let o=new Set(t);return e.filter(e=>o.has(e.productId))}(e.cartBefore,t);return 0===o.length?null:{id:`${e.previousCountry}->${e.newCountry}:${Date.now()}`,previousCountry:e.previousCountry,newCountry:e.newCountry,cartBefore:e.cartBefore,removed:o}},"E",0,N,"H",0,S,"U",0,_,"K",0,function(e,t,o,r){return e?{previousCountry:e.previousCountry,newCountry:o,cartBefore:e.cartBefore,removedForNewCountry:[],removedForSupersededCountries:[...new Set([...e.removedForSupersededCountries,...e.removedForNewCountry])]}:{previousCountry:t,newCountry:o,cartBefore:r,removedForNewCountry:[],removedForSupersededCountries:[]}},"W",0,function(e){return e.map(e=>({productId:e.productId,title:e.title,quantity:e.quantity,unitPrice:e.unitPrice}))}],65161);let I=({variant:e="inline",role:o="status",message:r,error:n,actions:i,...a})=>(0,t.jsxs)(j,{role:o,"data-cart-notice":e,$variant:e,...a,children:[(0,t.jsxs)(M,{children:[(0,t.jsx)("span",{children:r}),n?(0,t.jsx)(U,{role:"alert",children:n}):null]}),i?(0,t.jsx)(E,{children:i}):null]}),j=r.U.div.withConfig({displayName:"CartNotice__Notice",componentId:"sc-27a907bf-0"})`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px 16px;
  box-sizing: border-box;
  border: 1px solid color-mix(in srgb, var(--surface-fg) 42%, transparent);
  background: var(--surface-bg);
  color: var(--surface-fg);
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif;
  font-size: 12px;
  line-height: 150%;

  ${e=>"inline"===e.$variant?`
    margin: 16px 0;
    padding: 10px 12px;
  `:`
    position: fixed;
    top: 80px;
    left: 50%;
    transform: translateX(-50%);
    width: min(720px, calc(100vw - 32px));
    z-index: 10250;
    padding: 10px 14px;
    box-shadow: 0 1px 0 color-mix(in srgb, var(--surface-fg) 12%, transparent);

    @media (max-width: 899px) {
      top: 72px;
      width: calc(100vw - 24px);
    }

    /* Desktop shows the nav bar's one-line form instead (NavCountryCartEvictionNotice). */
    @media (min-width: 900px) {
      display: none;
    }
  `}
`,M=r.U.div.withConfig({displayName:"CartNotice__Copy",componentId:"sc-27a907bf-1"})`
  flex: 1 1 220px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
`,U=r.U.span.withConfig({displayName:"CartNotice__ErrorText",componentId:"sc-27a907bf-2"})`
  color: color-mix(in srgb, #df1b41 58%, var(--surface-fg));
`,E=r.U.div.withConfig({displayName:"CartNotice__Actions",componentId:"sc-27a907bf-3"})`
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  flex: 0 0 auto;
`,P=r.U.button.withConfig({displayName:"CartNotice__CartNoticeAction",componentId:"sc-27a907bf-4"})`
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;

  &:disabled {
    opacity: 0.55;
    cursor: default;
  }

  &:hover:not(:disabled) {
    opacity: 0.75;
  }
`,T=(0,r.U)(P).withConfig({displayName:"CartNotice__CartNoticeDismiss",componentId:"sc-27a907bf-5"})`
  opacity: 0.7;
`;e.s(["B",0,I,"e",0,P,"K",0,T],32456);let D=({eviction:e,onUndo:o,onDismiss:r,hitTarget:n=!1})=>{let i=_(e.previousCountry),a=!!e.restoring,s=`Undo — back to ${i}`;return(0,t.jsxs)(L,{"data-country-cart-eviction":n?"nav-hit":"nav","data-eviction-id":e.id,role:n?void 0:"status",title:e.error??N(e),children:[e.error?(0,t.jsx)(F,{role:n?void 0:"alert",children:e.error}):(0,t.jsx)(H,{children:S(e)}),(0,t.jsx)(R,{type:"button",onClick:o,disabled:a,"aria-busy":a||void 0,"aria-label":s,title:s,children:a?"Restoring…":"Undo"}),(0,t.jsx)(A,{type:"button",onClick:r,disabled:a,"aria-label":"Dismiss",title:"Dismiss",children:"×"})]})},L=r.U.div.withConfig({displayName:"CountryCartEvictionNotice__NavNotice",componentId:"sc-36f4b7e9-0"})`
  display: inline-flex;
  align-items: baseline;
  gap: 12px;
  min-width: 0;
  font-size: 11px;
  font-family: inherit;
  text-transform: uppercase;
  white-space: nowrap;
  color: inherit;
`,H=r.U.span.withConfig({displayName:"CountryCartEvictionNotice__NavNoticeMessage",componentId:"sc-36f4b7e9-1"})`
  /* Never reach the left column: the right column is shrink-to-fit, so this row grows leftward. */
  max-width: calc(40vw - 220px);
  overflow: hidden;
  text-overflow: ellipsis;
`,F=(0,r.U)(H).withConfig({displayName:"CountryCartEvictionNotice__NavNoticeError",componentId:"sc-36f4b7e9-2"})`
  color: color-mix(in srgb, #df1b41 58%, currentColor);
`,R=r.U.button.withConfig({displayName:"CountryCartEvictionNotice__NavNoticeAction",componentId:"sc-36f4b7e9-3"})`
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-transform: inherit;
  text-decoration: underline dotted;
  text-underline-offset: 2px;
  cursor: pointer;
  transition: opacity 0.2s ease;

  &:disabled {
    opacity: 0.55;
    cursor: default;
  }

  &:hover:not(:disabled) {
    opacity: 0.7;
  }
`,A=(0,r.U)(R).withConfig({displayName:"CountryCartEvictionNotice__NavNoticeDismiss",componentId:"sc-36f4b7e9-4"})`
  text-decoration: none;
  font-size: 13px;
  line-height: 1;
`;e.s(["c",0,({eviction:e,variant:o,onUndo:r,onDismiss:n})=>{let i=_(e.previousCountry),a=!!e.restoring;return(0,t.jsx)(I,{"data-country-cart-eviction":o,"data-eviction-id":e.id,variant:o,message:N(e),error:e.error,actions:(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(P,{type:"button",onClick:r,disabled:a,"aria-busy":a||void 0,children:a?"Restoring…":`Undo — back to ${i}`}),(0,t.jsx)(T,{type:"button",onClick:n,disabled:a,"aria-label":"Dismiss",children:"Dismiss"})]})})},"B",0,D],18467);var B=e.i(79211),O=e.i(17667),z=e.i(82297);let q=e=>e?"none":(0,B.B)(["color","background"]),W=`
  font-size: 14px;
  font-family: 'Suisse Mono', 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Mono', monospace;
`,K=r.U.div.withConfig({displayName:"Nav__NavLeftColumn",componentId:"sc-b84212a-0"})`
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px 12px 16px 16px;
  margin: 0;
  ${W}
  z-index: ${e=>e.$interactiveOnly||e.$detailOpen?10150:10250};
  @media (max-width: 899px) {
    ${e=>e.$detailOpen?"z-index: 10350;":""}
  }
  color: ${e=>`var(--press-boot-fg, ${e.$textColor})`};
  opacity: ${e=>+!e.$interactiveOnly};
  pointer-events: auto;
  background: transparent;
  transition: ${e=>q(e.$snapColor)};
`,Q=r.U.div.withConfig({displayName:"Nav__NavRightColumn",componentId:"sc-b84212a-1"})`
  position: fixed;
  top: ${5}px;
  right: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  padding: ${16}px ${16}px 16px 12px;
  margin: 0;
  ${W}
  z-index: ${e=>(e.$interactiveOnly,10260)};
  color: ${e=>`var(--press-boot-fg, ${e.$textColor})`};
  opacity: ${e=>+!e.$interactiveOnly};
  pointer-events: auto;
  background: transparent;
  transition: ${e=>q(e.$snapColor)};
`,X=r.U.div.withConfig({displayName:"Nav__NavRowDividerLeft",componentId:"sc-b84212a-2"})`
  position: fixed;
  top: ${44}px;
  left: 16px;
  height: 1px;
  /* Mobile (this base value; desktop overrides width to 60vw below): 16px inset on BOTH sides so the line ends 16px
     from the right edge instead of running off-screen. */
  width: calc(100% - 32px);
  z-index: ${e=>e.$interactiveOnly||e.$detailOpen?10150:10250};
  background: currentColor;
  color: ${e=>`var(--press-boot-fg, ${e.$textColor})`};
  opacity: ${e=>+!e.$interactiveOnly};
  pointer-events: none;
  isolation: isolate;
  overflow: visible;
  transition: ${e=>q(e.$snapColor)};

  @media (min-width: ${900}px) {
    width: 60vw;
  }
`,J=r.U.div.withConfig({displayName:"Nav__NavRowDividerRight",componentId:"sc-b84212a-3"})`
  display: none;
  position: fixed;
  top: ${44}px;
  left: calc(60vw - 32px);
  right: ${16}px;
  height: 1px;
  z-index: ${e=>(e.$interactiveOnly,10150)};
  background: currentColor;
  color: ${e=>`var(--press-boot-fg, ${e.$textColor})`};
  opacity: 1;
  pointer-events: none;
  isolation: isolate;
  overflow: visible;
  transition: ${e=>q(e.$snapColor)};

  @media (min-width: ${900}px) {
    display: block;
  }
`,G=r.U.div.withConfig({displayName:"Nav__NavTopRowLinks",componentId:"sc-b84212a-4"})`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 16px;
  padding-bottom: 10px;
`,V=r.U.div.withConfig({displayName:"Nav__NavTopRowCart",componentId:"sc-b84212a-5"})`
  /* Nudged up 2px on its own, so the theme row and the divider below keep their places. Phones sit it back at 0. */
  position: relative;
  top: -2px;
  display: flex;
  justify-content: flex-end;
  align-items: baseline;
  gap: 12px;
  padding-bottom: 10px;

  @media (max-width: 899px) {
    top: 0;
  }
`,Y=r.U.div.withConfig({displayName:"Nav__NavEvictionSlot",componentId:"sc-b84212a-6"})`
  display: none;
  margin-right: 8px;

  @media (min-width: ${900}px) {
    display: flex;
  }
`,Z=r.U.div.withConfig({displayName:"Nav__NavSectionLinks",componentId:"sc-b84212a-7"})`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 16px;

  @media (max-width: 899px) {
    display: none;
  }
`,ee=r.U.span.withConfig({displayName:"Nav__NavLinkRest",componentId:"sc-b84212a-8"})`
  display: inline-block;
  vertical-align: baseline;
  max-width: ${e=>e.$expanded?"8em":"0"};
  overflow: clip;
  white-space: nowrap;
  transition: max-width 0.35s ease;
`,et=(0,r.U)(n.default).withConfig({displayName:"Nav__NavLink",componentId:"sc-b84212a-9"})`
  font-size: 11px;
  font-family: inherit;
  text-decoration: none;
  color: inherit;
  text-transform: uppercase;

  &:hover ${ee} {
    max-width: 8em;
  }
`,eo=r.U.button.withConfig({displayName:"Nav__NavActionButton",componentId:"sc-b84212a-10"})`
  font-size: 11px;
  font-family: inherit;
  text-decoration: none;
  color: inherit;
  text-transform: uppercase;
  transition: opacity 0.2s ease;
  opacity: ${e=>e.$forcedHover?.7:1};
  background: transparent;
  border: 0;
  padding: 0;
  margin: 0;
  cursor: pointer;

  &:hover {
    opacity: 0.7;
  }
`,er=(0,r.U)(eo).withConfig({displayName:"Nav__CartNavActionButton",componentId:"sc-b84212a-11"})``,en=(0,r.U)(et).withConfig({displayName:"Nav__CartNavLink",componentId:"sc-b84212a-12"})`
  transition: opacity 0.2s ease;
`,ei=r.U.span.withConfig({displayName:"Nav__CartNavSplitWrap",componentId:"sc-b84212a-13"})`
  display: inline-flex;
  align-items: baseline;
  gap: 0.35em;
  font-size: 11px;
  font-family: inherit;
  text-transform: uppercase;
  transition: opacity 0.2s ease;
  opacity: ${e=>e.$forcedHover?.7:1};

  &:hover {
    opacity: 0.7;
  }
`,ea=(0,r.U)(n.default).withConfig({displayName:"Nav__CartWordLink",componentId:"sc-b84212a-14"})`
  font-size: inherit;
  font-family: inherit;
  text-decoration: none;
  color: inherit;
  text-transform: uppercase;
  cursor: pointer;
`;r.U.button.withConfig({displayName:"Nav__CartCountButton",componentId:"sc-b84212a-15"})`
  font-size: inherit;
  font-family: inherit;
  text-transform: uppercase;
  color: inherit;
  background: transparent;
  border: 0;
  padding: 0;
  margin: 0;
  cursor: pointer;
  line-height: inherit;

  &:hover {
    opacity: 0.7;
  }
`;let es=r.U.span.withConfig({displayName:"Nav__CartCountWrap",componentId:"sc-b84212a-16"})`
  display: inline;
  border-radius: 2px;
  padding: 1px 3px;
  margin: -1px -3px;
  /* Boot values first, like the rest of the nav: this pill is the page's ink INVERTED, so on a load with items in the cart
     it was the one element that jumped straight to the final yellow while everything around it was still resolving. The
     variables are gone by the time React's own colour is live, after which these are the props again. */
  background: ${e=>e.$inverted?`var(--press-boot-fg, ${e.$fg})`:"transparent"};
  color: ${e=>e.$inverted?`var(--press-boot-bg, ${e.$bg})`:"inherit"};
  transition: ${(0,B.B)(["background","color"])};
  white-space: pre;
`,el=`
  max-width: 28px;
  overflow: visible;
  opacity: 1;
  pointer-events: auto;
  transition: opacity 200ms ease var(--in-delay, 0ms);
`,ed=(e,t)=>`
  ${e} {
    transition: stroke-width 150ms ease;
  }
  &:hover ${e},
  &[data-hot] ${e} {
    stroke-width: ${t};
  }
`,ec=(0,r.U)(eo).withConfig({displayName:"Nav__ThemeToggleButton",componentId:"sc-b84212a-17"})`
  width: ${28}px;
  height: ${28}px;
  font-size: 22px;
  line-height: 1;
  text-transform: none;
  text-align: center;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`,ep=(0,r.U)(ec).withConfig({displayName:"Nav__ThemeIconButton",componentId:"sc-b84212a-18"})`
  opacity: 1;
  ${ed("path",1)}
`,eu=r.U.div.withConfig({displayName:"Nav__ThemeRow",componentId:"sc-b84212a-19"})`
  display: flex;
  align-items: center;
  margin-top: -16px;
  /* 13px, not 12: the slots now centre every mark, where the sun and moon used to carry their own 1px drop. */
  transform: translate(4px, 13px);

  & > [data-theme-option] {
    flex: none;
    transition: opacity ${200}ms ease;
  }

  & > [data-current] {
    order: 1;
  }

  /* Each revealed mark carries its own --in-delay / --out-delay (see the Nav render), so they fade in right to left and
     out left to right. Each folds its width only once its own fade is done; the far one goes first, so nothing still
     visible shifts. */
  & > [data-theme-option]:not([data-current]) {
    max-width: 0;
    overflow: hidden;
    opacity: 0;
    pointer-events: none;
    transition:
      opacity ${200}ms ease var(--out-delay, 0ms),
      max-width 0s linear calc(var(--out-delay, 0ms) + ${200}ms);
  }

  ${e=>e.$open?`&& > [data-theme-option] { ${el} }`:""}
  &:has(:focus-visible) > [data-theme-option] {
    ${el}
  }
  /* \`data-picked\`: a theme was just chosen, so the row stays shut under the pointer until it leaves. Real hover only:
     a phone's sticky :hover after a tap would otherwise hold the row open. */
  @media (hover: hover) {
    &:hover:not([data-picked]) > [data-theme-option] {
      ${el}
    }
  }

  /* \`data-snap\`: the theme just changed, so the row shuts at once rather than fading the others out. */
  &&&[data-snap] > [data-theme-option] {
    transition: none;
  }
`,eh=r.U.button.withConfig({displayName:"Nav__BookThemeCircle",componentId:"sc-b84212a-20"})`
  width: ${28}px;
  height: ${28}px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  /* Inherit the nav's (theme-driven) text color so the border matches the selected theme's text — a bare
   * <button> otherwise uses the UA default color, not the theme foreground. */
  color: inherit;
  /* The swatch and its hairline outline are the child SVG circle, not a CSS border + background: iOS Safari
     drops the top arc of a sub-pixel (0.375px) border-radius border, while SVG strokes render the same everywhere — the
     sun and moon beside it already are. */
  border: 0;
  background: none;
  cursor: pointer;
  padding: 0;
  & > svg {
    display: block;
    overflow: visible;
  }
  /* The reveal fade comes from ThemeRow. */
  opacity: 1;
  ${ed("circle",.75)}
`,em=(0,r.U)(n.default).withConfig({displayName:"Nav__LogoLink",componentId:"sc-b84212a-21"})`
  font-size: 17px;
  font-family: inherit;
  text-decoration: none;
  color: inherit;
  transition: opacity 0.2s ease;
  opacity: ${e=>e.$forcedHover?.7:1};

  &:hover {
    opacity: 0.7;
  }
`,ef=r.U.div.withConfig({displayName:"Nav__FeaturedSlot",componentId:"sc-b84212a-22"})`
  display: grid;
  /* Tighten the gap below the nav divider by 2px (matches the other bracketed-label rules). */
  margin-top: -2px;
  & > * {
    grid-area: 1 / 1;
  }
`,eg=r.U.span.withConfig({displayName:"Nav__FeaturedLink",componentId:"sc-b84212a-23"})`
  font-size: 11px;
  font-family: inherit;
  text-decoration: none;
  text-transform: uppercase;
  color: inherit;
  cursor: default;
  transition: opacity 0.2s ease;
  opacity: 1;

  &:hover {
    opacity: 1;
  }

  /* Mobile book detail: slide out to the left 10px + fade as the "return to shelf" link crosses in.
     Desktop is untouched — the featured label always shows there.
     $hide takes it out from the TAP that opens a book, before the return link exists, and with no delay: a coverflow
     open slides the book over first, and the scroll re-anchor at its end would otherwise rename the label on screen.
     The 100ms delay stays on the way back in, where it lets the return link leave first. */
  @media (max-width: 899px) {
    transform: translateX(${e=>e.$showReturn||e.$hide?"-10px":"0"});
    opacity: ${e=>e.$showReturn||e.$hide?0:e.$forcedHover?.7:1};
    transition: opacity 300ms ease, transform 300ms ease;
    transition-delay: ${e=>e.$showReturn||e.$hide?"0ms":"100ms"};
    pointer-events: ${e=>e.$showReturn||e.$hide?"none":"auto"};
  }
`,ex=r.U.div.withConfig({displayName:"Nav__MobileReturnToShelf",componentId:"sc-b84212a-24"})`
  display: none;

  @media (max-width: 899px) {
    /* Flex, not block: as a block the inline-flex link sat on a line box built from the nav's larger inherited font, which
       dropped the return label's baseline 3px below the featured label it swaps with. As a flex item it starts at the
       slot's top like the label does, so the two share a baseline and the crossfade doesn't shift. */
    display: flex;
    transform: translateX(${e=>e.$showReturn?"0":"10px"});
    opacity: ${e=>+!!e.$showReturn};
    transition: opacity 300ms ease, transform 300ms ease;
    transition-delay: 100ms;
    pointer-events: ${e=>e.$showReturn?"auto":"none"};
  }
`,ey=null,ev=new Set;function eb(e){return ev.add(e),()=>{ev.delete(e)}}let ew=({frozen:e=!1})=>{let r=(0,o.useSyncExternalStore)(eb,()=>ey,()=>null),[n,i]=(0,o.useState)(r);return e||n===r||i(r),(0,t.jsx)(t.Fragment,{children:`[ ${(e?n:r)??"NEW & FEATURED RELEASES"} ]`})};e.s(["w",0,({onCartClick:e,interactiveOnly:r=!1,detailOpen:n=!1,forcedHoverKey:s=null,isLightTheme:l=!1,isBookTheme:d=!1,themeKind:c="light",manualThemeKind:p=null,onSelectTheme:u,textColor:h="#F7F7EF",bgColor:m="transparent",bookThemeColor:f,snapColor:g=!1,magnifierActive:x=!1,onToggleMagnifier:y,selectedCountry:v,onCountryChange:b,onHoverChange:w,onLogoClick:C,onNavigateSection:_,showReturnToShelf:N=!1,hideFeaturedLabel:S=!1,onReturnToShelf:I,returnToShelfLabel:j="return to shelf",returnToShelfHref:M="/",hideSectionLinks:U=!1,countryCartEviction:E=null,onUndoCountryCartEviction:P,onDismissCountryCartEviction:T})=>{let{itemCount:L,isCartReady:H}=(0,a.P)(),F=!H&&0===L,R=F?"Cart, loading":`Cart, ${L} ${1===L?"item":"items"}`,A=(0,i.useRouter)(),B="color"!==c||f?c:"light",q=["light","color","dark"].filter(e=>e!==B&&("color"!==e||f)),W=s?.startsWith("theme-")?s.slice(6):null,[eo,el]=(0,o.useState)(!1),[ed,ec]=(0,o.useState)(B);(0,o.useEffect)(()=>{(0,O.x)()},[]),(0,o.useEffect)(()=>{let e=window.setTimeout(()=>ec(B),200);return()=>window.clearTimeout(e)},[B]);let[ey,ev]=(0,o.useState)(!1),[eb,eC]=(0,o.useState)("mouse"),ek=(0,o.useRef)(null),[e$,e_]=(0,o.useState)(!1),eN=e=>{ev(e),w?.(e?"theme":null)};(0,o.useEffect)(()=>{if(!ey)return;let e=e=>{ek.current?.contains(e.target)||(ev(!1),w?.(null))};return document.addEventListener("pointerdown",e,!0),()=>document.removeEventListener("pointerdown",e,!0)},[ey,w]);let eS=(e,t)=>B!==e||e$?`${t} theme`:`Theme: ${t}, change theme`,eI=e=>{let t=q.length-1-q.indexOf(e);return{"data-theme-option":"","data-current":B===e?"":void 0,"data-hot":W===e?"":void 0,onPointerEnter:t=>{"mouse"!==t.pointerType||eo||w?.(`theme-${e}`)},onPointerLeave:e=>{"mouse"!==e.pointerType||eo||w?.("theme")},onClick:t=>((e,t=!1)=>{if(t){e_(!1),e!==B&&u?.(e);return}"mouse"!==eb?e===B?eN(!ey):(eN(!1),u?.(e)):(el(!0),w?.(null),u?.(e))})(e,0===t.detail),tabIndex:r?-1:B===e||e$?0:-1,...B===e?{"aria-expanded":e$,onKeyDown:e=>{e$||"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),e_(!0))}}:{},style:B===e?void 0:{"--in-delay":`${70*t}ms`,"--out-delay":`${(q.length-1-t)*70}ms`}}},ej=(0,t.jsx)(es,{$inverted:L>0,$fg:h,$bg:m,children:`[ Cart ${L} ]`}),eM=e=>{_?_(e):A.push(`/?section=${e}`)},eU={$interactiveOnly:r,$textColor:h,$bgColor:m,$snapColor:g};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(K,{"data-vv-follow":"top",...eU,$detailOpen:n,"aria-hidden":r,"data-press-nav":r?void 0:"",children:[(0,t.jsxs)(G,{children:[(0,t.jsx)(em,{href:"/","aria-label":"Stripe Press",$forcedHover:"logo"===s,onMouseEnter:()=>w?.("logo"),onMouseLeave:()=>w?.(null),onClick:e=>{C&&(e.preventDefault(),C())},children:"STRIPE PRESS"}),!U&&(0,t.jsxs)(Z,{as:"nav","aria-label":"Stripe Press sections",children:[(0,t.jsxs)(et,{href:"/books","aria-label":"Books",$forcedHover:"books"===s,onMouseEnter:()=>w?.("books"),onMouseLeave:()=>w?.(null),onClick:e=>{e.preventDefault(),eM("books")},children:["[ B",(0,t.jsx)(ee,{$expanded:"books"===s,children:"OOKS"})," ]"]}),(0,t.jsxs)(et,{href:"/multimedia","aria-label":"Multimedia",$forcedHover:"films"===s,onMouseEnter:()=>w?.("films"),onMouseLeave:()=>w?.(null),onClick:e=>{e.preventDefault(),eM("films")},children:["[ M",(0,t.jsx)(ee,{$expanded:"films"===s,children:"ULTIMEDIA"})," ]"]}),z.E&&(0,t.jsxs)(et,{href:"/artifacts","aria-label":"Artifacts",$forcedHover:"artifacts"===s,onMouseEnter:()=>w?.("artifacts"),onMouseLeave:()=>w?.(null),onClick:e=>{e.preventDefault(),eM("artifacts")},children:["[ A",(0,t.jsx)(ee,{$expanded:"artifacts"===s,children:"RTIFACTS"})," ]"]})]})]}),(0,t.jsxs)(ef,{children:[(0,t.jsx)(eg,{$forcedHover:"featured"===s,$showReturn:N,$hide:S,onMouseEnter:()=>w?.("featured"),onMouseLeave:()=>w?.(null),children:(0,t.jsx)(ew,{frozen:S||N})}),(0,t.jsx)(ex,{$showReturn:N,"aria-hidden":!N,children:(0,t.jsxs)($.M,{href:M,tabIndex:N?0:-1,onClick:e=>{e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||0!==e.button||(e.preventDefault(),I?.())},children:[(0,t.jsx)($.v,{"aria-hidden":!0,children:(0,t.jsxs)("svg",{width:"8",height:"8",viewBox:"0 0 20 19",fill:"none",children:[(0,t.jsx)("path",{d:"M19.11 9.11H2.22",strokeWidth:"2.5",strokeMiterlimit:"10"}),(0,t.jsx)("path",{d:"M10.17 17.15L2.12 9.11L10.17 1.06",strokeWidth:"2.5",strokeMiterlimit:"10"})]})}),(0,t.jsx)($.d,{children:j})]})})]})]}),(0,t.jsx)(X,{"data-vv-follow":"top",...eU,$detailOpen:n,"aria-hidden":!0}),(0,t.jsx)(J,{"data-vv-follow":"top",...eU,"aria-hidden":!0}),(0,t.jsxs)(Q,{"data-vv-follow":"top",...eU,"aria-hidden":r,"data-press-nav":r?void 0:"",children:[(0,t.jsxs)(V,{children:[E&&P&&T&&(0,t.jsx)(Y,{children:(0,t.jsx)(D,{eviction:E,onUndo:P,onDismiss:T,hitTarget:r})}),!e&&(0,t.jsx)(en,{href:"/cart","aria-label":R,"aria-busy":F||void 0,"data-cart-toggle":"",$forcedHover:"cart"===s,onMouseEnter:()=>w?.("cart"),onMouseLeave:()=>w?.(null),children:ej}),e&&r&&(0,t.jsx)(er,{type:"button",onClick:e,"aria-label":R,"aria-busy":F||void 0,"data-cart-toggle":"",$forcedHover:"cart"===s,onMouseEnter:()=>w?.("cart"),onMouseLeave:()=>w?.(null),children:ej}),e&&!r&&(0,t.jsx)(ei,{$forcedHover:"cart"===s,onMouseEnter:()=>w?.("cart"),onMouseLeave:()=>w?.(null),children:(0,t.jsx)(ea,{href:"/cart","aria-label":R,"aria-busy":F||void 0,"data-cart-toggle":"",onClick:t=>{t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||(t.preventDefault(),e())},children:ej})}),v&&b&&(0,t.jsx)(k,{value:v,onChange:b,bg:m,fg:h,topPx:44,forcedHover:"country"===s,onHoverChange:e=>w?.(e?"country":null)})]}),(0,t.jsxs)(eu,{ref:ek,$open:"theme"===s||null!=W||ey||e$,role:"group","aria-label":"Theme",onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||e_(!1)},onKeyDown:e=>{"Escape"===e.key&&e$&&(e.preventDefault(),e.stopPropagation(),e_(!1),e.currentTarget.querySelector("[data-current]")?.focus())},"data-picked":eo?"":void 0,"data-snap":ed!==B?"":void 0,onPointerDownCapture:e=>eC(e.pointerType),onPointerEnter:e=>{"mouse"!==e.pointerType||eo||w?.("theme")},onPointerLeave:e=>{"mouse"===e.pointerType&&(el(!1),w?.(null))},children:[(0,t.jsx)(ep,{type:"button",...eI("light"),onPointerDown:e=>e.stopPropagation(),$active:"light"===p,$forcedHover:!1,"aria-pressed":"light"===p,"aria-label":eS("light","Morning"),title:"Morning theme",children:(0,t.jsxs)("svg",{width:"20",height:"20",viewBox:"128.5 0 21 20",fill:"light"===p?"currentColor":"none","aria-hidden":"true",children:[(0,t.jsx)("path",{d:"M139.18 13.63C141.29 13.63 142.99 11.92 142.99 9.82C142.99 7.72 141.29 6.01 139.18 6.01C137.08 6.01 135.37 7.72 135.37 9.82C135.37 11.92 137.08 13.63 139.18 13.63Z",stroke:"currentColor",strokeWidth:"0.5",strokeMiterlimit:"10",strokeLinecap:"round"}),(0,t.jsx)("path",{d:"M139.17 0.25V2.75",stroke:"currentColor",strokeWidth:"0.5",strokeMiterlimit:"10",strokeLinecap:"round"}),(0,t.jsx)("path",{d:"M129.61 9.83H134.47",stroke:"currentColor",strokeWidth:"0.5",strokeMiterlimit:"10",strokeLinecap:"round"}),(0,t.jsx)("path",{d:"M139.19 19.38V14.53",stroke:"currentColor",strokeWidth:"0.5",strokeMiterlimit:"10",strokeLinecap:"round"}),(0,t.jsx)("path",{d:"M148.74 9.8H143.83",stroke:"currentColor",strokeWidth:"0.5",strokeMiterlimit:"10",strokeLinecap:"round"}),(0,t.jsx)("path",{d:"M139.17 0.25V5",stroke:"currentColor",strokeWidth:"0.5",strokeMiterlimit:"10",strokeLinecap:"round"}),(0,t.jsx)("path",{d:"M132.41 3.06L135.79 6.44",stroke:"currentColor",strokeWidth:"0.5",strokeMiterlimit:"10",strokeLinecap:"round"}),(0,t.jsx)("path",{d:"M132.42 16.59L135.69 13.32",stroke:"currentColor",strokeWidth:"0.5",strokeMiterlimit:"10",strokeLinecap:"round"}),(0,t.jsx)("path",{d:"M145.95 16.57L142.56 13.18",stroke:"currentColor",strokeWidth:"0.5",strokeMiterlimit:"10",strokeLinecap:"round"}),(0,t.jsx)("path",{d:"M145.93 3.04L142.49 6.49",stroke:"currentColor",strokeWidth:"0.5",strokeMiterlimit:"10",strokeLinecap:"round"})]})}),f&&(0,t.jsx)(eh,{type:"button",...eI("color"),onPointerDown:e=>e.stopPropagation(),$active:"color"===c,"aria-pressed":"color"===c,"aria-label":eS("color","Noon"),title:"Noon theme",children:(0,t.jsx)("svg",{width:"17",height:"17",viewBox:"0 0 17 17","aria-hidden":"true",children:(0,t.jsx)("circle",{cx:"8.5",cy:"8.5",r:"8.3125",fill:f,stroke:"currentColor",strokeWidth:"0.375"})})}),(0,t.jsx)(ep,{type:"button",onPointerDown:e=>e.stopPropagation(),...eI("dark"),$active:"dark"===p,$forcedHover:!1,"aria-pressed":"dark"===p,"aria-label":eS("dark","Night"),title:"Night theme",children:(0,t.jsx)("svg",{width:"14",height:"18",viewBox:"49 0 13 19",style:{transform:"translateX(1px)"},fill:"dark"===p?"currentColor":"none","aria-hidden":"true",children:(0,t.jsx)("path",{d:"M54.25 9.64C53.97 5.73 56.49 2.25 60.15 1C59.37 0.85 58.55 0.78 57.71 0.83C52.8 1.15 49.09 5.23 49.42 9.96C49.75 14.68 54 18.24 58.92 17.92C59.76 17.86 60.56 17.69 61.31 17.44C57.5 16.67 54.53 13.56 54.25 9.64Z",stroke:"currentColor",strokeWidth:"0.5",strokeLinecap:"round",strokeLinejoin:"round"})})})]})]})]})},"b",0,function(e){e!==ey&&(ey=e,ev.forEach(e=>e()))}],77350)},14378,7520,e=>{var t=e.i(91398),o=e.i(91788),r=e.i(60814),n=e.i(46831);let i=r.U.span.withConfig({displayName:"ButtonLabel__ButtonPlus",componentId:"sc-11eb72ec-0"})`
  /* Suisse's plus sits below the label's optical center. Scale the lift with the type. */
  position: relative;
  top: -0.08em;
`,a=r.U.svg.withConfig({displayName:"ButtonLabel__ButtonArrow",componentId:"sc-11eb72ec-1"})`
  display: inline-block;
  width: 0.62em;
  height: 0.62em;
  vertical-align: baseline;
  overflow: visible;
  ${e=>e.$mirrored?"transform: scaleX(-1);":""}
`,s=({mirrored:e=!1})=>(0,t.jsx)(a,{$mirrored:e,viewBox:"0 0 10 10",fill:"none","aria-hidden":!0,children:(0,t.jsx)("path",{d:"M1 9 9 1M2.5 1H9v6.5",stroke:"currentColor",strokeWidth:"1.1",vectorEffect:"non-scaling-stroke"})}),l=r.U.span.withConfig({displayName:"ButtonLabel__LabelText",componentId:"sc-11eb72ec-2"})`
  position: relative;
  top: -0.07em;
`,d=({children:e})=>(0,t.jsx)(l,{children:o.default.Children.toArray(e).join("").split(/([+↗↖])/).map((e,o)=>"+"===e?(0,t.jsx)(i,{children:"+"},o):"↗"===e||"↖"===e?(0,t.jsx)(s,{mirrored:"↖"===e},o):e)});e.s(["P",0,d,"o",0,s],7520);var c=e.i(69885),p=e.i(79211);let u="@media (max-width: 899px)",h=r.U.footer.withConfig({displayName:"HomeFooter__FooterRoot",componentId:"sc-9d9b6a1a-0"})`
  /* Re-declares the four surface vars this footer actually reads (bg, fg, rule, muted), so everything below keeps referring to
     them and nothing here needs to know which theme is on. */
  ${e=>e.$booksSurface?n.$E:r.m``}
  position: relative;
  /* Above the fixed "return to shelf" link (z-index 20050) so the footer covers it when scrolled to. */
  z-index: 20060;
  width: 100%;
  box-sizing: border-box;
  /* The catalogue-to-Websites breathing room, a fifth deeper on desktop. Clamp padding for very tall viewports. */
  padding: max(0px, calc(${n.wK} * 1.2)) 16px 6px;
  background: var(--surface-bg);

  ${u} {
    /* Half the desktop-derived room (which had 40px added for the phone): the last row's own tail is deepened on a phone
       to nearly match it (AccordionContentTail), so the dark end of Podcasts and the light start of the footer read as one
       even gap either side of the ground change (Nick, 2026-11-12). The footer's measured height feeds homeFooterSpacing,
       so the scroll room after it shrinks to match. */
    padding-top: max(0px, calc((${n.wK} + 40px) / 2));
    /* Seats the © line close to the bottom of the page. */
    padding-bottom: 12px;
  }
  color: var(--surface-fg);
  transition: ${(0,p.B)(["background","color"],200,"ease")};

  /* Bleeds up over homeFooterSpacing's slack (--home-footer-slack, set by pages/index.tsx), which is otherwise a strip of
     bare page between the last accordion row and this footer. Absolute, so the measured footer height ignores it. */
  &::before {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 100%;
    height: var(--home-footer-slack, 0px);
    background: var(--surface-bg);
    pointer-events: none;
    transition: ${(0,p.B)(["background"],200,"ease")};
  }

  /* And runs on down over homeFooterSpacing's tail (--home-footer-tail): the scroll room after the footer that lets the last
     section clear the nav on a tall window, so that room reads as more footer rather than a strip of bare page. */
  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    height: var(--home-footer-tail, 0px);
    background: var(--surface-bg);
    pointer-events: none;
    transition: ${(0,p.B)(["background"],200,"ease")};
  }
`,m=r.U.div.withConfig({displayName:"HomeFooter__TopRule",componentId:"sc-9d9b6a1a-1"})`
  border-top: 1px solid var(--surface-rule);
  /* 1px rule + 7px gap matches the accordion labels' 8px inset from their top rule. */
  margin: 0 0 7px;
`,f=r.U.div.withConfig({displayName:"HomeFooter__FooterLabel",componentId:"sc-9d9b6a1a-2"})`
  font-family: 'Suisse Mono', 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Mono', monospace;
  font-weight: 400;
  font-size: 11px;
  line-height: 150%;
  text-transform: uppercase;
  color: var(--surface-fg);

  ${u} {
    font-size: 10px;
  }
`,g=r.U.p.withConfig({displayName:"HomeFooter__Manifesto",componentId:"sc-9d9b6a1a-3"})`
  margin: 40px 0 96px;
  font-family: 'Ivar Headline', Georgia, serif;
  font-weight: 400;
  font-size: clamp(1.5rem, calc(100vw * 42 / 1728), 2.625rem);
  line-height: 1.12;
  letter-spacing: -0.03em;
  color: var(--surface-fg);
  max-width: 100%;
  @media (min-width: 900px) {
    max-width: 80%;
  }

  ${u} {
    margin-bottom: 86px;
  }
`,x=r.U.div.withConfig({displayName:"HomeFooter__Columns",componentId:"sc-9d9b6a1a-4"})`
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  /* 30px more above the dotted rule than the 96 / 48 this had, for room under the social icons. */
  margin-bottom: 126px;

  @media (min-width: 900px) {
    grid-template-columns: 1fr 1fr;
    gap: 24px;
  }

  ${u} {
    gap: 72px;
    margin-bottom: 78px;
  }
`,y=r.U.p.withConfig({displayName:"HomeFooter__UpdatesCopy",componentId:"sc-9d9b6a1a-5"})`
  margin: 14px 0 0;
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif;
  font-weight: 400;
  font-size: 18px;
  line-height: 145%;
  color: var(--surface-fg);

  ${u} {
    margin-top: 15px;
    max-width: 288px;
    font-size: 16px;
    line-height: 150%;
  }
`,v=r.U.form.withConfig({displayName:"HomeFooter__SubscribeForm",componentId:"sc-9d9b6a1a-6"})`
  display: flex;
  align-items: center;
  gap: 24px;
  margin-top: 30px;

  ${u} {
    margin-top: 24px;
  }
`,b=r.U.input.withConfig({displayName:"HomeFooter__EmailInput",componentId:"sc-9d9b6a1a-7"})`
  flex: 1 1 auto;
  min-width: 0;
  max-width: 460px;
  padding: 8px 0;
  border: none;
  border-bottom: 1px solid var(--surface-rule);
  background: transparent;
  color: var(--surface-fg);
  font-family: 'Suisse Mono', 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Mono', monospace;
  font-size: 16px;
  letter-spacing: -0.01em;

  &::placeholder {
    color: var(--surface-muted);
    opacity: 0.6;
  }

  &:focus {
    outline: none;
    border-bottom-color: var(--surface-fg);
  }
`,w=r.U.button.withConfig({displayName:"HomeFooter__SubmitButton",componentId:"sc-9d9b6a1a-8"})`
  flex: none;
  box-sizing: border-box;
  padding: 7.2px 16px;
  min-height: 37.42px;
  ${c.f}
  border-radius: 40px;
  background: transparent;
  color: var(--surface-fg);
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif;
  font-size: 15px;
  line-height: 140%;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition: ${(0,p.B)(["background","color"],200,"ease")};

  &:hover {
    background: var(--surface-fg);
    color: var(--surface-bg);
  }

  ${u} {
    padding: 7.2px 12px;

    /* Looser "+ Submit +" — the plus glyphs are ButtonLabel's inner spans. */
    & > span > span:first-child {
      margin-right: 3.5px;
    }

    & > span > span:last-child {
      margin-left: 3.5px;
    }
  }
`,C=r.U.p.withConfig({displayName:"HomeFooter__ThankYou",componentId:"sc-9d9b6a1a-9"})`
  /* Holds the form's place: same top margin and the submit button's height, so nothing below moves. */
  display: flex;
  align-items: center;
  min-height: 37.42px;
  margin: 30px 0 0;
  font-family: 'Cardinal Fruit', Georgia, serif;
  font-weight: 400;
  font-size: 18px;
  line-height: 145%;
  color: var(--surface-fg);

  ${u} {
    margin-top: 24px;
    font-size: 16px;
    line-height: 150%;
  }
`,k=r.U.p.withConfig({displayName:"HomeFooter__FinePrint",componentId:"sc-9d9b6a1a-10"})`
  margin: 12px 0 0;
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif;
  font-size: 14px;
  line-height: 145%;
  color: var(--surface-fg);

  ${u} {
    max-width: 300px;
    margin-top: 16px;
    line-height: 20px;
  }
`,$=r.U.div.withConfig({displayName:"HomeFooter__Socials",componentId:"sc-9d9b6a1a-11"})`
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 32px;

  ${u} {
    margin-top: 24px;
  }
`,_=r.U.a.withConfig({displayName:"HomeFooter__SocialLink",componentId:"sc-9d9b6a1a-12"})`
  display: inline-flex;
  color: var(--surface-fg);
  transition: opacity 200ms ease;

  &:hover {
    opacity: 0.7;
  }
`,N=r.U.a.withConfig({displayName:"HomeFooter__FooterLink",componentId:"sc-9d9b6a1a-13"})`
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;

  &:hover {
    opacity: 0.7;
  }
`,S=r.U.div.withConfig({displayName:"HomeFooter__BottomRule",componentId:"sc-9d9b6a1a-14"})`
  border-top: 1px dotted var(--surface-rule);
  margin: 0 0 16px;
`,I=r.U.div.withConfig({displayName:"HomeFooter__BottomGrid",componentId:"sc-9d9b6a1a-15"})`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;

  @media (min-width: 900px) {
    grid-template-columns: 1fr 1fr;
  }
`,j=r.U.div.withConfig({displayName:"HomeFooter__BottomColumn",componentId:"sc-9d9b6a1a-16"})`
  display: flex;
  flex-direction: column;
  /* Both columns stretch to the row's height; pushing the second line down bottom-aligns © with the address. */
  justify-content: space-between;
  gap: 40px;
  align-items: ${e=>e.$alignEnd?"flex-end":"flex-start"};
  text-align: ${e=>e.$alignEnd?"right":"left"};

  @media (min-width: 900px) {
    /* Left column wider so the privacy line fits on ~2 lines (was 20vw → too narrow / many lines). */
    padding-right: ${e=>e.$alignEnd?"0":"4vw"};
  }

  /* One left-aligned list on a phone: the columns dissolve into BottomGrid, whose 32px gap spaces privacy note, links
     and © alike (see Copyright and Address for the order). */
  ${u} {
    display: contents;
    text-align: left;
  }
`,M=r.U.div.withConfig({displayName:"HomeFooter__MonoText",componentId:"sc-9d9b6a1a-17"})`
  font-family: 'Suisse Mono', 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Mono', monospace;
  font-size: 13px;
  line-height: 155%;
  letter-spacing: -0.04em;
  color: var(--surface-fg);

  ${u} {
    font-size: 12px;
    line-height: 145%;
  }
`,U=(0,r.U)(M).withConfig({displayName:"HomeFooter__Copyright",componentId:"sc-9d9b6a1a-18"})`
  ${u} {
    order: 1;
  }
`,E=(0,r.U)(M).withConfig({displayName:"HomeFooter__Address",componentId:"sc-9d9b6a1a-19"})`
  ${u} {
    display: none;
  }
`,P=(0,r.U)(k).withConfig({displayName:"HomeFooter__PrivacyNote",componentId:"sc-9d9b6a1a-20"})`
  margin: 0;

  ${u} {
    max-width: none;
    margin-top: 0;
  }
`,T=r.U.br.withConfig({displayName:"HomeFooter__DesktopBreak",componentId:"sc-9d9b6a1a-21"})`
  ${u} {
    display: none;
  }
`,D=()=>(0,t.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":!0,children:(0,t.jsx)("path",{d:"M23.95 4.57a10 10 0 0 1-2.83.78 4.94 4.94 0 0 0 2.16-2.72 9.86 9.86 0 0 1-3.13 1.2 4.92 4.92 0 0 0-8.38 4.48A13.97 13.97 0 0 1 1.67 3.15a4.92 4.92 0 0 0 1.52 6.57 4.9 4.9 0 0 1-2.23-.62v.06a4.93 4.93 0 0 0 3.95 4.83 4.96 4.96 0 0 1-2.22.08 4.93 4.93 0 0 0 4.6 3.42A9.88 9.88 0 0 1 0 19.54a13.94 13.94 0 0 0 7.55 2.21c9.06 0 14-7.5 14-14v-.64a9.94 9.94 0 0 0 2.4-2.54z"})}),L=()=>(0,t.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none","aria-hidden":!0,children:[(0,t.jsx)("rect",{x:"2",y:"2",width:"20",height:"20",rx:"5",stroke:"currentColor",strokeWidth:"2"}),(0,t.jsx)("circle",{cx:"12",cy:"12",r:"4.2",stroke:"currentColor",strokeWidth:"2"}),(0,t.jsx)("circle",{cx:"17.6",cy:"6.4",r:"1.3",fill:"currentColor"})]});e.s(["f",0,({matchBooksSection:e=!1})=>{let[r,n]=(0,o.useState)(""),[i,a]=(0,o.useState)(!1),[s,l]=(0,o.useState)(!1),[c,p]=(0,o.useState)(!1),u=async e=>{if(e.preventDefault(),!s){l(!0),p(!1);try{let e=await fetch("/api/newsletter-signup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:r})});if(!e.ok)throw Error(`newsletter-signup ${e.status}`);a(!0)}catch{p(!0)}finally{l(!1)}}};return(0,t.jsx)(t.Fragment,{children:(0,t.jsxs)(h,{$booksSurface:e,children:[(0,t.jsx)(m,{id:"home-section-footer"}),(0,t.jsx)(f,{children:"[ Footer ]"}),(0,t.jsx)(g,{children:"Stripe partners with millions of the world’s most innovative businesses. These businesses are the result of many different inputs. Perhaps the most important ingredient is “ideas.” Stripe Press highlights ideas that we think can be broadly useful. Some books contain entirely new material, some are collections of existing work reimagined, and others are republications of previous works that have remained relevant over time or have renewed relevance today."}),(0,t.jsx)(x,{children:(0,t.jsxs)("div",{children:[(0,t.jsx)(f,{children:"[ Get updates ]"}),(0,t.jsx)(y,{children:"Share your email for updates about Stripe Press"}),i?(0,t.jsx)(C,{role:"status",children:"Thank you for subscribing."}):(0,t.jsxs)(v,{onSubmit:u,children:[(0,t.jsx)(b,{type:"email",required:!0,value:r,onChange:e=>n(e.target.value),placeholder:"jcr@jcrlicklider.com","aria-label":"Email address"}),(0,t.jsx)(w,{type:"submit",disabled:s,"aria-busy":s,children:(0,t.jsx)(d,{children:"+ Submit +"})})]}),(0,t.jsxs)(k,{children:[c&&(0,t.jsx)("span",{role:"alert",children:"Something went wrong. Please try again. "}),"You can unsubscribe at any time. Read our"," ",(0,t.jsx)(N,{href:"https://stripe.com/privacy/media-policy",target:"_blank",rel:"noopener noreferrer",children:"Privacy Policy."})]}),(0,t.jsxs)($,{children:[(0,t.jsx)(_,{href:"https://twitter.com/stripepress",target:"_blank",rel:"noopener noreferrer","aria-label":"Twitter",children:(0,t.jsx)(D,{})}),(0,t.jsx)(_,{href:"https://instagram.com/stripepress",target:"_blank",rel:"noopener noreferrer","aria-label":"Instagram",children:(0,t.jsx)(L,{})})]})]})}),(0,t.jsx)(S,{}),(0,t.jsxs)(I,{children:[(0,t.jsxs)(j,{children:[(0,t.jsxs)(P,{children:["Stripe Press may collect information about your activity on our website."," ",(0,t.jsx)(T,{}),"To learn more, please read our"," ",(0,t.jsx)(N,{href:"https://stripe.com/privacy/media-policy",target:"_blank",rel:"noopener noreferrer",children:"Privacy Policy"}),"."]}),(0,t.jsxs)(U,{children:["© 2026 Stripe"," ",(0,t.jsx)(T,{}),"Matter, Inc."]})]}),(0,t.jsxs)(j,{$alignEnd:!0,children:[(0,t.jsxs)(M,{children:[(0,t.jsx)(N,{href:"https://stripe.com/legal/publishing",target:"_blank",rel:"noopener noreferrer",children:"Terms"})," | ",(0,t.jsx)(N,{href:"/faq",children:"FAQ"})," | ",(0,t.jsx)(N,{href:"/cookies",children:"Cookies"})]}),(0,t.jsxs)(E,{children:["354 Oyster Point Boulevard",(0,t.jsx)("br",{}),"South San Francisco, CA, 94080"]})]})]})]})})}],14378)},94472,61194,66768,79197,e=>{var t=e.i(91398),o=e.i(91788);e.i(33382);var r=e.i(47052),r=r,n=e.i(43131),i=e.i(42884);class a extends Error{code;constructor({message:e,code:t}){super(e),this.name="AuthError",this.code=t}}class s{client={};currentUrlHandlesCallback=null;async getToken(){throw new a({message:"User is not logged in",code:i.f.Unauthorized})}getUser(){return Promise.resolve({email:null})}isLoggedIn(){return Promise.resolve(!1)}login(){return Promise.reject(Error("Login is not enabled on Stripe Press"))}logout(){return Promise.resolve()}handleCallback(){return Promise.reject(Error("Login is not enabled on Stripe Press"))}getServiceClient(){return{}}}var l=e.i(39123),d=e.i(67168),c=e.i(41726),p=e.i(36205),u=e.i(68893),h=e.i(36559),m=e.i(25099);let f={current:"US"};e.s(["K",0,function(e){f.current=e},"x",0,f],61194);let g="press_cart_snapshot_v1",x=e=>!!e&&"object"==typeof e&&"string"==typeof e.productId&&e.productId.length>0&&"string"==typeof e.title&&"number"==typeof e.quantity&&e.quantity>0&&"number"==typeof e.unitPrice&&e.unitPrice>=0;function y(){try{window.localStorage.removeItem(g)}catch{}}var v=e.i(15297),b=e.i(46888);let w=e=>"Spree::PromotionAction"===e.sourceType&&!1!==e.eligible,C=e=>e.reduce((e,t)=>e+Math.abs(Number(t.amount)||0),0),k=/free\s*shipping/i;function $(e,t){let o=[...e?.adjustments??[],...(e?.lineItems??[]).flatMap(e=>e.adjustments??[])].filter(w),r=(e?.shipments??[]).flatMap(e=>e.adjustments??[]).filter(w),n=[...o,...r],i=n.find(e=>e.promotionCode?.value&&0!==(Number(e.amount)||0)),a=i?.promotionCode?.value??t??null;if(!a)return null;let s=i?.label??n[0]?.label??a;return{code:a,label:s,itemDiscount:C(o),shippingDiscount:C(r),freeShipping:k.test(s)}}function _(e){return"coupon_code_not_present"===e?.code||e instanceof Error&&/not present on this order/i.test(e.message)}function N(e){return(e instanceof Error?e.message.trim():"")||"That code couldn’t be applied."}function S(e,t,o,r){if(r&&e[t]!==r)return e;if(o)return{...e,[t]:o};if(!(t in e))return e;let n={...e};return delete n[t],n}function I(e,t){let o=e.map(e=>{let o=t[e.productId];return o?o.quantity<=0?null:{...e,quantity:o.quantity}:e}).filter(e=>null!=e);for(let[e,r]of Object.entries(t))r.quantity<=0||!r.pendingAdd||o.some(t=>t.productId===e)||o.push({productId:e,title:r.pendingAdd.title,quantity:r.quantity,unitPrice:r.pendingAdd.unitPrice});return o}async function j({productId:e,items:t,updateOverrides:o,removeLineItem:r}){let n=t.filter(t=>t.productId===e&&null!=t.lineItemId);if(0===n.length)return;let i={quantity:0};o(t=>({...t,[e]:i})),(await Promise.allSettled(n.map(async e=>r(e.lineItemId)))).some(e=>"rejected"===e.status)&&o(t=>S(t,e,null,i))}e.s(["t",0,function(e,t){return t?t.freeShipping?0:null==e?null:Math.max(0,e-t.shippingDiscount):e},"A",0,_,"i",0,N,"J",0,$],66768);let M=o.useLayoutEffect,U=e=>e&&Number(String(e).replace(/[^0-9.]/g,""))||0,E=new Map(d.Y.filter(e=>e.chordSku).map(e=>[e.chordSku,e])),P=new Map(d.Y.filter(e=>e.softCoverChordSku).map(e=>[e.softCoverChordSku,e])),T=new Map(d.Y.filter(e=>e.zineChordSku).map(e=>[e.zineChordSku,e])),D=e=>{let t=e.variant?.sku,o=t?T.get(t):void 0,r=!o&&t?P.get(t):void 0,n=o??r??(t?E.get(t):void 0),i=!t||n||o||r?void 0:(0,l.D)(t),a=U(e.singleDisplayAmount)||(e.quantity>0?U(e.displayAmount)/e.quantity:0);return{productId:o?(0,p.w)(o.id):r?(0,c.U)(r.id):n?.id??i?.slug??t??String(e.id),title:o?(0,p.M)(o):r?(0,c.f)(r):n?.title??i?.title??e.variant?.name??"Item",quantity:e.quantity,unitPrice:a||0,lineItemId:e.id,variantSku:t}},L="press_promo_code_v1",H=e=>{try{e?window.localStorage.setItem(L,JSON.stringify(e)):window.localStorage.removeItem(L)}catch{}},F=(e,t)=>e.filter(e=>e.productId===t).reduce((e,t)=>e+t.quantity,0),R=({children:e})=>{let{cart:r,addToCart:i,modifyLineItem:a,removeFromCart:s,forgetCart:l,loadCart:d,isFetching:c,isLoaded:p,error:v,addPromoCode:w,removePromoCode:C}=(0,n.f)(),[k,E]=(0,o.useState)(null),[P,T]=(0,o.useState)({}),R=(0,o.useRef)(null),A=(0,o.useRef)(P);A.current=P;let B=(0,o.useRef)([]),[O,z]=(0,o.useState)(null),[q,W]=(0,o.useState)(!1);M(()=>{E(function(){let e,t;if(t=(e=new URLSearchParams(window.location.search)).get("checkout_session_id"),t?.startsWith("cs_")||"complete"===e.get("checkout")&&e.get("session_id")?.startsWith("cs_"))return null;try{let e=window.localStorage.getItem(g);if(!e)return null;let t=(e=>{try{let t=JSON.parse(e);if("string"!=typeof t.cartNumber||0===t.cartNumber.length||"number"!=typeof t.subtotal||t.subtotal<0||"number"!=typeof t.savedAt||!Number.isFinite(t.savedAt)||!Array.isArray(t.items))return null;let o=t.items.filter(x);if(0===o.length)return null;return{cartNumber:t.cartNumber,items:o,subtotal:t.subtotal,savedAt:t.savedAt,promotion:t.promotion&&"string"==typeof t.promotion.code?t.promotion:null}}catch{return null}})(e);if(!t)return null;let o=window.localStorage.getItem("cart-number");if(!o||t.cartNumber!==o||Date.now()-t.savedAt>6048e5)return null;return t}catch{return null}}()),z((()=>{try{let e=JSON.parse(window.localStorage.getItem(L)??"null");return"string"==typeof e?.orderNumber&&"string"==typeof e?.code?e:null}catch{return null}})())},[]);let K=(0,o.useMemo)(()=>(r?.lineItems??[]).map(D),[r]);B.current=K,(0,o.useCallback)(e=>F(K,e),[K]);let Q=(0,o.useCallback)((e,t,o)=>{T(r=>S(r,e,t,o))},[]),X=(0,o.useCallback)((e,t,o)=>{Q(e,{quantity:t,error:"no_further_quantity"},o)},[Q]),J=(0,o.useCallback)(async(e,t)=>{try{let o=(await (0,m.o)(f.current,[{sku:e,quantity:t}]))[e];if(!o)return null;return o.ok}catch{return null}},[]),G=(0,o.useMemo)(()=>{let e=r?.displayItemTotal;return e?U(e):K.reduce((e,t)=>e+t.quantity*t.unitPrice,0)},[r,K]),V=p||!!v,Y=(0,o.useMemo)(()=>K.length>0?K:k?.items?.length?k.items:[],[k,K]),Z=(0,o.useMemo)(()=>K.length>0?K.reduce((e,t)=>e+t.quantity*t.unitPrice,0):k?.items?.length?k.subtotal:0,[k,K]),ee=(0,o.useMemo)(()=>V?K:Y,[V,K,Y]),et=(0,o.useMemo)(()=>I(ee,P),[ee,P]),eo=(0,o.useMemo)(()=>{let e=V?G:Z;return 0===Object.keys(P).length?e:et.reduce((e,t)=>e+t.quantity*t.unitPrice,0)},[V,G,et,P,Z]),er=r?.number,en=(0,o.useMemo)(()=>$(r,O&&O.orderNumber===er?O.code:null),[r,O,er]),ei=V||K.length>0?en:k?.promotion??null,ea=Object.values(P).some(e=>!e.error),es=(0,o.useMemo)(()=>p&&!ea?function(e){if(!e?.shipments?.length)return null;let t=Number(e.shipTotal),o=(e.shipAddress?.countryIso??e.shipAddress?.country?.iso)?.trim().toUpperCase();return Number.isFinite(t)&&o?{amount:t,country:o}:null}(r):null,[r,ea,p]),el=!V&&null!=k;(0,o.useEffect)(()=>{if(!V)return;let e=r?.number;if(!e)return;if(0===K.length){y(),E(null);return}let t={cartNumber:e,items:K,subtotal:G,savedAt:Date.now(),promotion:en};try{window.localStorage.setItem(g,JSON.stringify(t))}catch{}E(t)},[V,r,K,G,en]),(0,o.useEffect)(()=>{p&&T(e=>{if(0===Object.keys(e).length)return e;let t=!1,o={...e};for(let[r,n]of Object.entries(e)){let e=F(K,r);if(n.verifying){e>=n.quantity&&(delete o[r],t=!0);continue}n.error||e===n.quantity&&(delete o[r],t=!0)}return t?o:e})},[K,p]);let ed=(0,o.useMemo)(()=>et.reduce((e,t)=>e+t.quantity,0),[et]),ec=(0,o.useCallback)(e=>F(et,e),[et]),ep=(0,o.useCallback)(e=>!!P[e]?.verifying,[P]),eu=(0,o.useCallback)(e=>P[e]?.error??null,[P]),eh=(0,o.useCallback)(e=>{T(t=>{let o=t[e];if(!o?.error)return t;let r={...t};return delete r[e],r})},[]),em=(0,o.useCallback)(async()=>{if(R.current)return void await R.current;let e=(async()=>{(0,b.Q)(),y(),E(null),H(null),z(null),l(),await d()})();R.current=e;try{await e}finally{R.current===e&&(R.current=null)}},[l,d]);(0,o.useEffect)(()=>((0,h.i)(em),()=>(0,h.i)(null)),[em]);let ef=(0,o.useCallback)(async({productId:e,title:t,quantity:o=1,unitPrice:r=0})=>{(0,b.Q)();let n=(0,m.K)(e);if(!n)return void console.warn(`[Chord] No chordSku for "${t}" (${e}).`);let a=F(I(V?B.current:Y,A.current),e),s=a+o,l={quantity:s,verifying:!0,pendingAdd:0===a?{title:t,unitPrice:r}:void 0};if(Q(e,l),!1===await J(n,s))return void(0===a?Q(e,null,l):X(e,a,l));try{await (0,h.m)(()=>i({sku:n,quantity:0===a?o:s,options:{}}),{retryAfterReset:!0})}catch{0===a?Q(e,null,l):X(e,a,l)}},[i,J,X,V,Y,Q]),eg=(0,o.useCallback)(async e=>{(0,b.Q)(),await j({productId:e,items:B.current,updateOverrides:T,removeLineItem:e=>(0,h.m)(()=>s({lineItemId:e}))})},[s]),ex=(0,o.useCallback)(async(e,t)=>{if(t<=0)return eg(e);(0,b.Q)();let o=F(I(V?B.current:Y,A.current),e),r=(0,m.K)(e),n=t>o,i=n?{quantity:t,verifying:!0}:{quantity:t};if(Q(e,i),n&&r&&!1===await J(r,t))return void X(e,o,i);let s=B.current.filter(t=>t.productId===e);if(0===s.length)return;let{lineItemId:l}=s[0];if(null!=l)try{await (0,h.m)(()=>a({lineItemId:l,attributes:{quantity:t}})),n||Q(e,null,i)}catch{n?X(e,o,i):Q(e,null,i)}},[J,X,V,a,Y,eg,Q]),ey=(0,o.useCallback)(async e=>{let t=e.trim();if(t){(0,b.Q)(),W(!0);try{let e=await (0,h.m)(()=>w({promoCode:t})),o=e?.number??er;if(o){let e={orderNumber:o,code:t};H(e),z(e)}}catch(e){throw Error(N(e))}finally{W(!1)}}},[w,er]),ev=(0,o.useCallback)(async()=>{let e=en?.code;if(e){(0,b.Q)(),W(!0);try{await (0,h.m)(()=>C({promoCode:e})),H(null),z(null)}catch(e){if(!_(e))throw Error(N(e));H(null),z(null),await d().catch(()=>void 0)}finally{W(!1)}}},[en,d,C]),eb=(0,o.useCallback)(async()=>{},[]),ew=(0,o.useMemo)(()=>({cart:{items:et,subtotal:eo},items:et,itemCount:ed,subtotal:eo,isBusy:!!c,isCartReady:V,isCartProvisional:el,isCheckoutBusy:!1,addBookToCart:ef,setItemQuantity:ex,removeItem:eg,getItemQuantity:ec,getDisplayQuantity:ec,isQuantityVerifying:ep,getQuantityError:eu,clearQuantityError:eh,isChordEnabled:!0,orderNumber:er,proceedToCheckout:eb,resetGuestCart:em,promotion:ei,applyPromoCode:ey,removePromoCode:ev,isPromoBusy:q,orderShipping:es,isCartWritePending:ea}),[ef,ey,q,es,ea,ei,ev,eh,ec,ec,eu,el,V,c,ep,ed,et,er,eb,eg,em,ex,eo]);return(0,t.jsx)(u._.Provider,{value:ew,children:e})},A=({children:e})=>{let n=(0,o.useMemo)(()=>new s,[]),i=(0,o.useMemo)(()=>({brandName:(0,v.I)(),storeId:(0,v.Q)(),omsId:(0,v.D)(),tenantId:(0,v.$)(),domain:(0,v.J)(),storeSlug:(0,v.w)()||"",currency:"USD",locale:"en-US"}),[]);return(0,t.jsx)(r.f,{config:i,auth:n,children:(0,t.jsx)(R,{children:e})})},B="press_stub_cart_v1",O="press-stub-cart-updated",z=()=>{try{let e=window.localStorage.getItem(B);if(!e)return[];let t=JSON.parse(e);if(!Array.isArray(t))return[];return t.map(e=>({productId:String(e?.productId||""),title:String(e?.title||"Untitled"),quantity:Math.max(1,Number(e?.quantity)||1),unitPrice:Math.max(0,Number(e?.unitPrice)||24)})).filter(e=>e.productId.length>0)}catch(e){return[]}},q=e=>{window.localStorage.setItem(B,JSON.stringify(e)),window.dispatchEvent(new Event(O))},W="press_stub_promo_v1",K={DEMO10:{label:"Demo: 10% off",percentOff:10},FREESHIP:{label:"Demo: Free shipping",freeShipping:!0}},Q=e=>{try{e?window.localStorage.setItem(W,e):window.localStorage.removeItem(W)}catch{}},X=({children:e})=>{let[r,n]=(0,o.useState)([]),[i,a]=(0,o.useState)(!1),[s,l]=(0,o.useState)(!1),[d,c]=(0,o.useState)(null),[p,h]=(0,o.useState)(!1),m=o.default.useRef(!1);(0,o.useEffect)(()=>{n(z()),c((()=>{try{let e=window.localStorage.getItem(W);return e&&K[e]?e:null}catch{return null}})()),l(!0);let e=()=>{m.current||n(z())};return window.addEventListener("storage",e),window.addEventListener(O,e),()=>{window.removeEventListener("storage",e),window.removeEventListener(O,e)}},[]);let f=(0,o.useCallback)(e=>{n(t=>{let o=e(t);return m.current=!0,q(o),m.current=!1,o})},[]),g=(0,o.useCallback)(async({productId:e,title:t,quantity:o=1,unitPrice:r=24})=>{a(!0),f(n=>n.some(t=>t.productId===e)?n.map(t=>t.productId===e?{...t,quantity:t.quantity+o,unitPrice:r}:t):[...n,{productId:e,title:t,quantity:o,unitPrice:r}]),a(!1)},[f]),x=(0,o.useCallback)(async(e,t)=>{f(o=>t<=0?o.filter(t=>t.productId!==e):o.map(o=>o.productId===e?{...o,quantity:t}:o))},[f]),y=(0,o.useCallback)(async e=>{f(t=>t.filter(t=>t.productId!==e))},[f]),v=(0,o.useCallback)(e=>r.find(t=>t.productId===e)?.quantity||0,[r]),b=(0,o.useMemo)(()=>r.reduce((e,t)=>e+t.quantity,0),[r]),w=(0,o.useMemo)(()=>r.reduce((e,t)=>e+t.quantity*t.unitPrice,0),[r]),C=(0,o.useMemo)(()=>{let e=d?K[d]:null;return d&&e?{code:d,label:e.label,itemDiscount:e.percentOff?Math.round(w*e.percentOff)/100:0,shippingDiscount:0,freeShipping:!!e.freeShipping}:null},[d,w]),k=(0,o.useCallback)(async e=>{let t=e.trim().toUpperCase();if(t){if(h(!0),await new Promise(e=>window.setTimeout(e,400)),h(!1),!K[t])throw Error("That code isn’t valid. Try DEMO10 or FREESHIP in demo mode.");Q(t),c(t)}},[]),$=(0,o.useCallback)(async()=>{Q(null),c(null)},[]),_=(0,o.useCallback)(e=>null,[]),N=(0,o.useCallback)(e=>{},[]),S=(0,o.useCallback)(e=>!1,[]),I=(0,o.useMemo)(()=>({cart:{items:r,subtotal:w},items:r,itemCount:b,subtotal:w,isBusy:i,isCartReady:s,isCartProvisional:!1,isCheckoutBusy:!1,addBookToCart:g,setItemQuantity:x,removeItem:y,getItemQuantity:v,getDisplayQuantity:v,isQuantityVerifying:S,getQuantityError:_,clearQuantityError:N,isChordEnabled:!1,proceedToCheckout:async()=>{},resetGuestCart:async()=>{q([]),n([]),Q(null),c(null)},promotion:C,applyPromoCode:k,removePromoCode:$,isPromoBusy:p}),[g,k,v,i,s,p,b,r,N,S,_,C,y,$,x,w]);return(0,t.jsx)(u._.Provider,{value:I,children:e})};var J=e.i(50461);let G=(0,o.createContext)(null);function V(e,t){return{product_id:e.productId,sku:e.productId,name:e.title,price:e.unitPrice,quantity:e.quantity,currency:"USD",...null!=t&&{position:t},...null!=e.lineItemId&&{line_item_id:String(e.lineItemId)}}}let Y=({children:r})=>{let n=(0,o.useRef)(null),[i,a]=(0,o.useState)(null);return(0,o.useEffect)(()=>{if(n.current)return;let t=J.default.env.NEXT_PUBLIC_CHORD_CDP_DOMAIN,o=J.default.env.NEXT_PUBLIC_CHORD_CDP_WRITE_KEY;o&&e.A(20977).then(({ChordAnalytics:e})=>{if(n.current)return;let r=new e({...t&&{cdpDomain:t},cdpWriteKey:o,debug:!1,formatters:{objects:{cart:({cart:e})=>({currency:"USD",products:e.items.map((e,t)=>V(e,t+1)),value:e.subtotal}),checkout:({checkout:e})=>({currency:"USD",checkout_type:"stripe",products:e.items.map((e,t)=>V(e,t+1)),revenue:e.subtotal,value:e.subtotal}),lineItem:({lineItem:e})=>V(e),product:({product:e})=>"shaderType"in e?{product_id:e.id,sku:e.chordSku??e.id,name:e.title,price:0,brand:"Stripe Press",category:e.type,currency:"USD"}:{product_id:e.productId,sku:e.productId,name:e.title,price:e.unitPrice,currency:"USD",quantity:e.quantity}}},metadata:{i18n:{currency:"USD",locale:"en-US"},ownership:{omsId:J.default.env.NEXT_PUBLIC_CHORD_OMS_ID||"",storeId:J.default.env.NEXT_PUBLIC_CHORD_SHOP_ID||J.default.env.CHORD_OMS_STORE_ID||"",tenantId:J.default.env.NEXT_PUBLIC_CHORD_TENANT_ID||J.default.env.CHORD_OMS_TENANT_ID||""},platform:{name:"custom",type:"web"},store:{domain:"stripe.press"}}});n.current=r,a(r)})},[]),(0,t.jsx)(G.Provider,{value:i,children:r})};e.s(["f",0,Y,"J",0,()=>(0,o.useContext)(G)],79197);let Z=d.Y.some(e=>e.chordSku||e.zineChordSku||e.softCoverChordSku);e.s(["f",0,({children:e})=>{let o=(0,v.b)()&&Z?(0,t.jsx)(A,{children:e}):(0,t.jsx)(X,{children:e});return(0,t.jsx)(Y,{children:o})}],94472)}])})();

//# debugId=69fc719b-8bfd-f079-1076-d894093fcb8d