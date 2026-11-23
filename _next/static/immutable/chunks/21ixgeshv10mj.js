;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="34d79c73-951f-14ed-0898-4ec609e22b83")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,75443,27383,e=>{"use strict";let t;var i=e.i(91398),n=e.i(91788),a=e.i(60814),r=e.i(94787);let s=e=>e&&e.offsetWidth?e.offsetWidth+8:0,l=a.U.span.withConfig({displayName:"FeaturedTitle__FeaturedTitleType",componentId:"sc-e8deb39d-0"})`
  position: absolute;
  top: -18px;
  right: 0;
  transform: translateX(calc(100% + ${8}px));
  font-size: 11px;
  font-style: normal;
  font-weight: 400;
  letter-spacing: 0;
  white-space: nowrap;
  color: var(--surface-muted);
  /* Dropped on mobile, where the strip's tighter gap has no room for it. Same breakpoint as MOBILE_MAX_W in FeaturedTitleList. */
  @media (max-width: 899px) {
    display: none;
  }
`,o=a.U.div.withConfig({displayName:"FeaturedTitle__FeaturedTitleStyle",componentId:"sc-e8deb39d-1"})`
  position: relative;
  font-family: 'Cardinal Fruit', Georgia, serif;
  /* Fluid: 40px @375 → 56px @1728. Below 1728 it extrapolates on this slope; above 1728 a much gentler slope so
     wide screens don't overshoot (56px @1728 → 59px @2500 instead of ~65px). */
  font-size: ${r.d};
  /* Mobile runs 10% larger than that slope (44px @375 → ~50.8px @899). The multiplier rather than a second pair of
     endpoints so the two curves stay tied together: the desktop slope is the one that gets tuned, and this follows it.
     Breakpoint is MOBILE_MAX_W from FeaturedTitleList — the same line its gap and top offset switch on. */
  @media (max-width: 899px) {
    font-size: ${r.U};
  }
  @media (min-width: ${r.v}px) {
    font-size: ${r.x};
  }
  font-weight: 500;
  line-height: ${r.T}%;
  letter-spacing: -0.1rem;
  white-space: nowrap;
  color: var(--surface-fg);
`,d=a.U.span.withConfig({displayName:"FeaturedTitle__TitleWrapper",componentId:"sc-e8deb39d-2"})`
  position: relative;
  display: inline-block;
  ${e=>e.$plain?`opacity: ${e.$active?1:f}; transition: ${h(e)};`:""}
`,u=1.4*.4*.8,c="transform-origin: 0 78%;",p=e=>{if(e.$snap)return"none";let t=`${e.$active?u:.4}s ease`;return`opacity ${t}, transform ${t}`},f=.6,h=e=>e.$snap?"none":`opacity ${e.$active?u:.4}s ease`,m=a.U.span.withConfig({displayName:"FeaturedTitle__ItalicTitle",componentId:"sc-e8deb39d-3"})`
  /* Inline-block so it can take a transform (a plain inline span ignores one); same box as before, since it never wraps. */
  display: inline-block;
  font-style: italic;
  ${c}
  transition: ${e=>e.$plain?"none":p(e)};
  opacity: ${e=>e.$active?0:e.$plain?1:.8};
  transform: ${e=>e.$active&&!e.$plain?"skewX(9deg)":"none"};
`,$=a.U.span.withConfig({displayName:"FeaturedTitle__UprightAnchor",componentId:"sc-e8deb39d-4"})`
  position: absolute;
  top: 0;
  left: ${e=>e.$right?"100%":"0"};
  transform: translateX(${e=>e.$right?"-100%":"0"});
  white-space: nowrap;
`,g=a.U.span.withConfig({displayName:"FeaturedTitle__NormalTitle",componentId:"sc-e8deb39d-5"})`
  /* Block, inside the absolute anchor: the same line box it had when it was the absolute element itself, and it can skew. */
  display: block;
  font-style: normal;
  ${c}
  transition: ${e=>e.$plain?"none":p(e)};
  opacity: ${e=>+!!e.$active};
  transform: ${e=>e.$active||e.$plain?"none":"skewX(-5deg)"};
`,x=a.U.span.withConfig({displayName:"FeaturedTitle__LabelWrap",componentId:"sc-e8deb39d-6"})`
  position: relative;
  display: inline-block;
`,w=n.default.memo(({alignRight:e=!1,anchorTransition:t="none",label:n,type:a,isActive:s=!1,plain:u=!1,snapActive:c=!1})=>{let p=(0,r.R)(a);return(0,i.jsx)(o,{children:(0,i.jsxs)(d,{$plain:u,$active:s,$snap:c,children:[(0,i.jsx)(m,{$active:s,$snap:c,$plain:u,"data-role":"italic-title",children:(0,i.jsxs)(x,{children:[n,p&&(0,i.jsxs)(l,{"data-role":"title-type",children:["(",p,")"]})]})}),(0,i.jsx)($,{$right:e,style:{transition:s||c?"none":t},children:(0,i.jsx)(g,{$active:s,$snap:c,$plain:u,"data-role":"normal-title",children:(0,i.jsxs)(x,{children:[n,p&&(0,i.jsxs)(l,{"data-role":"title-type",children:["(",p,")"]})]})})})]})})});e.s(["K",0,w,"v",0,s],27383),e.i(86433);var y=e.i(89991),b=e.i(72646),v=e.i(79211),k=e.i(97564);let T=a.q`
  from { opacity: 0; }
  to { opacity: 1; }
`,M=n.useLayoutEffect,F="linear-gradient(90deg, transparent 0%, #000 8%)",R=(t=["--surface-fg","--surface-muted"],(0,v.B)(t)),E=a.U.div.attrs(e=>{var t,i;return{style:{opacity:e.$visible?Math.max(0,1-2*e.$footerFade):0,clipPath:e.$plain?void 0:`inset(0 ${(100*e.$maskRightFrac).toFixed(3)}% 0 0)`,...e.$maskEdges&&!e.$plain?{WebkitMaskImage:`linear-gradient(90deg, #000 ${Math.round(100*L)}%, transparent 100%), ${F}`,maskImage:`linear-gradient(90deg, #000 ${Math.round(100*L)}%, transparent 100%), ${F}`,WebkitMaskSize:`calc(${(1-e.$maskRightFrac)*100}% + 1px) 100%, 100% 100%`,maskSize:`calc(${(1-e.$maskRightFrac)*100}% + 1px) 100%, 100% 100%`,WebkitMaskRepeat:"no-repeat",maskRepeat:"no-repeat",WebkitMaskComposite:"source-in",maskComposite:"intersect"}:null,...(t=e.$ink,i=e.$bg,!t&&!i?null:{...t?{"--surface-fg":t,"--surface-muted":`color-mix(in srgb, ${t} 78%, transparent)`}:null,...i?{"--surface-bg":`var(--press-boot-bg, ${i})`}:null}),transition:[e.$noFadeTransition?null:`opacity ${e.$fadeMs??350}ms ease${e.$fadeDelayMs?` ${e.$fadeDelayMs}ms`:""}`,e.$plain?null:(0,b.N)(e.$maskEdges?["clip-path","mask-size"]:["clip-path"],e.$maskRightFrac>0,b.P),e.$ink&&!e.$snap?R:null].filter(Boolean).join(", ")}}}).withConfig({displayName:"FeaturedTitleList__ListContainer",componentId:"sc-478c4a26-0"})`
  position: fixed;
  top: ${r.o}px;
  left: 0;
  width: 100%;
  z-index: 10250;
  pointer-events: none;
  padding: ${r.K}px 20px ${r.I}px;
  overflow: ${e=>e.$plain?"visible":"hidden"};

  @media (max-width: 899px) {
    top: ${r.N}px;
  }
`,_=r.w,I="ease-in-out",W=`linear-gradient(
    90deg,
    transparent 0%,
    transparent 92%,
    #000 100%
  )`,A=a.U.div.withConfig({displayName:"FeaturedTitleList__TitleBandAbyss",componentId:"sc-478c4a26-1"})`
  position: absolute;
  top: 0;
  bottom: 8px;
  left: 0;
  /* The minus-1px in BOTH modes nudges this gradient one pixel RIGHT. Its opaque end sits on this element's right edge, so
     pulling that edge out by a pixel moves the whole ramp with it; the last pixel of the ramp is then clipped by the
     container's own overflow, which is the intent - the fade should start a pixel later, not be a pixel shorter.
     (No backticks in this comment: it lives inside a styled-components template literal, where one would end the string.) */
  right: ${e=>e.$detailOpen?"calc(40% - 1px)":"-1px"};
  z-index: 1;
  pointer-events: none;
  background-color: var(--surface-bg);
  -webkit-mask-image: ${W};
  mask-image: ${W};
  /* Opacity is written by the book-anchored rAF (see RIGHT_ABYSS_FADE_PX) and transitions with the strip's own move —
     EXCEPT while anchored, where that rAF now writes it every frame from the strip's tweened position. A transition on a
     value that is rewritten each frame is re-aimed each frame, i.e. it damps and never arrives; the per-frame write is
     already as smooth as the transition was trying to make it. */
  transition: ${e=>(0,b.N)(["right"],e.$detailOpen,b.P)}${e=>e.$anchored?"":`, opacity ${_}ms ${I}`};
`,C=`linear-gradient(
    270deg,
    transparent 0%,
    transparent 92%,
    #000 100%
  )`,S=(e,t)=>e/2+(t-2.5)/100*e,j=e=>S(e,0)-e/2,L=.92,z=a.U.div.withConfig({displayName:"FeaturedTitleList__TitleBandAbyssFade",componentId:"sc-478c4a26-2"})`
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  visibility: ${e=>e.$off?"hidden":"visible"};
  opacity: ${e=>+!e.$hidden};
  transition: opacity 120ms ${b.J};
`,N=a.U.div.withConfig({displayName:"FeaturedTitleList__TitleBandAbyssLeft",componentId:"sc-478c4a26-3"})`
  position: absolute;
  top: 0;
  bottom: 8px;
  left: 0;
  right: 0;
  z-index: 1;
  pointer-events: none;
  background-color: var(--surface-bg);
  -webkit-mask-image: ${C};
  mask-image: ${C};
`,U="cubic-bezier(0.22, 1, 0.36, 1)",B=a.U.div.withConfig({displayName:"FeaturedTitleList__TitleList",componentId:"sc-478c4a26-4"})`
  position: relative;
  z-index: 0;
  display: flex;
  flex-direction: row;
  width: fit-content;
  transition: ${e=>e.$noTransition?"none":e.$detailShift?`transform ${y.P*(e.$revealSlow?6:3)}ms ${U}`:`transform ${_}ms ${I}`};
`,P=a.U.div.withConfig({displayName:"FeaturedTitleList__TitleItem",componentId:"sc-478c4a26-5"})`
  position: relative;
  transition: ${e=>e.$shiftTransition};
  opacity: 0;
  animation: ${T} 1.6s ease forwards;
  animation-delay: 1.2s;
  ${e=>e.$clickable?"pointer-events: auto; cursor: pointer;":""}
  /* Loop copies in the coverflow row. Visibility, not opacity: the intro animation's fill owns opacity. */
  ${e=>e.$loopHidden?"visibility: hidden;":""}
`,X=e=>`${e.title}|${e.type}`,D=[{title:"The Stripe Press Library",type:"Books"}];e.s(["f",0,({titles:e,scrollProgress:t,elevateAboveStack:a=!1,visible:l=!0,panelInView:o=!1,revealSlow:d=!1,footerFade:u=0,homeStrip:c=!1,noFadeTransition:p=!1,fadeMs:f,fadeDelayMs:h,hideFadeMs:m,surfaceFg:$,surfaceBg:g,style:x,onTitleClick:b,centerOffsetVw:v=0,centerShiftMs:T=_,freezeWhileHidden:F=!1,onLibraryClick:R,onIdeasClick:W,detailMode:C=!1,abyssHidden:q=!1,abyssFollowsPage:O=!1,maskEdges:H=!1,activeBookIndexOverride:K=null,getActiveBookRect:G})=>{let J=(0,n.useRef)(null),[V,Y]=(0,n.useState)(()=>new Map),Q=(0,n.useRef)(V),[Z,ee]=(0,n.useState)(()=>window.innerWidth);(0,n.useEffect)(()=>{let e=()=>ee(window.innerWidth);return window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[]);let et=Z<=899?30:72,ei=Z<=899,en=!!R,ea=en?D.length:0,er=en?0:e.length,es=ea+er,el=(0,n.useMemo)(()=>en?[...D,...e]:[...e,...e,...e],[e,en]),eo=(0,n.useMemo)(()=>el.map(X).join("\n"),[el]),{itemWidths:ed,titleWidthDeltas:eu,titleSuffixWidths:ec}=(0,n.useMemo)(()=>{let e=el.map(e=>V.get(X(e)));return e.some(e=>null==e)?{itemWidths:[],titleWidthDeltas:[],titleSuffixWidths:[]}:{itemWidths:e.map(e=>e.box),titleWidthDeltas:e.map(e=>e.uprightDelta),titleSuffixWidths:e.map(e=>e.suffix)}},[eo,V]),ep=en?0:er,ef=Math.max(ep,es+e.length-1),eh=t=>!en&&(t<er||t>=er+e.length),em=t+es,e$=null!=K?Math.max(ep,Math.min(ef,K+es)):Math.max(ep,Math.min(ef,Math.round(em))),eg=(l?Math.max(0,1-2*u):0)>0,ex=p?0:m??f??350,[ew,ey]=(0,n.useState)(!0);(0,n.useEffect)(()=>{if(!eg){let e=setTimeout(()=>ey(!0),ex);return()=>clearTimeout(e)}let e=requestAnimationFrame(()=>ey(!1));return()=>cancelAnimationFrame(e)},[eg,ex]);let eb=!eg&&!ew,[ev,ek]=(0,n.useState)(()=>({index:e$,key:el[e$]?X(el[e$]):""})),eT=(0,n.useMemo)(()=>{if(el[ev.index]&&X(el[ev.index])===ev.key)return ev.index;let t=el.findIndex((t,i)=>i>=es&&i<es+e.length&&X(t)===ev.key);return t>=0?t:e$},[ev,eo,es,e.length,e$]),eM=Math.max(0,Math.min(el.length-1,eb?eT:e$)),[eF,eR]=(0,n.useState)(g),eE=null==g?void 0:eb?eF:g,e_=eu[eM]??0,[eI,eW]=(0,n.useState)({index:eM,sig:eo,right:!1}),eA=eI.right;(eM!==eI.index||eo!==eI.sig)&&(eA=eo!==eI.sig?eI.right:eM<eI.index,eW({index:eM,sig:eo,right:eA}));let eC=eA?e_:0,eS=e=>eA?e<eM?-e_:0:e>eM?e_:0,ej=(ed[eM]??0)+e_,eL=ej+(ec[eM]??0),ez=(0,n.useCallback)((e,t)=>{let i=J.current;if(!i)return;let n=Q.current,a=new Map(t?void 0:n),r=i.children,l=Math.min(r.length,e.length),o=!1;for(let t=0;t<l;t+=1){let i=X(e[t]);if(a.has(i))continue;let l=r[t],d=l.querySelector('[data-role="normal-title"]'),u=l.querySelector('[data-role="italic-title"]'),c=l.querySelector('[data-role="normal-title"] [data-role="title-type"]'),p={box:l.getBoundingClientRect().width,uprightDelta:d&&u?Math.max(0,d.offsetWidth-u.offsetWidth):0,suffix:s(c)};a.set(i,p);let f=n.get(i);f&&f.box===p.box&&f.uprightDelta===p.uprightDelta&&f.suffix===p.suffix||(o=!0)}a.size!==n.size&&(o=!0),o&&(Q.current=a,Y(a))},[]),eN=(0,n.useRef)(el);M(()=>{eN.current=el,ez(el,!1)},[eo,ez]),M(()=>{let e=()=>ez(eN.current,!0);e();let t=!0;document.fonts?.ready.then(()=>{t&&e()});let i=setTimeout(e,1500);return()=>{t=!1,clearTimeout(i)}},[Z,ez]);let[eU,eB]=(0,n.useState)(eo);(0,n.useEffect)(()=>{let e=requestAnimationFrame(()=>eB(eo));return()=>cancelAnimationFrame(e)},[eo]);let eP=eU!==eo,eX=S(Z,v)-20,eD=(0,n.useMemo)(()=>{let e=0;for(let t=0;t<eM;t+=1)e+=(ed[t]??0)+et;return e},[eM,ed,et])-eC,eq=(0,n.useCallback)((e,t=0,i=0)=>{let n=-20-t,a=Z-(o?.4*Z:0)-20-20-t-i;return n>a?-t:Math.max(n,Math.min(a,e))},[Z,o]),eO=!!G,eH=(0,n.useMemo)(()=>0===ed.length?0:eq(eX-eD-ej/2,eD,eL),[ed,eX,eq,eD,ej,eL]);(0,n.useRef)(!0);let eK=(0,n.useRef)(C),eG=(0,n.useRef)(null),eJ=(0,n.useRef)(null);(0,n.useEffect)(()=>{if(eb)return;let e=el[e$],t=e?X(e):"";ek(e=>e.index===e$&&e.key===t?e:{index:e$,key:t}),eR(g)},[e$,eo,g,eb]),C!==eK.current&&(eK.current=C,eJ.current&&clearTimeout(eJ.current),eG.current=null);let eV=null!=eG.current?eG.current:eH,eY=(0,n.useRef)(eq);(0,n.useEffect)(()=>{eY.current=eq},[eq]);let eQ=(0,n.useRef)(eD);(0,n.useEffect)(()=>{eQ.current=eD},[eD]);let eZ=(0,n.useRef)(eA);(0,n.useEffect)(()=>{eZ.current=eA},[eA]);let e0=(0,n.useRef)(0);(0,n.useEffect)(()=>{e0.current=ej/2},[ej]);let e1=(0,n.useRef)(0);(0,n.useEffect)(()=>{e1.current=eL},[eL]);let e2=(0,n.useRef)(null),e8=(0,n.useRef)(o);(0,n.useEffect)(()=>{e8.current=o},[o]);let e4=(0,n.useRef)([]);(0,n.useEffect)(()=>{e4.current=el.map(e=>e.title)},[el]);let e9=(0,n.useRef)(eM);(0,n.useEffect)(()=>{e9.current=eM},[eM]);let e5=(0,n.useRef)(v);(0,n.useEffect)(()=>{e5.current=v},[v]);let e3=(0,n.useRef)(T);(0,n.useEffect)(()=>{e3.current=T},[T]);let e7=(0,n.useRef)(G);(0,n.useEffect)(()=>{e7.current=G},[G]);let e6=(0,n.useRef)(es);(0,n.useEffect)(()=>{e6.current=es},[es]);let te=(0,n.useRef)(ef),tt=(0,n.useRef)({offsets:[],widths:[],deltas:[],suffixes:[]});(0,n.useEffect)(()=>{te.current=ef},[ef]);let ti=(0,n.useRef)("");(0,n.useEffect)(()=>{ti.current=`${eM}|${eA}|${ej}|${eL}|${Z}|${v}|${ed.join(",")}`},[eM,eA,ej,eL,Z,v,ed]);let tn=(0,n.useRef)(0),ta=(0,n.useRef)(null);(0,n.useEffect)(()=>{if(eO)return;tn.current=eV;let e=el[eM]?.title;ta.current=null==e?null:{label:e,centerPx:20+eV+eD+ej/2}});let tr=(0,n.useRef)({hasTarget:!1,from:0,to:0,pos:0,startMs:0,durMs:0});(0,n.useEffect)(()=>{if(!eO)return;let e=tr.current,t=0,i=null,n=e5.current,a=null,s=0,l=(0,k.I)("titles.coverflowRaf",o=>{let d=J.current;if(d){let t=e5.current,l=0===t?e7.current?.()??null:null,u=null!=l&&(null==l.stripIndex||l.stripIndex+e6.current===e9.current),c=u?`${ti.current}|${l.nonce}`:ti.current;c===i||null==l||u||(a??=o);let p=null!=l&&!u&&null!=a&&o-a<250;if(c!==i&&!p){i=c,a=null;let{lead:d,glyph:p,full:f}={lead:eQ.current,glyph:2*e0.current,full:e1.current};s=(()=>{let e=tt.current,t=Math.min(e.widths.length-1,te.current);if(t<0)return 0;let i=t===e9.current&&!eZ.current,n=(e.widths[t]??0)+(i?e.deltas[t]??0:0);return(e.offsets[t]??0)+n+(e.suffixes[t]??0)})();let h=0!==t?S(window.innerWidth,t):u?l.centerPx+j(window.innerWidth):S(window.innerWidth,0),m=t!==n?e3.current:_;n=t;let $=eY.current(h-d-p/2-20,d,f);e.hasTarget&&.5>Math.abs($-e.to)||(e.from=e.hasTarget?e.pos:(()=>{let e=ta.current,t=e?e4.current.indexOf(e.label,e6.current):-1,i=tt.current;if(!e||t<0||t>=i.widths.length)return tn.current;let n=(i.widths[t]??0)+(i.deltas[t]??0),a=(i.offsets[t]??0)-(eZ.current?i.deltas[t]??0:0);return e.centerPx-a-n/2-20})(),e.durMs=m,e.to=$,e.startMs=o,e.hasTarget=!0),r.E.current=u&&0===t?{stripIndex:e9.current-e6.current,centerPx:20+$+d+p/2-j(window.innerWidth)}:null}if(e.hasTarget){let t=e.durMs>0?Math.min(1,Math.max(0,(o-e.startMs)/e.durMs)):1,i=t>=1?e.to:e.from+(e.to-e.from)*(t<.5?2*t*t:1-(-2*t+2)**2/2);(i!==e.pos||t<1)&&(e.pos=i,d.style.transform=`translateX(${i}px)`,(0,k.T)("titles.stripX",i),(e=>{let t=e2.current;if(!t)return;let i=window.innerWidth-(e8.current?.4*window.innerWidth:0),n=20+e+s-i;t.style.opacity=`${Math.max(0,Math.min(1,n/140))}`})(i))}}t=requestAnimationFrame(l)},{off:()=>{t=requestAnimationFrame(l)}});return t=requestAnimationFrame(l),()=>{cancelAnimationFrame(t),e.hasTarget=!1,r.E.current=null}},[eO]),(0,n.useEffect)(()=>{if(!eO)return;let e=e2.current;return()=>{e&&(e.style.opacity="")}},[eO]);let ts=(0,n.useMemo)(()=>{let e=[],t=0;for(let i=0;i<ed.length;i+=1)e.push(t),t+=(ed[i]??0)+et;return e},[ed,et]);(0,n.useEffect)(()=>{tt.current={offsets:ts,widths:ed,deltas:eu,suffixes:ec}},[ts,ed,eu,ec]);let tl=eP||ei?"none":eO?`transform ${_}ms cubic-bezier(0.455, 0.03, 0.515, 0.955)`:ew?"none":C?`transform ${y.P*(d?6:3)}ms ${U}`:`transform ${_}ms ${I}`,to="none"===tl?"none":`${tl}, ${tl.replace(/^transform/,"left")}`;return(0,i.jsxs)(E,{"data-vv-follow":"top","data-home-featured-titles":c?"":void 0,$elevateAboveStack:a,$visible:l,$footerFade:u,$noFadeTransition:p,$fadeMs:eg?f:ex,$fadeDelayMs:h,$maskRightFrac:.4*!!o,$maskEdges:H,$plain:ei,$ink:$,$bg:O?void 0:eE,$snap:ew,style:x,"aria-hidden":!l,children:[(0,i.jsx)(B,{ref:J,"data-role":"title-strip",$bookAnchored:eO,$detailShift:C&&!eO,$revealSlow:d,$noTransition:eO||ew||eP,style:{transform:eO?void 0:`translateX(${eV}px)`,gap:`${et}px`},children:el.map((t,n)=>{let a=eS(n),r=en&&n<ea,s=en||0===e.length?n-ea:((n-er)%e.length+e.length)%e.length,l=eO&&eh(n),d=eg&&!l&&(!!r||!!b&&!(e=>{if(!o||0===ed.length)return!1;let t=eS(e),i=20+eV+(ts[e]??0)+t,n=.6*Z;return(H?n*L:n)-i<48})(n)),u=d?r?R:()=>b(s):void 0;return(0,i.jsx)(P,{style:{transform:`translateX(${a}px)`},$introIndex:n,$introCount:el.length,$clickable:d,$shiftTransition:tl,$loopHidden:l,"aria-hidden":eh(n)||void 0,onClick:u,children:(0,i.jsx)(w,{alignRight:eA,anchorTransition:to,label:t.title,type:t.type,isActive:n===eM,plain:ei,snapActive:ew||eP})},n)})}),!ei&&(0,i.jsxs)(z,{$hidden:q,$off:H,"aria-hidden":!0,children:[(0,i.jsx)(N,{"data-surface-band":!0}),(0,i.jsx)(A,{"data-surface-band":!0,ref:e2,$detailOpen:o,$anchored:eO})]})]})}],75443)}]);

//# debugId=34d79c73-951f-14ed-0898-4ec609e22b83