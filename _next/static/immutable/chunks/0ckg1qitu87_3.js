;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="f1486328-d560-d72a-7238-e835e7783b13")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,46831,69885,25222,72667,e=>{"use strict";var t=e.i(60814),i=e.i(91398),o=e.i(91788);let a=t.m`
  border: 0.801105px solid transparent;
  box-shadow: inset 0 0 0 0.801105px var(--surface-fg);

  @media (forced-colors: active) {
    border-color: ButtonText;
  }
`;e.s(["f",0,a],69885),e.i(86433);var n=e.i(89991),s=e.i(72646),r=e.i(73900),l=e.i(79211);let d="data-suffix-revealed",c=null,h=0,p=t.q`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,m="--nav-scrim-approach",g=t.U.div.withConfig({displayName:"DetailPanelStyles__DetailSlotTopAbyss",componentId:"sc-c58c8115-0"})`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  /* 125/55, was 75/44 - a longer fade, with the opaque stop 11px below the nav divider.
     HomeSectionsTopAbyss and CartTopAbyss carry the same height: the three are one band across the top of the page,
     and a different height in any of them shows as a step where the columns meet.
     (NO BACKTICKS in here: this is inside a template literal and one would end the string.) */
  height: ${125}px;
  z-index: 10140;
  pointer-events: none;
  background-color: var(--surface-bg);
  /* NO transition, deliberately — the variable it reads is the one that animates.
     --surface-bg is transitioned on PageContainer, so this element already crossfades by inheritance. Adding a transition
     here as well made it chase an already-moving value: measured start 402ms / 50% 729ms / 95% 1094ms against the page's
     322 / 462 / 701, i.e. the scrim visibly trailing the surface it is supposed to be part of. The rule this expresses:
     surfaces that READ the vars stay at none; only surfaces whose colour arrives as a prop or an inline style declare
     their own duration. (NO BACKTICKS in here: this is inside a template literal and one would end the string.) */
  transition: none;
  -webkit-mask-image: linear-gradient(
    to bottom,
    #000 0,
    #000 ${55}px,
    transparent 100%
  );
  mask-image: linear-gradient(
    to bottom,
    #000 0,
    #000 ${55}px,
    transparent 100%
  );

  @media (min-width: 900px) {
    /* Full-width so anything sliding up (the production section, z 9900) passes BEHIND this scrim; the books
       (canvas z 10300) still render in front of it. */
    left: 0;
    width: 100vw;
  }
`,f=t.U.div.withConfig({displayName:"DetailPanelStyles__DetailSlotTopAbyssFade",componentId:"sc-c58c8115-1"})`
  position: fixed;
  top: ${55}px;
  left: 0;
  width: 100%;
  height: ${70}px;
  z-index: 10140;
  pointer-events: none;
  background-color: var(--surface-bg);
  opacity: var(${m}, 1);
  /* Same rule as the parent: a surface that READS the animated variable declares no colour transition of its own.
     (NO BACKTICKS in here: this is inside a template literal and one would end the string.) */
  transition: ${e=>`opacity ${e.$fadeIn?300:120}ms ease`};
  /* Held out across a book boundary: gone, on the short clock. The page writes the attribute rather than a prop so the
     hold costs no render. */
  &[data-held-out] {
    opacity: 0;
    transition-duration: ${120}ms;
  }
  -webkit-mask-image: linear-gradient(to bottom, #000 0, transparent 100%);
  mask-image: linear-gradient(to bottom, #000 0, transparent 100%);

  @media (min-width: 900px) {
    left: 0;
    width: 100vw;
  }
`,u=t.U.div.attrs(e=>({style:{transform:`translateY(${e.$translateY}px)`}})).withConfig({displayName:"DetailPanelStyles__BookDetailSlot",componentId:"sc-c58c8115-2"})`
  position: absolute;
  left: 0;
  width: 100%;
  top: 0;
  z-index: 10099;
  overflow: visible;
  padding-top: ${118}px;
  padding-bottom: 260px;
  /* Match the header's color change in both scroll directions without animating the slot's position.
     On the way OUT the slot also fades with the copy, instead of holding its colour until details unmount and vanishing in
     one frame: a neighbour's own colour peeking above or below the read book, or the read book's slot itself once the
     header has flipped to the next book (backdropColor). Out only — otherwise opacity is the cart's crossfade, which writes
     its value every frame and would trail behind a transition. */
  transition: ${(0,l.B)(["background-color"])}${e=>e.$faded?", opacity 300ms cubic-bezier(0.32, 0, 0.67, 0)":""};
  /* Doubled to outrank PageContainer's cart crossfade rule for every cart-page layer; the unfaded value is that rule's. */
  && {
    opacity: ${e=>e.$faded?0:"var(--cart-page-opacity, 1)"};
  }
`,b=t.U.div.withConfig({displayName:"DetailPanelStyles__BookDetailPanel",componentId:"sc-c58c8115-3"})`
  color: var(--surface-fg);
  overflow: visible;
  padding: 0 24px 26px;
  @media (max-width: 899px) {
    padding: 0 16px 26px;
  }
  @media (min-width: 900px) {
    margin-left: auto;
    width: 40%;
  }
  transform: translateX(${e=>e.$animateSlide?e.$slidIn?"0":"5vw":"0"});
  transition: ${e=>e.$animateSlide?`transform ${n.F}ms ${s.J}`:"none"};
  pointer-events: auto;
`,w=t.U.div.withConfig({displayName:"DetailPanelStyles__MobileBookViewGap",componentId:"sc-c58c8115-4"})`
  height: 0;
  @media (max-width: 899px) {
    height: calc(94vh - 185px);
  }
`,x=t.U.div.withConfig({displayName:"DetailPanelStyles__DetailFullBleed",componentId:"sc-c58c8115-5"})`
  ${e=>e.$topPadPx?`padding-top: ${e.$topPadPx}px;`:""}
  ${e=>e.$bottomPadPx?`padding-bottom: ${e.$bottomPadPx}px;`:""}
  /* Mobile: drop the (praise) top pad — the tall 160px gap is a desktop-only affordance — and allow a tighter
     bottom pad, since the desktop gap reads as dead space on a narrow column. */
  @media (max-width: 899px) {
    ${e=>e.$topPadPx?"padding-top: 0;":""}
    ${e=>e.$mobileBottomPadPx?`padding-bottom: ${e.$mobileBottomPadPx}px;`:""}
  }
  @media (min-width: 900px) {
    position: relative;
    width: 100vw;
    margin-left: calc(-60vw - 24px);
    padding-left: ${16}px;
    padding-right: 16px;
    box-sizing: border-box;
  }
`,v=t.U.div.withConfig({displayName:"DetailPanelStyles__DetailPanelBackdrop",componentId:"sc-c58c8115-6"})`
  position: fixed;
  top: 0;
  bottom: 0;
  right: 0;
  width: 40%;
  z-index: 10099;
  pointer-events: none;
  background: var(--surface-bg);
  /* Mobile: the detail column is full-width, so this right-40% strip just covers the right of the background image
     and the featured-titles list. Hide it entirely. */
  @media (max-width: 899px) {
    display: none;
  }
  color: inherit;
  /* The solid background slides all the way in from offscreen (100vw), in step with the bg-image shrink
   * (DETAIL_BG_SHRINK_MS). The panel text only slides 40% + fades; this full-cover backdrop must come from fully
   * offscreen so nothing shows behind. */
  transform: translateX(${e=>e.$animateSlide?e.$slidIn?"0":"100%":"0"});
  border-radius: 8px 0 0 8px;
  transition: ${e=>e.$animateSlide?(0,s.N)(["transform"],e.$slidIn,s.P):"none"};
`,y=t.U.div.withConfig({displayName:"DetailPanelStyles__DetailPanelFadeOuter",componentId:"sc-c58c8115-7"})`
  opacity: ${e=>e.$opacity};
  /* Short transition: the opacity is scroll-driven (already continuous), so keep it tight to avoid lag. */
  transition: opacity 150ms ${s.J};
  pointer-events: ${e=>e.$opacity>.5?"auto":"none"};
  will-change: opacity;
`,$=t.U.div.attrs(e=>({style:{transform:`translateY(${e.$translateY}px)`}})).withConfig({displayName:"DetailPanelStyles__ScrollLinkedDetailAnchor",componentId:"sc-c58c8115-8"})`
  position: absolute;
  right: 0;
  width: 40%;
  top: 0;
  z-index: 10099;
  overflow: visible;
  pointer-events: auto;
`,k=t.U.div.withConfig({displayName:"DetailPanelStyles__ScrollLinkedDetailPanel",componentId:"sc-c58c8115-9"})`
  background: var(--surface-bg);
  color: var(--surface-fg);
  overflow: visible;
  padding: 22px 24px 26px;
  border-radius: 8px;
  transition: ${(0,l.B)(["background","color"],200,"ease")};
`,S=t.U.div.withConfig({displayName:"DetailPanelStyles__DetailRule",componentId:"sc-c58c8115-10"})`
  border-top: 1px solid var(--surface-rule);
  margin: ${4}px 0 6px;
`,C=t.U.div.withConfig({displayName:"DetailPanelStyles__DetailAnimatedItem",componentId:"sc-c58c8115-11"})`
  opacity: ${e=>+("idle"===e.$phase)};
  /* Pure fade — no transform, so the text does not shift vertically as it reveals. */
  /* Enter: no transition — let @keyframes own opacity. Idle/hidden/pending: instant. */
  transition: ${e=>"enter"===e.$phase?"none":"opacity 0s"};
  will-change: opacity;
  /* Not on phones: a standing will-change is a compositing layer per item, so every copy swap at a book boundary created
     and rasterised ~18 text layers at 3× in one frame. The reveal's own opacity animation is accelerated without it. */
  @media (max-width: 899px) {
    will-change: auto;
  }

  ${e=>"enter"===e.$phase?t.m`
          animation: ${p} ${s.H}ms ${s.J} forwards;
          animation-delay: ${Math.min(e.$order*s.k,s.Z-s.H)}ms;
        `:""}
`,_=t.U.div.withConfig({displayName:"DetailPanelStyles__DetailLabel",componentId:"sc-c58c8115-12"})`
  font-family: 'Suisse Mono', 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Mono', monospace;
  font-style: normal;
  font-weight: 400;
  /* 11px to match the nav featured/category label (FeaturedLink) — the mono bracket labels read one size throughout. */
  font-size: 11px;
  line-height: 150%;
  text-transform: uppercase;
  color: var(--surface-fg);
  flex: none;
  order: 0;
  flex-grow: 0;
  padding-bottom: 6px;
  pointer-events: none;
  cursor: default;
`,I=t.U.h2.withConfig({displayName:"DetailPanelStyles__DetailTitle",componentId:"sc-c58c8115-13"})`
  margin: 10px 0 8px;
  padding-left: 14px;
  font-family: 'Cardinal Fruit', Georgia, serif;
  font-style: normal;
  font-weight: 400;
  /* Fluid: 40px @375 → 56px @1728, un-clamped (extrapolates beyond both ends). */
  font-size: calc(40px + (56 - 40) * (100vw - 375px) / (1728 - 375));
  line-height: 110%;
  letter-spacing: -0.03em;
  color: var(--surface-fg);
  align-self: stretch;
  flex: none;
  /* Book titles: avoid a lone word on the last line. */
  text-wrap: balance;
`,N=t.U.div.withConfig({displayName:"DetailPanelStyles__DetailAuthor",componentId:"sc-c58c8115-14"})`
  margin: 0 0 60px;
  padding-left: 14px;
  /* Plain text flow (not flex) so "+ name +" wraps inline — a trailing "+" follows the last word onto the
   * next line rather than being stranded on the first line (flex kept it pinned to line 1). */
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif !important;
  font-weight: 300;
  font-size: 21px;
  line-height: 130%;
  letter-spacing: -0.02em;
  color: var(--surface-fg);
  flex: none;
`,P=t.U.span.withConfig({displayName:"DetailPanelStyles__AuthorPlus",componentId:"sc-c58c8115-15"})`
  /* Match the author name — Suisse light italic. */
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif !important;
  font-style: italic;
  font-weight: 300;
`,D=t.U.span.withConfig({displayName:"DetailPanelStyles__AuthorName",componentId:"sc-c58c8115-16"})`
  /* Real Suisse light italic (SuisseIntl-LightItalic.otf, registered at italic / weight 300). */
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif !important;
  font-style: italic;
  font-weight: 300;
`,T=t.U.p.withConfig({displayName:"DetailPanelStyles__DetailDescription",componentId:"sc-c58c8115-17"})`
  margin: 14px 0;
  padding-left: 14px;
  text-indent: 1.5em;
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif !important;
  font-style: normal;
  font-weight: 400 !important;
  font-size: 16px !important;
  line-height: 150% !important;
  color: var(--surface-fg) !important;
  flex: none;
  flex-grow: 1;
  /* Descriptions: no widow (lone word) on the last line. */
  text-wrap: pretty;
`,U=t.U.p.withConfig({displayName:"DetailPanelStyles__DetailBodyText",componentId:"sc-c58c8115-18"})`
  width: 100%;
  margin: 14px 0 14px;
  padding-left: 14px;
  box-sizing: border-box;
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif !important;
  font-style: normal;
  font-weight: 400 !important;
  font-size: 16px !important;
  line-height: 150% !important;
  color: var(--surface-fg) !important;
  /* Bios / body copy: no widow (lone word) on the last line. */
  text-wrap: pretty;
`,H=(0,t.U)(U).withConfig({displayName:"DetailPanelStyles__DetailBioText",componentId:"sc-c58c8115-19"})`
  text-indent: 1.5em;
`;t.U.h3.withConfig({displayName:"DetailPanelStyles__DetailSectionTitle",componentId:"sc-c58c8115-20"})`
  margin: 50px 0 30px;
  padding-left: 14px;
  font-family: 'Cardinal Fruit', Georgia, serif;
  font-style: normal;
  font-weight: 400;
  /* Fluid: 40px @375 → 56px @1728, un-clamped (extrapolates beyond both ends). */
  font-size: calc(40px + (56 - 40) * (100vw - 375px) / (1728 - 375));
  line-height: 110%;
  letter-spacing: -0.03em;
  color: var(--surface-fg);
  align-self: stretch;
  flex: none;
`;let z=t.U.div.withConfig({displayName:"DetailPanelStyles__DetailSectionHeader",componentId:"sc-c58c8115-21"})`
  @media (min-width: 900px) {
    padding-left: ${"0"};
  }
`,A=(0,t.U)(S).withConfig({displayName:"DetailPanelStyles__DetailPraiseRule",componentId:"sc-c58c8115-22"})`
  margin-top: 124px;
  @media (max-width: 899px) {
    margin-top: 46px;
  }
`,M=t.U.div.withConfig({displayName:"DetailPanelStyles__DetailPraiseColumns",componentId:"sc-c58c8115-23"})`
  min-width: 0;

  @media (min-width: 900px) {
    column-count: 2;
    column-gap: 40px;
    padding-left: ${"0"};
  }
`,F=t.U.div.withConfig({displayName:"DetailPanelStyles__DetailPraiseItem",componentId:"sc-c58c8115-24"})`
  width: 100%;
  box-sizing: border-box;
  padding-bottom: 12px;
  /* Keep each quote whole within its column (no mid-item break across the 2-column split). */
  break-inside: avoid;
  -webkit-column-break-inside: avoid;

  /* Mobile: cap the praise list at the first 3 quotes. */
  @media (max-width: 899px) {
    &:nth-child(n + 4) {
      display: none;
    }
  }
`,E=t.U.div.withConfig({displayName:"DetailPanelStyles__DashedRule",componentId:"sc-c58c8115-25"})`
  width: 100%;
  height: 1px;
  margin: 8px 0 0;
  background-image: repeating-linear-gradient(
    to right,
    var(--surface-rule) 0 2px,
    transparent 2px 4px
  );
`,O=t.U.div.withConfig({displayName:"DetailPanelStyles__DetailQuoteMark",componentId:"sc-c58c8115-26"})`
  padding-left: 14px;
  padding-top: 30px;
  margin: 0 0 -20px;
  font-family: 'Cardinal Fruit', Georgia, serif;
  font-size: 80px;
  line-height: 0.9;
  color: var(--surface-fg);

  @media (max-width: 899px) {
    padding-top: 36px;
  }
`,B=t.U.blockquote.withConfig({displayName:"DetailPanelStyles__DetailQuote",componentId:"sc-c58c8115-27"})`
  width: 100%;
  margin: 0 0 21px;
  padding-left: 14px;
  padding-right: 20px;
  box-sizing: border-box;
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif !important;
  font-style: normal;
  font-weight: 300;
  font-size: 18px;
  line-height: 145%;
  color: var(--surface-fg);

  /* Italic book titles (rendered as <em>) use the regular-weight (400) italic face, not the light italic. */
  em, i {
    font-style: italic;
    font-weight: 400;
  }
`;t.U.div.withConfig({displayName:"DetailPanelStyles__DetailQuoteAttribution",componentId:"sc-c58c8115-28"})`
  padding-left: 14px;
  margin: 0 0 12px;
  max-width: 500px;
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 140%;
  color: var(--surface-muted);
  text-wrap: pretty;
`;let R=t.U.div.withConfig({displayName:"DetailPanelStyles__DetailQuoteName",componentId:"sc-c58c8115-29"})`
  padding-left: 14px;
  padding-right: 20px;
  margin: 17px 0 18px;
  font-family: 'Suisse Mono', 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Mono', monospace;
  font-style: normal;
  font-weight: 400;
  font-size: 13px;
  letter-spacing: 0.04em;
  line-height: 150%;
  text-transform: uppercase;
  text-decoration: underline;
  text-underline-offset: 2px;
  color: var(--surface-fg);
`,L=t.U.div.withConfig({displayName:"DetailPanelStyles__DetailQuoteRole",componentId:"sc-c58c8115-30"})`
  padding-left: 14px;
  padding-right: 20px;
  margin: 0 0 36px;
  font-family: 'Suisse Mono', 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Mono', monospace;
  font-style: normal;
  font-weight: 400;
  font-size: 13px;
  letter-spacing: 0.03em;
  line-height: 150%;
  text-transform: uppercase;
  color: var(--surface-fg);
  opacity: 0.6;
`,W=t.U.ul.withConfig({displayName:"DetailPanelStyles__ColophonList",componentId:"sc-c58c8115-31"})`
  /* Second column of the section row, top-aligned with the label. Fills the shared list track (sized to the
     widest list) so every list is the same width — the blocks line up on BOTH their left edge (aligned second
     column across sections) and their right edge (the row end, as a group). Items stay left-aligned. */
  width: 100%;
  margin: 0 0 0;
  padding: 0;
  list-style: none;
  box-sizing: border-box;
`,q=t.U.li.withConfig({displayName:"DetailPanelStyles__ColophonItem",componentId:"sc-c58c8115-32"})`
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 165%;
  color: var(--surface-fg);
`,j=t.U.div.withConfig({displayName:"DetailPanelStyles__PriceTable",componentId:"sc-c58c8115-33"})`
  width: 100%;
  margin: 18px 0 0;
  border-top: 1px dotted var(--surface-rule);
  border-bottom: 1px dotted var(--surface-rule);
`,G=t.q`
  from { max-width: 0; }
  to { max-width: 20ch; }
`,V=t.q`
  0%, 100% { max-width: 0; }
  40%, 60% { max-width: 24ch; }
`,K=t.q`
  0%, 24% { width: 1ch; }
  25%, 49% { width: 2ch; }
  50%, 74% { width: 3ch; }
  75%, 100% { width: 1ch; }
`,X=t.U.span.withConfig({displayName:"DetailPanelStyles__VerifyingQuantitiesSuffix",componentId:"sc-c58c8115-34"})`
  display: inline-block;
  max-width: 0;
  overflow: hidden;
  white-space: nowrap;
  vertical-align: bottom;
  animation: ${V} 1400ms steps(18) infinite;
`,Y=t.U.div.withConfig({displayName:"DetailPanelStyles__PriceRowBase",componentId:"sc-c58c8115-35"})`
  display: flex;
  align-items: stretch;
  container-name: format-price-row;
  container-type: inline-size;
  min-height: 41px;
  border-top: 1px dotted var(--surface-rule);
  background: ${e=>e.$selected?"var(--surface-fg)":"transparent"};
  color: ${e=>e.$selected?"var(--surface-bg)":"var(--surface-fg)"};
  transition: ${(0,l.B)(["background","color"],200,"ease")};
  cursor: pointer;

  /* These rows are divs carrying role="button" / role="link" and tabIndex on the active panel, so they take keyboard
     focus. Without a rule here the browser draws its own ring, which is heavy and off-palette against the dotted
     rules; suppressing it instead would leave the focused row unmarked, which fails WCAG 2.4.7. currentColor keeps it
     correct in both states, since the row inverts to the surface background when selected. Mouse and touch never see
     it, because this is focus-visible rather than focus. */
  &:focus-visible {
    outline: 1px solid currentColor;
    outline-offset: -4px;
  }

  ${e=>e.$selected?`
    &::selection, & *::selection {
      background: var(--surface-bg);
      color: var(--surface-fg);
    }
  `:""}

  .format-cart-hover { display: none; }

  .format-type-suffix {
    display: inline-block;
    max-width: 0;
    overflow: hidden;
    white-space: nowrap;
    vertical-align: bottom;
  }

  /* Each row types its suffix in once it scrolls into view (staggered by lib/home/suffixReveal.ts) and keeps it. */
  &[${d}] .format-type-suffix {
    animation: ${G} 700ms steps(12) var(--suffix-reveal-delay, 0ms) forwards;
  }

  @media (prefers-reduced-motion: reduce) {
    &[${d}] .format-type-suffix {
      max-width: none;
      animation: none;
    }
  }

  .format-type-suffix-auto {
    display: inline-block;
    max-width: 0;
    overflow: hidden;
    white-space: nowrap;
    vertical-align: bottom;
    animation: ${G} 700ms steps(12) forwards;
  }

  .format-cart-active-line {
    display: inline-flex;
    align-items: center;
    flex-wrap: nowrap;
  }

  /* The cart line's type (CartMono), so the status reads the same on the book page and in /cart. */
  .format-verifying-status {
    display: inline-flex;
    flex: none;
    align-items: baseline;
    margin-left: 6px;
    font-family: 'Suisse Mono', 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Mono', monospace;
    font-size: 11px;
    letter-spacing: -0.02em;
    text-transform: uppercase;
    line-height: 1.5;
    opacity: 0.7;
    white-space: nowrap;
  }

  .format-verifying-copy {
    display: inline-block;
    max-width: 0;
    overflow: hidden;
    vertical-align: bottom;
    animation: ${V} 1400ms steps(18) infinite;
  }

  .format-verifying-dots-slot {
    display: none;
    flex: none;
    width: 3ch;
    overflow: hidden;
  }

  .format-verifying-dots {
    display: block;
    width: 0;
    overflow: hidden;
    white-space: nowrap;
    animation: ${K} 750ms linear infinite;
  }

  @container format-price-row (max-width: 480px) {
    .format-verifying-copy {
      display: none;
    }

    .format-verifying-dots-slot {
      display: inline-block;
    }
  }

  .format-remove-wrap {
    position: relative;
    display: inline-flex;
    align-items: center;
    cursor: pointer;
  }

  .format-remove-label {
    position: absolute;
    right: 100%;
    white-space: nowrap;
    font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif;
    font-size: 13px;
    opacity: 0;
    transition: opacity 250ms ease;
  }

  .format-remove-wrap:hover .format-remove-label {
    opacity: 0.7;
  }

  &:first-child {
    border-top: 0;
  }

  &:hover {
    background: ${e=>e.$selected?"var(--surface-fg)":"rgba(var(--surface-fg-rgb), 0.08)"};
    ${e=>e.$selected?"":`
      .format-cart-default { display: none; }
      .format-cart-hover { display: inline; }
    `}

    .format-type-suffix {
      animation: ${G} 700ms steps(12) forwards;
    }
  }
`,Q=o.default.forwardRef(({onPointerEnter:e,...t},a)=>{let n,s=(n=(0,o.useRef)(null),(0,o.useCallback)(e=>{let t=c||"u"<typeof IntersectionObserver?c:c=new IntersectionObserver(e=>{let t=[];for(let i of e){let e=i.target;i.isIntersecting?i.intersectionRatio>=.6&&!e.hasAttribute(d)&&t.push(i):e.removeAttribute(d)}if(!t.length)return;t.sort((e,t)=>e.boundingClientRect.top-t.boundingClientRect.top);let i=performance.now(),o=Math.max(i,h);for(let e of t){let t=e.target;t.style.setProperty("--suffix-reveal-delay",`${Math.round(o-i)}ms`),t.setAttribute(d,""),t.querySelector(".format-type-suffix")&&(o+=120)}h=o},{threshold:[0,.6]});n.current&&t&&t.unobserve(n.current),n.current=e,e&&t&&t.observe(e)},[])),r=o.default.useCallback(t=>{"mouse"===t.pointerType&&t.currentTarget.querySelectorAll(".format-type-suffix").forEach(e=>{e.getAnimations().forEach(e=>{let t=Number(e.effect?.getComputedTiming().delay)||0;e.currentTime=t,e.play()})}),e?.(t)},[e]),l=o.default.useCallback(e=>{s(e),"function"==typeof a?a(e):a&&(a.current=e)},[s,a]);return(0,i.jsx)(Y,{...t,onPointerEnter:r,ref:l})});Q.displayName="PriceRow";let J=t.U.a.withConfig({displayName:"DetailPanelStyles__PriceFormatLink",componentId:"sc-c58c8115-36"})`
  display: flex;
  flex: 1;
  align-items: center;
  padding: 0 16px;
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif !important;
  font-style: normal;
  font-weight: 400 !important;
  font-size: 15px !important;
  line-height: 140% !important;
  color: inherit !important;
  text-decoration: none;
  cursor: pointer;

  &:visited,
  &:hover,
  &:active {
    color: inherit !important;
    text-decoration: none;
  }
`,Z=t.U.span.withConfig({displayName:"DetailPanelStyles__PriceValue",componentId:"sc-c58c8115-37"})`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0 16px;
  min-width: 3.2em;
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif !important;
  font-style: normal;
  font-weight: 400 !important;
  font-size: 15px !important;
  line-height: 140% !important;
  color: inherit !important;
  pointer-events: none;
  white-space: nowrap;
`;t.U.span.withConfig({displayName:"DetailPanelStyles__FormatChildGroup",componentId:"sc-c58c8115-38"})`
  display: flex;
  align-items: stretch;
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif;
  font-size: 15px;
  line-height: 140%;
  color: inherit;
`,t.U.button.withConfig({displayName:"DetailPanelStyles__FormatChildButton",componentId:"sc-c58c8115-39"})`
  display: flex;
  align-items: center;
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif;
  font-size: 15px;
  line-height: 140%;
  color: inherit;
  background: transparent;
  border: 0;
  border-left: 1px dotted var(--surface-rule);
  padding: 0 12px;
  cursor: pointer;
  text-decoration: none;
  white-space: nowrap;
  transition: ${(0,l.B)(["background","color"],200,"ease")};

  &:hover {
    background: var(--surface-bg);
    color: var(--surface-fg);
  }

  &:visited,
  &:active {
    text-decoration: none;
  }
`;let ee=t.U.button.withConfig({displayName:"DetailPanelStyles__FormatRemoveCircle",componentId:"sc-c58c8115-40"})`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  align-self: center;
  width: 20px;
  height: 20px;
  padding: 0;
  margin-left: 8px;
  margin-right: 0;
  margin-top: -1px;
  border: 0.801105px solid currentColor;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  opacity: 0.75;
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif;
  font-weight: 100;
  font-size: 19.5px;
  line-height: 1;
  padding-bottom: 3px;
  cursor: pointer;
  transition: ${(0,l.B)(["background","color"],200,"ease")};

  &:hover {
    opacity: 1;
  }
`;t.U.button.withConfig({displayName:"DetailPanelStyles__AddToCartButton",componentId:"sc-c58c8115-41"})`
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 7.20995px 12.0166px;
  gap: 8.01px;
  width: 145px;
  height: 37.42px;
  /* Dotted (matching the price table) until a format is selected, then solid. */
  border: ${e=>e.$dotted?"1px dotted var(--surface-rule)":"0.801105px solid var(--surface-fg)"};
  border-radius: 40.0552px;
  flex: none;
  order: 0;
  flex-grow: 0;
  background: transparent;
  color: var(--surface-fg);
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif;
  font-size: 15px;
  line-height: 140%;
  letter-spacing: -0.01em;
  text-transform: none;
`;let et=t.U.div.withConfig({displayName:"DetailPanelStyles__AddToCartFrame",componentId:"sc-c58c8115-42"})`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0;
  gap: 24px;
`,ei=t.U.div.withConfig({displayName:"DetailPanelStyles__DetailActionButtonRow",componentId:"sc-c58c8115-43"})`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 40px;
`,eo=t.U.button.withConfig({displayName:"DetailPanelStyles__LookInsideButton",componentId:"sc-c58c8115-44"})`
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 7.20995px 16.0166px;
  min-height: 37.42px;
  ${a}
  border-radius: 40.0552px;
  background: transparent;
  color: var(--surface-fg);
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif;
  font-size: 15px;
  line-height: 140%;
  letter-spacing: -0.01em;
  text-transform: none;
  cursor: pointer;
  transition: ${(0,l.B)(["background","color"],200,"ease")};

  /* Hover only on hover-capable devices — otherwise a tap leaves a sticky :hover that looks identical to the active
     (inverted) toolbar state, so toggling a tool off appears to leave its button stuck "on". */
  @media (hover: hover) {
    &:hover {
      background: var(--surface-fg);
      color: var(--surface-bg);

      &::selection {
        background: var(--surface-bg);
        color: var(--surface-fg);
      }
    }
  }
`;t.U.div.withConfig({displayName:"DetailPanelStyles__LookInsideNavCluster",componentId:"sc-c58c8115-45"})`
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  align-items: stretch;
  gap: 0;
  box-sizing: border-box;
  border: 0.801105px solid var(--surface-fg);
  border-radius: 40.0552px;
  overflow: hidden;
  background: var(--surface-bg);

  /* Mobile: float the menu centered near the TOP, above the open book (the 3D canvas is transparent there, so the
     menu — which sits behind the canvas in z-order — shows through; over the book itself it would be hidden).
     Absolute → positioned against the detail panel (its transform is the containing block). */
  @media (max-width: 899px) {
    position: absolute;
    left: 50%;
    top: 80px;
    transform: translateX(-50%);
    z-index: 20;
  }
`,(0,t.U)(eo).withConfig({displayName:"DetailPanelStyles__LookInsideNavGlyphButton",componentId:"sc-c58c8115-46"})`
  min-width: 44px;
  padding-left: 10px;
  padding-right: 10px;
  font-size: 0;
  line-height: 0;
  border-radius: 0;
  border: none;
  box-shadow: none;
  border-right: 0.801105px solid var(--surface-fg);

  &:last-child {
    border-right: none;
  }

  & svg {
    display: block;
    width: 18px;
    height: 18px;
  }

  &:disabled svg {
    opacity: 0.45;
  }
`,t.U.div.withConfig({displayName:"DetailPanelStyles__InCartControl",componentId:"sc-c58c8115-47"})`
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  min-width: 145px;
  height: 37.42px;
  padding: 7.20995px 12.0166px;
  border: 0.801105px solid var(--surface-fg);
  border-radius: 40.0552px;
  margin-bottom: 0;
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif;
  font-size: 15px;
  line-height: 140%;
  letter-spacing: -0.01em;
  background: ${e=>e.$inverted?"var(--surface-fg)":"transparent"};
  color: ${e=>e.$inverted?"var(--surface-bg)":"var(--surface-fg)"};
`,t.U.button.withConfig({displayName:"DetailPanelStyles__InCartRemoveButton",componentId:"sc-c58c8115-48"})`
  border: 0;
  background: transparent;
  color: ${e=>e.$inverted?"var(--surface-bg)":"var(--surface-fg)"};
  cursor: pointer;
  font-family: 'Suisse Mono', 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Mono', monospace;
  font-size: 16px;
  line-height: 1;
  padding: 0 2px;
`,t.U.button.withConfig({displayName:"DetailPanelStyles__InCartCartWordButton",componentId:"sc-c58c8115-49"})`
  display: inline;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  font-size: inherit;
  line-height: inherit;
  letter-spacing: inherit;
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
  &:hover {
    opacity: 0.88;
  }
`;let ea=t.U.select.withConfig({displayName:"DetailPanelStyles__QuantitySelect",componentId:"sc-c58c8115-50"})`
  border: 0;
  background: transparent;
  color: ${e=>e.$inverted?"var(--surface-bg)":"var(--surface-fg)"};
  color-scheme: ${e=>e.$inverted?"light":"dark"};
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif;
  font-size: 15px;
  line-height: 140%;
  cursor: pointer;
  &:focus {
    outline: 1px solid currentColor;
    outline-offset: 3px;
  }
  ${e=>e.$noArrow?`
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    padding: 0;
    text-align: right;
    text-decoration: underline dotted;
    text-underline-offset: 2px;
    &::-ms-expand { display: none; }
  `:""}
`,en=t.U.div.attrs(e=>({style:{opacity:e.$opacity}})).withConfig({displayName:"DetailPanelStyles__ScrollActivationWrap",componentId:"sc-c58c8115-51"})`
  overflow: visible;
  transition: opacity ${r.b}ms ${s.J};
  will-change: opacity;
`,es=t.U.div.attrs(e=>({style:{opacity:e.$opacity}})).withConfig({displayName:"DetailPanelStyles__ScrollPreFadeWrap",componentId:"sc-c58c8115-52"})`
  overflow: visible;
  transition: opacity ${r.M}ms linear;
  will-change: opacity;
`;t.U.div.withConfig({displayName:"DetailPanelStyles__ViewFullDetailsWrap",componentId:"sc-c58c8115-53"})`
  position: fixed;
  bottom: 0;
  right: 0;
  width: 100%;
  /* Normally above the detail chrome; drops below the cart backdrop (10070) when the cart is open. */
  z-index: ${e=>e.$behindCart?10060:10140};
  pointer-events: ${e=>!e.$visible||e.$scrollHidden||e.$behindCart?"none":"auto"};
  padding: 0 24px 24px;
  box-sizing: border-box;
  transform: ${e=>e.$visible?e.$scrollHidden?`translateY(${(e.$scrollDir??1)*50}px)`:"translateY(0)":"translateY(100%)"};
  opacity: ${e=>e.$visible&&!e.$scrollHidden?1:0};
  transition: transform 280ms ease, opacity 220ms ease;

  @media (min-width: 900px) {
    width: 40%;
  }
`,t.U.div.withConfig({displayName:"DetailPanelStyles__ViewFullDetailsAbyss",componentId:"sc-c58c8115-54"})`
  position: fixed;
  bottom: 0;
  right: 0;
  width: 100%;
  height: 100px;
  z-index: ${e=>e.$behindCart?10059:10139};
  pointer-events: none;
  background: var(--surface-bg);
  transform: ${e=>e.$visible?e.$scrollHidden?`translateY(${(e.$scrollDir??1)*50}px)`:"translateY(0)":"translateY(100%)"};
  opacity: ${e=>e.$visible&&!e.$scrollHidden?1:0};
  transition: transform 280ms ease, opacity 220ms ease;
  -webkit-mask-image: linear-gradient(
    to top,
    #000 0,
    #000 40px,
    transparent 100%
  );
  mask-image: linear-gradient(
    to top,
    #000 0,
    #000 40px,
    transparent 100%
  );

  @media (min-width: 900px) {
    width: 40%;
  }
`,t.U.button.withConfig({displayName:"DetailPanelStyles__ViewFullDetailsButton",componentId:"sc-c58c8115-55"})`
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 7.20995px 16.0166px;
  min-height: 37.42px;
  ${a}
  border-radius: 40.0552px;
  background: transparent;
  color: var(--surface-fg);
  font-family: 'Suisse', 'Helvetica Neue', Arial, sans-serif;
  font-size: 15px;
  line-height: 140%;
  letter-spacing: -0.01em;
  text-transform: none;
  cursor: pointer;
  pointer-events: auto;
  transition: ${(0,l.B)(["background","color"],200,"ease")};
  gap: 0;

  &:hover {
    background: var(--surface-fg);
    color: var(--surface-bg);

    &::selection {
      background: var(--surface-bg);
      color: var(--surface-fg);
    }
  }
`,t.U.div.withConfig({displayName:"DetailPanelStyles__ProductionSectionRoot",componentId:"sc-c58c8115-56"})`
  position: absolute;
  left: 0;
  width: 100%;
  /* In FRONT of the detail panel + its backdrop (10099/10100) so it covers them as it scrolls up, but BEHIND
     the collapse button + top escape abyss (10140) and the books (canvas 10300, which slide out in front). */
  z-index: 10120;
  /* Solid surface (no backdrop blur) so the scene behind is fully hidden. */
  background: var(--surface-bg);
  color: var(--surface-fg);
`,t.U.div.withConfig({displayName:"DetailPanelStyles__ProductionOverlayInner",componentId:"sc-c58c8115-57"})`
  box-sizing: border-box;
  /* Full-width (no 1400px cap) so the right column reaches the right edge of the screen. */
  width: 100%;
  margin: 0;
  /* 16px left/right padding; +100px extra bottom space between the section and the footer beneath it. */
  padding: 48px 16px 180px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;

  @media (min-width: 900px) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 64px;
    align-items: start;
  }
`,t.U.div.withConfig({displayName:"DetailPanelStyles__ProductionOverlayLeft",componentId:"sc-c58c8115-58"})`
  min-width: 0;
`,t.U.div.withConfig({displayName:"DetailPanelStyles__ProductionOverlayRight",componentId:"sc-c58c8115-59"})`
  min-width: 0;

  @media (min-width: 900px) {
    position: sticky;
    top: 48px;
  }
`;let er=t.U.div.withConfig({displayName:"DetailPanelStyles__ProductionColumns",componentId:"sc-c58c8115-60"})`
  display: grid;
  grid-template-columns: 1fr;
  /* Mobile stacks in one column; spacing is applied per-block (ProdTextCol margin, big-image margin) rather than a
     blanket row-gap. Desktop overrides to its own grid below. */
  row-gap: 0;

  @media (min-width: 900px) {
    /* Left (heading + colophon) 60% · right (image gallery) 40%. */
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
    /* Three rows: full-width rule · content (heading+colophon | big image) · thumbnail row. The content row is
       flexible (1fr) and the thumbnail row is auto, so the big image's bottom sits on the content/thumb boundary
       and the bottom-aligned colophon list lands exactly on the top of the thumbnail row. */
    grid-template-rows: auto 1fr auto;
    column-gap: 64px;
    row-gap: 0;
    /* Stretch items to their row height so the left column fills the content row (its colophon can bottom-align). */
    align-items: stretch;
    /* Same left padding as the praises so both sections line up. */
    padding-left: ${"0"};
  }
`,el=t.U.div.withConfig({displayName:"DetailPanelStyles__ProdRuleRow",componentId:"sc-c58c8115-61"})`
  @media (max-width: 899px) {
    order: 1;
  }

  @media (min-width: 900px) {
    grid-column: 1 / -1;
    grid-row: 1;
  }
`,ed=t.U.div.withConfig({displayName:"DetailPanelStyles__ProdTextCol",componentId:"sc-c58c8115-62"})`
  display: flex;
  flex-direction: column;
  min-width: 0;

  /* Mobile: this column dissolves into the grid so its two children can be placed apart. The [ colophon ] label (first
     child) heads the section at order 2, under the rule, 34px above the gallery. The colophon lists (last child) come
     after the gallery at order 5; the thumb→colophon gap lives on ProdThumbCell. */
  @media (max-width: 899px) {
    display: contents;
    & > :first-child {
      order: 2;
      margin-bottom: 34px;
    }
    & > :last-child {
      order: 5;
    }
  }

  @media (min-width: 900px) {
    grid-column: 1;
    grid-row: 2;
    justify-content: space-between;
  }
`,ec=t.U.div.withConfig({displayName:"DetailPanelStyles__ProdImageCell",componentId:"sc-c58c8115-63"})`
  min-width: 0;

  /* Mobile: gallery sits under the rule and [ colophon ] label, above the colophon lists (order 3), with the same
     6px image→thumb gap as desktop. */
  @media (max-width: 899px) {
    order: 3;
    padding-bottom: 6px;
  }

  @media (min-width: 900px) {
    grid-column: 2;
    grid-row: 2;
    /* Fill the gallery grid column (the 40% right track) — NOT a hardcoded 50vw, which overflowed the column and
       made the image wider than its container. This matches the width of the details text column beside it. */
    width: 100%;
    margin-left: auto;
    padding-bottom: 6px;
  }
`,eh=t.U.div.withConfig({displayName:"DetailPanelStyles__ProdThumbCell",componentId:"sc-c58c8115-64"})`
  min-width: 0;

  /* Mobile: thumbnails follow the big image (order 4), with a 24px gap below them before the colophon lists /
     [ Details ] toggle. */
  @media (max-width: 899px) {
    order: 4;
    margin-bottom: 24px;
  }

  @media (min-width: 900px) {
    grid-column: 2;
    grid-row: 3;
    /* Match ProdImageCell — fill the 40% gallery column, not a hardcoded 50vw. */
    width: 100%;
    margin-left: auto;
  }
`;t.U.div.withConfig({displayName:"DetailPanelStyles__ProductionRightCol",componentId:"sc-c58c8115-65"})`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  width: 100%;

  @media (min-width: 900px) {
    /* Match the detail column width, less 46px. */
    width: calc(50vw - 46px);
    margin-left: auto;
  }
`;let ep=t.U.div.withConfig({displayName:"DetailPanelStyles__ProductionThumbRow",componentId:"sc-c58c8115-66"})`
  display: flex;
  flex-wrap: nowrap;
  gap: 6px;
  width: 100%;
`,em=t.U.button.withConfig({displayName:"DetailPanelStyles__ProductionThumb",componentId:"sc-c58c8115-67"})`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  /* Same gap the number used to have above the image — now below it. */
  gap: 2px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  /* Each thumb is 20% as wide as the big image; 5 thumbs share the row with a 6px gap between each
     (4 gaps × 6px = 24px → (100% − 24px) / 5 = 20% − 4.8px). */
  flex: 0 0 calc(20% - 4.8px);
  min-width: 0;
  opacity: ${e=>e.$active?1:.55};
  transition: opacity 200ms ease;

  &:hover {
    opacity: 1;
  }
`,eg=t.U.img.withConfig({displayName:"DetailPanelStyles__ProductionThumbImg",componentId:"sc-c58c8115-68"})`
  display: block;
  width: 100%;
  /* Same portrait trim as the big image so a thumb is a scaled-down copy, not a square crop. */
  aspect-ratio: 1075 / 1433;
  height: auto;
  object-fit: cover;
  border-radius: 4px;
  background: color-mix(in srgb, var(--surface-fg) 10%, transparent);
`;t.U.img.withConfig({displayName:"DetailPanelStyles__ProductionBigImg",componentId:"sc-c58c8115-69"})`
  display: block;
  width: 100%;
  max-width: 100%;
  /* Reserve height from the (uniform 3:4) gallery aspect ratio rather than the loaded image, so a panel's
     measured height — which feeds the scroll extents / inter-book gap — is stable whether or not its image
     has loaded. This is what lets off-screen panels defer their image fetch without skewing measurement. */
  aspect-ratio: 1075 / 1433;
  height: auto;
  object-fit: cover;
  /* Right-align so the image's right edge matches the detail column's (both end 24px from the viewport edge). */
  margin-left: auto;
  border-radius: 6px;
  background: color-mix(in srgb, var(--surface-fg) 10%, transparent);

  /* Mobile: small gap between the big image and the thumbnail row below it. */
  @media (max-width: 899px) {
    margin-bottom: 8px;
  }

  @media (min-width: 900px) {
    /* Fills the 40vw gallery column. */
    width: 100%;
  }
`;let ef=(0,t.U)(_).withConfig({displayName:"DetailPanelStyles__ColophonStaticLabel",componentId:"sc-c58c8115-70"})`
  @media (max-width: 899px) {
    display: none;
  }
`,eu=(0,t.U)(_).withConfig({displayName:"DetailPanelStyles__ColophonToggle",componentId:"sc-c58c8115-71"})`
  display: none;

  @media (max-width: 899px) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    text-align: left;
    margin: 0;
    padding-left: 0;
    padding-right: 0;
    padding-top: 0;
    border: 0;
    background: transparent no-repeat left bottom / 100% 1px;
    background-image: repeating-linear-gradient(to right, var(--surface-rule) 0 2px, transparent 2px 4px);
    pointer-events: auto;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;

    /* Expanded, the lists below box the row instead, so drop the bottom rule under "collapse". */
    &[aria-expanded='true'] {
      background-image: none;
    }
  }
`,eb=t.U.span.withConfig({displayName:"DetailPanelStyles__ColophonToggleHint",componentId:"sc-c58c8115-72"})`
  display: inline-flex;
  align-items: center;
  gap: 4px;
`,ew=t.U.div.withConfig({displayName:"DetailPanelStyles__ColophonGrid",componentId:"sc-c58c8115-73"})`
  display: grid;
  grid-template-columns: minmax(0, 1fr) max-content;
  /* 30px between the section rows (not before the first, and not between list items). */
  row-gap: 30px;

  /* Mobile: single column so each section STACKS its label above its list (see ProductionSection). Collapsed, only the
     first section's [ Details ] toggle shows. */
  @media (max-width: 899px) {
    grid-template-columns: 1fr;
    [data-colophon-collapsed] & > * + *,
    [data-colophon-collapsed] & ${W} {
      display: none;
    }
  }
`,ex=t.U.div.withConfig({displayName:"DetailPanelStyles__ProductionSection",componentId:"sc-c58c8115-74"})`
  position: relative;
  padding-top: 6px;
  margin-top: 0;
  /* Inherit ColophonGrid's [label | list] tracks (spans both) so the list column is identical across every
     section — all lists share one left edge (aligned second column) and the same right edge (row end). */
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: subgrid;
  align-items: start;
  column-gap: 24px;

  /* Top rule identical to the praise borders (DashedRule): a 1px line of 2px dash / 2px gap in --surface-rule,
     rendered as a 1px element (not a background band) so the dashes sit at full opacity like praise. Absolute so it
     is NOT a grid item (it wouldn't occupy a subgrid track). */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background-image: repeating-linear-gradient(to right, var(--surface-rule) 0 2px, transparent 2px 4px);
  }

  /* Mobile: stop the subgrid [label | list] row — stack the label above the full-width list. */
  @media (max-width: 899px) {
    grid-template-columns: 1fr;
    row-gap: 6px;
  }
`;t.U.div.withConfig({displayName:"DetailPanelStyles__ProductionCloseWrap",componentId:"sc-c58c8115-75"})`
  position: sticky;
  top: 0;
  z-index: 4;
  display: flex;
  justify-content: flex-start;
  padding: 16px 24px 0;
  max-width: 1400px;
  margin: 0;
  pointer-events: none;
`,t.U.button.withConfig({displayName:"DetailPanelStyles__ProductionCloseButton",componentId:"sc-c58c8115-76"})`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  border: 0;
  background: transparent;
  pointer-events: auto;
  font-family: 'Suisse Mono', 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Mono', monospace;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--surface-fg);
  cursor: pointer;

  &:hover {
    opacity: 0.82;
  }
`,t.U.div.withConfig({displayName:"DetailPanelStyles__ProductionOverlayGrain",componentId:"sc-c58c8115-77"})`
  position: fixed;
  inset: 0;
  z-index: 3;
  opacity: 0.04;
  pointer-events: none;
  background: url(/images/Announcement/paper.jpg);
  background-size: 200px 200px;

  @media (max-width: 899px) {
    display: none;
  }
`,e.s(["op",0,et,"UD",0,D,"Qt",0,P,"AW",0,b,"yP",0,u,"QJ",0,ew,"r_",0,q,"er",0,W,"hH",0,ef,"wY",0,eu,"cl",0,eb,"NJ",0,"--detail-plate-bg","zL",0,122,"uT",0,E,"I8",0,ei,"_",0,C,"Xf",0,N,"Sa",0,H,"zj",0,U,"x$",0,T,"ec",0,x,"Cl",0,_,"Kk",0,v,"JG",0,y,"ei",0,M,"nK",0,F,"Gw",0,A,"xE",0,B,"wX",0,O,"s7",0,R,"B9",0,L,"zA",0,S,"Nl",0,z,"Vz",0,g,"nN",0,f,"$s",0,I,"My",0,"--detail-plate-fill","_9",0,ee,"_h",0,eo,"n7",0,w,"Mc",0,m,"jc",0,50,"z8",0,J,"VW",0,Q,"eT",0,j,"m9",0,Z,"WI",0,ec,"XO",0,el,"Vr",0,ed,"Ic",0,eh,"hD",0,er,"gr",0,ex,"mC",0,em,"QC",0,eg,"sh",0,ep,"Rv",0,ea,"h",0,en,"vq",0,$,"zQ",0,k,"RB",0,es,"__",0,X,"ej",0,function(e,t,i){if(!i||!t)return 1;let o=0;for(let i=t.length-1;i>=0;i-=1)if(t[i]<=e){o=i;break}let a=t[o+1];if(null==a)return 1;let n=a-e;return n<=0||n>50?1:n/50}],25222);function ev(e){return(e?.type==="pointerdown"||e?.type==="touchstart")&&!!e.target?.closest?.("[data-accordion-header]")}e.s(["l",0,13,"_",0,30,"r",0,function(e,t){let i=.4*Math.max(0,e-t),o=Math.max(0,e-i-t);return{gap:i,tail:o}},"y",0,ev,"E",0,function(e,t,i,o=()=>!0){let a=window.scrollY,n=()=>Math.max(0,e.getBoundingClientRect().top+window.scrollY-30),s=n()-a,r=window.matchMedia("(prefers-reduced-motion: reduce)").matches||1>Math.abs(s)?0:Math.min(420,.3*Math.abs(s)+180),l=performance.now(),d=0,c=!1,h=()=>{cancelAnimationFrame(d),window.removeEventListener("wheel",p),window.removeEventListener("touchstart",p),window.removeEventListener("touchmove",p),window.removeEventListener("pointerdown",p),window.removeEventListener("keydown",p)},p=e=>{ev(e)||c||(c=!0,h(),i?.())},m=e=>{if(c)return;let i=0===r?1:Math.min(1,(e-l)/r),a=1-Math.pow(1-i,3);window.scrollTo({top:n()-s*(1-a),behavior:"instant"}),i<1||!o()?d=requestAnimationFrame(m):(c=!0,h(),t?.())};return window.addEventListener("wheel",p,{passive:!0}),window.addEventListener("touchstart",p,{passive:!0}),window.addEventListener("touchmove",p,{passive:!0}),window.addEventListener("pointerdown",p,{passive:!0}),window.addEventListener("keydown",p),0===r?m(l):d=requestAnimationFrame(m),p}],72667);let ey="'Suisse Mono', 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Mono', monospace",e$="'Cardinal Fruit', Georgia, serif",ek="'Suisse', 'Helvetica Neue', Arial, sans-serif",eS="cubic-bezier(0.22, 1, 0.36, 1)",eC=9/16*.9,e_="cubic-bezier(0.22, 1, 0.36, 1)",eI=t.U.div.withConfig({displayName:"HomeContentSectionStyles__AccordionContentTail",componentId:"sc-c2abd6b8-0"})`
  /* Desktop, last row only: as deep as the footer's top padding above its rule (HomeFooter: the section gap × 1.2), less
     the row's own 2px bottom padding, so the space above and below the dark-to-light ground change is equal (Nick,
     2026-11-13; it was 64px against the footer's 144px at 900 tall). Read lazily: HOME_SECTION_GAP is declared below. */
  padding-bottom: ${e=>e.$last?`max(64px, calc(${eF} * 1.2 - 2px))`:"64px"};
  @media (max-width: 899px) {
    /* Artifact spacers already supply the mobile section's scroll room. */
    padding-bottom: ${e=>e.$artifacts?0:e.$last?83:64}px;
  }
`,eN=t.q`
  from { transform: rotate(0deg); }
  to   { transform: rotate(-360deg); }
`,eP=t.U.div.withConfig({displayName:"HomeContentSectionStyles__AccordionBody",componentId:"sc-c2abd6b8-1"})`
  display: grid;
  /* minmax(0, 1fr), not the implicit auto column: full-bleed rows (the Films carousel's 100vw viewport, pulled back by a
     percentage negative margin) have a min-content wider than the section. iOS Safari counts that when sizing an auto
     track, widening the whole body past the screen and clipping the film copy and pill on the right. Chrome doesn't. */
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: ${e=>e.$expanded?"1fr":"0fr"};
  transition: grid-template-rows ${500}ms ${e_};
  & > div {
    min-height: 0;
    min-width: 0;
    /* Reveal vertically while keeping highlights that overhang the text column visible.
       Use clip: hidden would also turn the visible horizontal axis into a scroll container. */
    overflow-x: visible;
    overflow-y: ${e=>e.$clip?"clip":"visible"};
    /* Raises the clip edge (see ACCORDION_CLIP_OVERHANG_PX). Padding with an equal negative margin, so a closed 0fr row
       still measures 0 and an open one its content. The strip it lays over the header's foot passes presses through. */
    padding-top: ${12}px;
    margin-top: -${12}px;
    pointer-events: none;
    & > * { pointer-events: auto; }
  }
  @media (prefers-reduced-motion: reduce) { transition: none; }
`,eD=t.U.div.withConfig({displayName:"HomeContentSectionStyles__AccordionContentReveal",componentId:"sc-c2abd6b8-2"})`
  display: flow-root;
  opacity: ${e=>e.$artifacts||e.$visible?1:0};
  /* Opening is quick: the body only has to be there — its rows and video reveal themselves in order (see the reveal in
     AccordionSectionWrapper), and a slow body fade on top blurred that order. Closing keeps its 180ms fade-out. */
  transition: ${e=>e.$artifacts?"none":`opacity ${e.$visible?160:180}ms ${e_}`};
  /* Mobile: rises ACCORDION_REVEAL_RISE_PX as it fades in. Closing stays a plain fade — the drop back down waits until the
     fade-out has finished. "none" at rest, not translateY(0), so an open section is not a containing block. */
  @media (max-width: 899px) {
    transform: ${e=>e.$artifacts||e.$visible?"none":"translateY(20px)"};
    transition: ${e=>e.$artifacts?"none":e.$visible?`opacity 160ms ${e_}, transform 500ms ${e_}`:`opacity 180ms ${e_}, transform 0s linear 180ms`};
  }
  @media (prefers-reduced-motion: reduce) { transition: none; }
`;t.U.div.withConfig({displayName:"HomeContentSectionStyles__AccordionSpinnerWrap",componentId:"sc-c2abd6b8-3"})`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 48px 0;

  svg {
    width: 40px;
    height: 40px;
    fill: var(--surface-fg);
    animation: ${eN} 4s linear infinite;
  }
`;let eT=(0,t.U)(U).withConfig({displayName:"HomeContentSectionStyles__SectionDescription",componentId:"sc-c2abd6b8-4"})`
  font-size: ${e=>e.$fs??16}px !important;
  /* \`$fsMobile\`: a smaller, tighter-leaded paragraph on a phone (Multimedia). */
  ${e=>e.$fsMobile&&t.m`
    @media (max-width: 899px) {
      font-size: ${e.$fsMobile}px !important;
      line-height: 125% !important;
    }
  `}
  /* Full width on mobile; constrained to the ~40% text column on desktop. */
  max-width: 100%;
  @media (min-width: 900px) {
    max-width: calc(40vw - 50px);
  }
`,eU=e=>"light"===e?t.m`
        --surface-bg: #e8e7e0;
        --surface-fg: #191715;
        --surface-rule: rgba(33, 29, 24, 0.52);
        --surface-muted: rgba(25, 23, 21, 0.78);
      `:t.m`
        --surface-bg: #191715;
        --surface-fg: #f7f7ef;
        --surface-rule: rgba(247, 247, 239, 0.35);
        --surface-muted: rgba(247, 247, 239, 0.78);
      `,eH=eU("light"),ez=t.U.div.withConfig({displayName:"HomeContentSectionStyles__HomeSectionsTopAbyss",componentId:"sc-c2abd6b8-5"})`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  /* 125/62, was 75/52 - a longer fade under the nav, opaque stop 10px lower. Its twins over the detail and cart columns (DetailSlotTopAbyss, CartTopAbyss)
     carry the same change; the three are one treatment in three places.
     (NO BACKTICKS in here: this is inside a template literal and one would end the string.) */
  height: 125px;
  z-index: 9500;
  pointer-events: none;
  /* THE DEFAULT IS TO BE THE PAGE: read the animated variable, declare no transition of your own. That is the rule
     DetailSlotTopAbyss states at length — a var reader that also transitions ends up chasing an already-moving value — and
     it is also the only way this band can MOUNT mid-crossfade without a seam, which is what it does every time a book
     closes (measured: it used to appear at +498ms already wearing the home colour while the page had another 500ms of the
     book's blue to travel).
     Where the band is deliberately NOT the page, that colour goes on an unmasked child plate - see navBandPlateStyle.
     (NO BACKTICKS in here: this is inside a template literal and one would end the string.) */
  background-color: var(--surface-bg);
  transition: none;
  -webkit-mask-image: linear-gradient(to bottom, #000 0, #000 62px, transparent 100%);
  mask-image: linear-gradient(to bottom, #000 0, #000 62px, transparent 100%);
`,eA=t.U.div.withConfig({displayName:"HomeContentSectionStyles__HomeSectionsTopAbyssPlate",componentId:"sc-c2abd6b8-6"})`
  position: absolute;
  inset: 0;
`,eM=t.m`
  --surface-bg: #000000;
  --surface-fg: #f7f7ef;
  --surface-rule: rgba(247, 247, 239, 0.35);
  --surface-muted: rgba(247, 247, 239, 0.78);
`,eF="calc(300px + var(--books-gap-vh, -20vh))",eE=t.U.span.withConfig({displayName:"HomeContentSectionStyles__AccordionLabelPill",componentId:"sc-c2abd6b8-7"})`
  display: inline;
  border-radius: 2px;
  padding: 1px 3px;
  margin: -1px -3px;
  background: transparent;
  color: inherit;
  transition: ${(0,l.B)(["background","color"])};
  white-space: pre;
`,eO=t.m`
  & > [data-accordion-header] ${eE} {
    background: var(--surface-fg);
    color: var(--surface-bg);
  }
`,eB=t.U.section.withConfig({displayName:"HomeContentSectionStyles__ContentSection",componentId:"sc-c2abd6b8-8"})`
  /* Accordion rows: dark-mode uses true black (pageDarkVars); otherwise light. Open sections revert to their
   * own data theme (or pageDarkVars in dark mode). */
  ${e=>e.$accordion&&!e.$accordionOpen?e.$darkMode?eM:eU("light"):e.$darkMode?eM:eU(e.$theme)}
  position: relative;
  box-sizing: border-box;
  width: 100%;
  /* Transparent "Books:" section: the Books→Websites gap lives in the box HEIGHT (not margin) so the sticky
   * "Books:" header stays pinned until the Websites section arrives — native sticky releases at the containing
   * block's bottom edge, so the box must extend down to Websites. The gap MUST track the shelf-book height, which is
   * canvasHeight = 100vh − 178px (CANVAS_TOP_PX + CANVAS_PADDING_BOTTOM_PX). A fixed-px tail (the old 120vh + 300px)
   * didn't: books grow ~with canvasHeight, so on tall screens they spilled into Websites and on short screens left
   * dead space. Express the box as a constant multiple of canvasHeight instead — 1.911 × (100vh − 178px), i.e. the
   * old 1380px at a 900px viewport, now scaling in lockstep with the books at every height.
   *
   * The trailing "+ 300px + BOOKS_TO_WEBSITES_EXTRA_GAP_VH" is deliberate breathing room BELOW the spine row and above
   * Websites; the vh term is the one to tune (see its own note). It is added to the box
   * HEIGHT (not a margin) for the same sticky reason as the rest of the gap. The document's scroll height follows
   * automatically — pages/index.tsx measures this wrapper with a ResizeObserver (setContentSectionsEl).
   * (No backticks in here: this is inside a template literal, so a backtick would terminate the styled-components CSS.)
   *
   * Keyed off the $tallBox prop (the INTRINSIC "this is the Books section" flag), NOT $transparent. $transparent also
   * flips false in the book/color theme (booksLightBg), and folding the box HEIGHT into that flag collapsed the Books
   * section to 100vh whenever the clock/theme put the page in book mode — which let the Websites section ride up ~87vh
   * early, covering the spine row while it was still seated instead of after it slid out the top. The tall box is a
   * function of WHICH section this is, not of the theme; only the background/pointer-events below track the theme. */
  min-height: ${e=>e.$accordion?"unset":e.$tallBox?`calc(var(--books-section-vh, 191.1vh) - 340px + ${eF})`:"100vh"};
  /* Keep accordion padding in sync with accordionCollapsedHeightPx. */
  padding: ${e=>e.$accordion?"21px 16px 2px":"48px 16px 64px"};
  background: ${e=>e.$transparent?"transparent":"var(--surface-bg)"};
  color: var(--surface-fg);
  opacity: ${e=>+!e.$contentHidden};
  transition: opacity 250ms ease;
  display: flex;
  flex-direction: column;
  & > * { flex-shrink: 0; }
  pointer-events: ${e=>e.$transparent?"none":"auto"};
  ${e=>e.$accordion&&!e.$accordionOpen?"cursor: pointer;":""}
  ${e=>e.$accordion?t.m`
          border-top: none;
          position: relative;
          /* Keep header text unselectable without relying on child order or selection inheritance. */
          & > [data-accordion-header],
          & > [data-accordion-header] * {
            -webkit-user-select: none;
            user-select: none;
          }
          &::before {
            content: '';
            position: absolute;
            top: ${13}px;
            left: 16px;
            right: 16px;
            height: 1px;
            background: ${e.$darkMode?"rgba(247, 247, 239, 0.35)":"rgba(33, 29, 24, 0.52)"};
            pointer-events: none;
          }
        `:""}
  ${e=>e.$accordion&&!e.$accordionOpen?t.m`
          transition: opacity 250ms ease,
            background 500ms ease, color 500ms ease;
          /* No hover while the list is moving (see data-accordion-hover-off in HomeContentSections): rows slide under a still
             pointer and would flash. The clicked row ($accordionActive) holds the hover look until it opens. Touch gets no
             hover at all: a tap leaves :hover stuck on the row it landed on. */
          ${e.$accordionActive?eO:t.m`
                @media (hover: hover) and (pointer: fine) {
                  :not([data-accordion-hover-off]) > &:hover { ${eO} }
                }
              `}
        `:""}
  ${e=>e.$accordion&&e.$accordionOpen?t.m`
          @media (hover: hover) and (pointer: fine) {
            &:hover { background: var(--surface-bg); color: var(--surface-fg); }
          }
          /* An open section takes its own theme, which inverts the dark-authored rows. The topline's resting colour is the
             collapsed row's, so on that fill it vanished; follow the open theme's rule, exactly as hover does. Same line,
             same inset — only the colour tracks the fill. */
          &::before { background: var(--surface-rule); }
        `:""}
  ${e=>e.$accordionLast&&!e.$accordionOpen?t.m`
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 16px;
      right: 16px;
      height: 1px;
      background: ${e.$darkMode?"rgba(247, 247, 239, 0.35)":"rgba(33, 29, 24, 0.52)"};
      pointer-events: none;
    }
  `:""}
`,eR=t.U.div.withConfig({displayName:"HomeContentSectionStyles__BooksStickyHeader",componentId:"sc-c2abd6b8-9"})`
  position: sticky;
  top: ${40}px;
  /* A sticky element releases when its own bottom edge reaches its containing block's bottom, so its HEIGHT is what sets
     the release point: every extra vh of padding slides the text away one vh of scroll sooner. 110vh = 80 + 30 for a
     further 30vh earlier. (The previous note here read "80vh → 50vh sooner", which does not match that 1:1 relationship —
     if this lands short of 30vh, that discrepancy is why, and the term wants scaling rather than adding.) */
  padding-bottom: calc(60px + 110vh);
`;t.U.div.withConfig({displayName:"HomeContentSectionStyles__ArtifactsStickyHeader",componentId:"sc-c2abd6b8-10"})`
  position: sticky;
  top: ${40}px;
  padding-bottom: 130vh;
`,t.U.div.withConfig({displayName:"HomeContentSectionStyles__ContentSectionRule",componentId:"sc-c2abd6b8-11"})`
  border-top: 1px solid var(--surface-rule);
  margin: 0 0 6px;
`;let eL=t.U.h2.withConfig({displayName:"HomeContentSectionStyles__SectionBigTitle",componentId:"sc-c2abd6b8-12"})`
  margin: 18px 0 14px;
  font-family: ${e$};
  font-size: ${"clamp(64px, 12vw, 137.5px)"};
  font-weight: 300;
  line-height: 100%;
  letter-spacing: -0.03em;
  color: var(--surface-fg);
`,eW=t.q`
  from { opacity: 0; transform: translateX(calc(36px * var(--film-slide-dir, 1))); }
  to { opacity: 1; transform: translateX(0); }
`,eq=t.q`
  from { opacity: 1; transform: translateX(0); }
  to { opacity: 0; transform: translateX(calc(-36px * var(--film-slide-dir, 1))); }
`,ej=t.U.div.withConfig({displayName:"HomeContentSectionStyles__FilmCard",componentId:"sc-c2abd6b8-13"})`
  margin-top: 16px;
  @media (max-width: 899px) {
    margin-top: 10px;
  }
  animation: ${eW} 380ms cubic-bezier(0.22, 1, 0.36, 1) both;
`,eG=t.U.div.withConfig({displayName:"HomeContentSectionStyles__FilmDetailsIndent",componentId:"sc-c2abd6b8-14"})`
  padding-left: 0;
`,eV=t.U.span.withConfig({displayName:"HomeContentSectionStyles__PlayTriangle",componentId:"sc-c2abd6b8-15"})`
  flex: 0 0 auto;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 9px 0 9px 15px;
  border-color: transparent transparent transparent var(--surface-fg);
`,eK=t.U.div.withConfig({displayName:"HomeContentSectionStyles__FilmTextViewport",componentId:"sc-c2abd6b8-16"})`
  position: relative;
  overflow: hidden;
  border-top: 1px solid var(--surface-rule);
  padding-top: 8px;
  min-height: 120px;
`,eX=t.U.div.withConfig({displayName:"HomeContentSectionStyles__FilmTextLayer",componentId:"sc-c2abd6b8-17"})`
  ${e=>"out"===e.$mode?t.m`
          position: absolute;
          top: 8px;
          left: 0;
          right: 0;
          pointer-events: none;
        `:t.m``}
  animation: ${e=>"in"===e.$mode?eW:eq} 380ms
    cubic-bezier(0.22, 1, 0.36, 1) both;
  ${e=>!1===e.$animate?"animation: none;":""}
`,eY=t.U.div.withConfig({displayName:"HomeContentSectionStyles__FilmColumns",componentId:"sc-c2abd6b8-18"})`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;

  /* The "+ More info +" pill is the 3rd child. On mobile it sits flush LEFT under the meta, in line with the copy, rather
     than stretching full-width; desktop moves it to the END of the right 1fr track (below). */
  & > button {
    justify-self: start;
  }
  @media (max-width: 899px) {
    gap: 22px;
    /* A touch more air between the runtime / release-date row and the pill than the pill's own 8px gives (Nick, 2026-11-13). */
    & > button {
      margin-top: 16px;
    }
  }

  /* 3-track grid: the title lands in the left 1fr, the description block (2nd child) in the centered middle track,
     and the right 1fr holds the More-info pill — all baseline-aligned with the title so they read as one top row. */
  @media (min-width: 900px) {
    grid-template-columns: 1fr minmax(0, 562px) 1fr;
    gap: 64px;
    align-items: baseline; /* title (col 1), description's first line (col 2) and pill (col 3) share a baseline */
    & > button {
      justify-self: end;
      margin-top: 6px;
      /* Flush to the section's right padding, mirroring the copy's flush left edge. It was 42px — the transport row's 16px gap
         plus the fullscreen button's 4px margin and 22px width — which aligned the pill with the end of the timeline track.
         That track is gone; see FilmDetailsIndent, which lost its matching left inset at the same time. */
      margin-right: 0;
    }
  }
`,eQ=t.U.h3.withConfig({displayName:"HomeContentSectionStyles__FilmTitle",componentId:"sc-c2abd6b8-19"})`
  margin: 0 0 6px;
  font-family: ${ek};
  font-weight: 400;
  font-size: 30px;
  line-height: 110%;
  color: var(--surface-fg);
  @media (max-width: 899px) {
    font-size: 26px;
    line-height: 100%;
  }
`,eJ=t.U.div.withConfig({displayName:"HomeContentSectionStyles__FilmByline",componentId:"sc-c2abd6b8-20"})`
  font-family: ${ek};
  font-size: 16px;
  color: var(--surface-fg);

  /* The leading "by" is 4px smaller than the byline and italic. */
  em {
    font-style: italic;
    font-size: 12px;
  }

  span {
    font-family: ${ey};
    text-transform: uppercase;
    font-size: 13px;
    letter-spacing: -0.02em;
  }
`,eZ=t.U.button.withConfig({displayName:"HomeContentSectionStyles__MoreInfoPill",componentId:"sc-c2abd6b8-21"})`
  margin-top: 8px;
  /* Heavier top padding: the label carries its own lift (ButtonLabel), and with a lighter top as well the caps sat 2px
     and the x-height 0.75px above the pill's center, so the label read high (Nick, 2026-11-13; measured on his 2x
     screenshot). 12/10 moves it down 1.5px: caps 0.5px above, x-height 0.75px below. Same 42px height as before. */
  padding: 12px 26px 10px;
  border-radius: 999px;
  border: 1px solid var(--surface-fg);
  background: transparent;
  color: var(--surface-fg);
  font-family: ${ek};
  font-size: 16px;
  cursor: pointer;
  /* Inverted-fill hover, matching the book-detail "Look inside" button. */
  transition: ${(0,l.B)(["background","color"],200,"ease")};

  /* A smaller pill on a phone (31px tall). The padding leans the OTHER way here: at 13px the label's own lift (ButtonLabel)
     already carries it, and with the lighter top as well the caps sat 1.6px and the x-height 0.5px above the pill's centre,
     so the label read high (Nick, 2026-11-13). 8/7 puts the caps 0.6px above and the x-height 0.5px below. */
  @media (max-width: 899px) {
    margin-top: 4px;
    padding: 8px 18px 7px;
    font-size: 13px;
  }

  &:hover {
    background: var(--surface-fg);
    color: var(--surface-bg);

    &::selection {
      background: var(--surface-bg);
      color: var(--surface-fg);
    }
  }
`,e0=t.U.p.withConfig({displayName:"HomeContentSectionStyles__FilmBody",componentId:"sc-c2abd6b8-22"})`
  margin: 0 0 24px;
  font-family: ${ek};
  font-size: 14px;
  line-height: 150%;
  color: var(--surface-fg);
  white-space: pre-line; /* the copy uses a blank line between paragraphs */
  @media (max-width: 899px) {
    margin-bottom: 18px;
    font-size: 13px;
    line-height: 120%;
  }
`,e1=t.U.div.withConfig({displayName:"HomeContentSectionStyles__FilmMeta",componentId:"sc-c2abd6b8-23"})`
  display: flex;
  flex-wrap: wrap;
  gap: 28px;
  font-family: ${ey};
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  color: var(--surface-fg);

  b {
    font-weight: 700;
  }

  /* Mobile: one row, small — the labels in the paragraph font, the bracketed values in mono. */
  @media (max-width: 899px) {
    gap: 6px 24px;
    font-size: 11px;
    b {
      font-family: ${ek};
    }
  }
`,e2=t.U.div.withConfig({displayName:"HomeContentSectionStyles__PodcastFeature",componentId:"sc-c2abd6b8-24"})`
  /* Pulled 12px up under "Podcasts:", matching the tightened Films/Websites description gap (see SectionDescription's use). */
  margin-top: -12px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;

  @media (min-width: 900px) {
    grid-template-columns: minmax(0, 205px) minmax(0, 1fr);
    gap: 36px;
    /* Align the two columns by their FIRST baseline, so the description paragraph's first line sits on the same
       baseline as "Beneath the Surface" (the show name) rather than top-aligned (different font sizes). */
    align-items: baseline;
  }
`,e8=t.U.div.withConfig({displayName:"HomeContentSectionStyles__PodcastEpisodeList",componentId:"sc-c2abd6b8-25"})`
  margin-top: 84px;

  @media (max-width: 899px) {
    margin-top: 40px;
  }
`,e5=t.U.div.withConfig({displayName:"HomeContentSectionStyles__PodcastShowName",componentId:"sc-c2abd6b8-26"})`
  font-family: ${e$};
  font-style: normal;
  font-weight: 500;
  font-size: 24px;
  line-height: 112%;
  letter-spacing: -0.03em;
  color: var(--surface-fg);
  /* Nudge the serif cap-top down to line up with the first line of the body copy to its right (which has more
   * line-height leading), so the two columns read as top-aligned. */
  padding-top: 4px;
`,e4=t.U.p.withConfig({displayName:"HomeContentSectionStyles__PodcastDescription",componentId:"sc-c2abd6b8-27"})`
  margin: 0;
  padding: 0;
  /* Full width on mobile; constrained to the ~40% text column on desktop. */
  max-width: 100%;
  @media (min-width: 900px) {
    max-width: calc(40vw - 50px);
  }
  font-family: ${ek};
  font-style: normal;
  font-weight: 400;
  font-size: 17px;
  line-height: 112%;
  letter-spacing: -0.03em;
  color: var(--surface-fg);
  /* Mobile: match the Films/Websites top paragraph (SectionDescription → DetailBodyText at 17px). */
  @media (max-width: 899px) {
    line-height: 150%;
    letter-spacing: normal;
    text-wrap: pretty;
  }
`,e6=t.U.button.withConfig({displayName:"HomeContentSectionStyles__PodcastPlayRow",componentId:"sc-c2abd6b8-28"})`
  margin-top: 18px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--surface-fg);
  font-family: ${ey};
  font-size: 13px;
  text-transform: lowercase;
  letter-spacing: 0.02em;
  cursor: pointer;
  text-decoration: none; /* also rendered as an <a> to the show page (see PodcastSection) */
`;t.U.div.withConfig({displayName:"HomeContentSectionStyles__EpisodesLabel",componentId:"sc-c2abd6b8-29"})`
  margin: 84px 0 0;
  font-family: ${ey};
  font-size: 10px;
  font-weight: 400;
  line-height: 150%;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  color: var(--surface-fg);
  padding-bottom: 6px;
`;let e9=t.U.div.withConfig({displayName:"HomeContentSectionStyles__EpisodeRow",componentId:"sc-c2abd6b8-30"})`
  /* Selected OR hovered → the same INVERTED band: theme fg becomes the band, theme bg becomes the text. Driven by
   * the --surface-* vars, so the inversion follows light AND dark mode (dark: light band, dark text). */
  --row-bg: ${e=>e.$active||e.$hovered?"var(--surface-fg)":"var(--surface-bg)"};
  /* Foreground (number, title, and the number|title column divider) flips to the surface bg over the inverted
   * band, so text + divider invert together; otherwise it's the normal theme foreground. */
  --row-fg: ${e=>e.$active||e.$hovered?"var(--surface-bg)":"var(--surface-fg)"};
  position: relative;
  display: grid;
  grid-template-columns: 360px 1fr; /* fixed number column; title fills the rest */

  @media (max-width: 899px) {
    grid-template-columns: 50px 1fr;
  }
  align-items: start;
  /* Dashed rules stay at the CONTENT width; only the hover fill overhangs into the gutter (see ::before), so the
   * highlight sits outside the rules above/below — same technique as the website list. */
  border-bottom: 1px dashed var(--surface-fg);
  /* First row also draws the list's OPENING rule, so the list is closed top and bottom. It rides with the row (not the
   * list container) so it fades in on the same stagger beat as the row it belongs to. */
  ${e=>e.$first?"border-top: 1px dashed var(--surface-fg);":""}
  cursor: pointer;
  /* Rows with an episode link render as <a> (see PodcastEpisodeRow): keep the row's own type + row-fg colors. */
  text-decoration: none;
  color: inherit;
  /* Animate the highlight COLORS (registered @property in GlobalFontsAndProperties.css), not the fill's background — so the row
   * fill, the number/title text, and the title-cell abyss gradients all fade in sync on hover/select. */
  transition: --row-bg 150ms ease, --row-fg 150ms ease;

  /* Hover highlight fill: inset 8px from the dashed lines above/below, and overhanging 8px past the row on each
   * side (into the gutter) so it sits OUTSIDE the rules. Reads the animated --row-bg (no own transition — the
   * property animation above drives the fade). */
  &::before {
    content: '';
    position: absolute;
    left: -8px;
    right: -8px;
    top: 8px;
    bottom: 8px;
    background: var(--row-bg);
    z-index: 0;
  }
`,e3=t.U.div.withConfig({displayName:"HomeContentSectionStyles__EpisodeNumber",componentId:"sc-c2abd6b8-31"})`
  position: relative;
  z-index: 1;
  top: -9px; /* nudge the number up 9px */
  align-self: stretch; /* same height as the tall title cell, so the dashed column divider spans the full row */
  height: 100%;
  font-family: ${ey};
  font-style: normal;
  font-weight: 400;
  font-size: 12.8px;
  line-height: 112%;
  letter-spacing: -0.08em;
  text-transform: uppercase;
  padding: 32px 10vw 32px 0; /* 32px top/bottom; 10vw gap between the number and the column separator */
  color: var(--row-fg); /* theme fg; inverts to the light surface tone when the row is selected (black band) */
  white-space: nowrap; /* keep the episode number on one line */

  @media (max-width: 899px) {
    padding: 16px 0 16px 0;
    font-size: 10.4px;
  }

  .episode-label { display: inline; }
  @media (max-width: 899px) {
    .episode-label { display: none; }
  }
`,e7=t.U.div.withConfig({displayName:"HomeContentSectionStyles__EpisodeTitleCell",componentId:"sc-c2abd6b8-32"})`
  position: relative;
  z-index: 1;
  overflow: hidden;
  padding: 12px 0 12px 24px;

  @media (max-width: 899px) {
    padding: 10px 0 10px 12px;
  }

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 8px;
    bottom: 8px;
    width: 40px;
    z-index: 2; /* in front of the (z 0) title text, behind the row borders */
    pointer-events: none;

    /* Narrower fades on mobile: the title cell is much tighter there, so a 40px abyss on each side ate most of it. */
    @media (max-width: 899px) {
      width: 20px;
    }
  }
  &::before {
    left: 0;
    background: linear-gradient(to right, var(--row-bg), transparent);
    border-left: 1px dashed var(--row-fg); /* inverts with the text when the row is selected */
  }
  &::after {
    right: 0;
    background: linear-gradient(to left, var(--row-bg), transparent);
  }
`,te=t.q`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`,tt=t.U.div.withConfig({displayName:"HomeContentSectionStyles__EpisodeTitleText",componentId:"sc-c2abd6b8-33"})`
  display: flex;
  width: max-content;
  font-family: ${e$};
  /* Same face for both states, just switched italic (selected OR hovered — hover matches selected) / regular. */
  font-style: ${e=>e.$reveal?"italic":"normal"};
  font-weight: 300;
  font-size: 100.7112px;
  line-height: 112%;
  letter-spacing: -0.03em;

  @media (max-width: 899px) {
    font-size: 30.8px;
  }
  color: var(--row-fg); /* theme fg; inverts to the light surface tone when the row is selected (black band) */
  white-space: nowrap;
  will-change: transform;

  /* Each copy carries the trailing gap so both copies are identical → a -50% shift == exactly one copy. */
  & > span {
    position: relative; /* anchors the asterisk separator inside this copy's trailing gap */
    flex: 0 0 auto;
    padding-right: ${64}px;
  }

  ${e=>e.$marquee?t.m`
          /* Duration (constant px/sec) is set inline per-row via --marquee-dur from the measured title width. */
          animation: ${te} var(--marquee-dur, 8s) linear infinite;
        `:t.m`
          transform: translateX(0);
          transition: transform 0.4s ease;
        `}
`,ti=t.q`
  from { transform: translate(50%, -50%) rotate(0deg); }
  to { transform: translate(50%, -50%) rotate(-360deg); }
`,to=t.U.svg.withConfig({displayName:"HomeContentSectionStyles__EpisodeMarqueeStar",componentId:"sc-c2abd6b8-34"})`
  position: absolute;
  top: 50%;
  right: ${24}px;
  transform: translate(50%, -50%);
  width: 0.48em;
  height: 0.48em;
  flex: 0 0 auto;
  overflow: visible;
  fill: currentColor;
  pointer-events: none;
  /* Only rendered while the row marquees, so this can run unconditionally. */
  animation: ${ti} 4s linear infinite;
`,ta=t.U.div.withConfig({displayName:"HomeContentSectionStyles__CarouselViewport",componentId:"sc-c2abd6b8-35"})`
  position: relative;
  width: 100vw;
  margin-left: calc(-50vw + 50%);
  overflow: hidden;
  margin-top: ${e=>e.$mtPx??18}px; /* gap below the section paragraph (was 48); Films doubles it */
  ${e=>void 0!==e.$mtMobilePx&&t.m`
    @media (max-width: 899px) {
      margin-top: ${e.$mtMobilePx}px;
    }
  `}
  margin-bottom: ${e=>e.$mbPx??48}px;
  touch-action: pan-y pinch-zoom;
  user-select: none;
  -webkit-user-select: none;
  cursor: grab;
  ${e=>e.$dragging&&"&, & * { cursor: grabbing; }"}
`,tn=t.U.div.withConfig({displayName:"HomeContentSectionStyles__CarouselTrack",componentId:"sc-c2abd6b8-36"})`
  position: relative;
  display: flex;
  flex-direction: row;
  gap: 16px;
  padding: 0 16px; /* 16px between the edge items and the viewport edge */
  transition: transform 560ms cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
`,ts=t.U.div.withConfig({displayName:"HomeContentSectionStyles__CarouselCard",componentId:"sc-c2abd6b8-37"})`
  flex: 0 0 auto;
  width: ${e=>e.$wVw}vw;
  display: flex;
  flex-direction: column;
  cursor: ${e=>e.$active?"inherit":"pointer"};

  /* Peeking (inactive) cards dim slightly so the active card reads as the focus. */
  img,
  video {
    opacity: ${e=>e.$active?1:.55};
    transition: opacity 560ms ease;
  }
`,tr=t.U.div.withConfig({displayName:"HomeContentSectionStyles__CarouselCardImage",componentId:"sc-c2abd6b8-38"})`
  display: block;
  position: relative; /* containing block for Films' FilmCardVideo, which overlays the still */
  width: 100%;
  /* Fixed height (not aspect-ratio) so every card is the SAME height even though the first/last cards are wider —
   * = the (shrunk) middle 67.2vw card's 16:9 height; wider cards just cover-crop. */
  height: calc(67.2vw * 9 / 16);
  /* Films on mobile: square cards, but at a FIXED height (the middle 67.2vw card's width) like the 16:9 rule above —
   * a per-card aspect-ratio made the wider first/last cards taller than the middle ones. Wider cards cover-crop. */
  ${e=>e.$squareOnMobile&&t.m`
    @media (max-width: 899px) {
      height: 67.2vw;
    }
  `}
  overflow: hidden;
  border-radius: 8px;
  /* Back the media area with the PAGE bg (not the element's default black) so while a video is still decoding /
   * an image fading in, the empty area matches the page instead of flashing dark behind the fade. */
  background: var(--surface-bg);
  /* Renders as an <a> for Websites (links to the site) — subtle hover to signal it's clickable. */
  transition: opacity 200ms ease;
  &[href]:hover {
    opacity: 0.85;
    cursor: pointer;
  }

  img,
  video {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    background: var(--surface-bg); /* <video> paints opaque black before its first frame — override to page bg */
  }
`,tl=t.U.video.withConfig({displayName:"HomeContentSectionStyles__FilmCardVideo",componentId:"sc-c2abd6b8-39"})`
  /* Doubled selector on purpose: CarouselCardImage's own \`img, video\` rule is a descendant selector, so it would
     otherwise outrank this component's class and force the video visible before it has a single frame to show. */
  && {
    position: absolute;
    inset: 0;
    /* Hidden until a frame is decoded, then at the layer's dim level (FilmMaskLayer's \`--film-dim\`: a neighbour's
       0.55, 1 while active, hovered or playing). */
    opacity: ${e=>e.$visible?"var(--film-dim, 1)":0};
    transition: opacity ${260}ms ease;
  }
`,td=t.U.div.withConfig({displayName:"HomeContentSectionStyles__ArtifactRowsViewport",componentId:"sc-c2abd6b8-40"})`
  position: relative;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
  &:active { cursor: grabbing; }
  width: 100vw;
  margin-left: calc(-50vw + 50%);
  overflow: hidden;
  margin-top: 3px;
  margin-bottom: 0;
  display: flex;
  flex-direction: column;
  gap: 40px; /* between the two rows */
`,tc=t.U.div.withConfig({displayName:"HomeContentSectionStyles__ArtifactRow",componentId:"sc-c2abd6b8-41"})`
  display: flex;
  flex-direction: row;
  align-items: flex-end; /* bottom-align so the shrunk hats sit flush with the taller items */
  gap: 38px; /* +30px between artifacts */
  padding: 0 10vw 0 30vw; /* extra LEFT room (30vw) so the first hat's bill is fully in view before the row pans off; 10vw right */
  width: max-content;
  will-change: transform;
  height: calc(${e=>3*e.$vw}vw + ${-20}vh);

  @media (min-width: 900px) {
    height: calc(${e=>e.$vw}vw + ${-20}vh);
  }
`;t.U.div.withConfig({displayName:"HomeContentSectionStyles__ArtifactItem",componentId:"sc-c2abd6b8-42"})`
  flex: 0 0 auto;
  height: ${e=>e.$shrink?"22.05vw":"31.5vw"}; /* base +40%; $shrink = 30% smaller (hats) */

  img {
    display: block;
    height: 100%;
    width: auto;
    cursor: pointer; /* clickable → opens the artifact detail overlay */
    transition: opacity 0.2s ease;
  }
  img:hover {
    opacity: 0.9;
  }
`;let th=t.U.div.withConfig({displayName:"HomeContentSectionStyles__CarouselCaption",componentId:"sc-c2abd6b8-43"})`
  display: flex;
  align-items: center;
  justify-content: space-between; /* name left, ↗ arrow pushed to the right */
  width: 100%;
  gap: 8px;
  margin-top: 12px;
  padding: 0 4px; /* 4px inset left/right */
  box-sizing: border-box;
  font-family: ${ek};
  font-size: 18px;
  line-height: 120%;
  color: var(--surface-fg);
  text-decoration: none; /* also renders as an <a> (Websites link) — keep it looking like the caption */
  cursor: pointer;
  /* Hover like the book-detail format links: color/opacity shift + the arrow nudges. */
  transition: opacity 200ms ease, ${(0,l.B)(["color"],200,"ease")};

  .visit {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: transform 200ms ease;
  }

  &:hover {
    opacity: 0.6;
  }
  &:hover .visit {
    transform: translateX(4px);
  }

  svg {
    flex: 0 0 auto;
    width: 14px;
    height: 14px;
  }
`,tp=t.U.div.withConfig({displayName:"HomeContentSectionStyles__WebsitesLayout",componentId:"sc-c2abd6b8-44"})`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  margin-top: 60px; /* doubled from 30px: the gap below the section paragraph */
  padding-bottom: 20px;
  align-items: start;

  @media (max-width: 899px) {
    /* Still the clip that keeps the video strips off the page's horizontal axis, but pushed one row-overhang outward: the
       negative margin and equal padding move the padding box (which is what \`overflow\` clips to) 5px past the text column
       on each side while leaving the content box — and therefore every baseline in here — exactly where it was. Without
       this, WebsiteList's 5px overhang would simply be cut off one level up.

       \`max-width: none\` is load-bearing, not cleanup: at \`100%\` the cap applies to the border box, so it swallowed the
       10px the padding needs and the block came out its original width shifted 5px LEFT of the section baseline instead of
       10px wider around it. Auto width against the negative margins gives the right box without a cap. */
    max-width: none;
    /* 36px, matching the Films carousel's distance below its paragraph (the paragraph's 14px margin collapses into it). */
    margin-top: 36px;
    margin-inline: -5px;
    padding-inline: 5px;
    overflow: hidden;
    > :first-child { order: 2; }
    > :nth-child(2) { order: 1; }
  }

  @media (min-width: 900px) {
    grid-template-columns: 4fr 14fr;
    gap: 32px;
  }
`,tm=t.U.div.withConfig({displayName:"HomeContentSectionStyles__WebsiteList",componentId:"sc-c2abd6b8-45"})`
  /**
   * How far the rows and the scanner plates hang past the dashed rules, per side. Everything that has to agree on that
   * edge derives from this one value — the row's negative margin and matching extra width, the inset of its dashed
   * ::before, the plate's left/right, and the corner marker — so the mobile override below is a single number rather
   * than six that have to be kept in step.
   */
  --website-overhang: 8px;
  --surface-fg: #f7f7ef;
  --surface-rule: rgba(247, 247, 239, 0.52);
  /* The plate's own border is painted ON TOP of the inverted backdrop, so it is NOT inverted with it — against the white
     box a light rule would disappear. This is the inverse of --surface-rule above, and the two must stay paired. */
  --website-plate-rule: rgba(33, 29, 24, 0.52);
  display: flex;
  flex-direction: column;
  align-self: stretch;
  height: 100%;
  position: relative;
  background: var(--surface-bg);
  border-bottom: 1px dashed var(--surface-rule);

  @media (max-width: 899px) {
    /* 5px per side rather than 8. Deliberately NOT clipped here any more: the old \`overflow: hidden\` cut the overhang off
       flush with the column, which is what lost the plate's overhang AND sliced the corner marker in half on mobile. The
       5px is contained by WebsitesLayout instead, whose mobile clip now sits 5px further out. */
    --website-overhang: 5px;
    overflow: visible;
    /* Content-driven row heights. The rows divide this box by \`100% / n\`, so a stretched list is what made each row
       hundreds of px tall on mobile with the title and label flung to opposite ends. Auto height makes 1/n of the list
       exactly one row's content, which is also what keeps the absolutely-positioned scanner (also \`100% / n\`, translated
       by \`i * 100%\` of itself) landing dead-on a row without measuring anything. */
    height: auto;
  }
`,tg=t.m`
  position: absolute;
  left: calc(-1 * var(--website-overhang));
  right: calc(-1 * var(--website-overhang));
  top: 0;
  height: calc(100% / ${e=>e.$n});
  pointer-events: none; /* the rows underneath keep their hover/click */
  /* Positioned instantly — the MOTION is the plate's, not the box's (see each overlay below). */
  transform: translateY(${e=>100*e.$i}%);
`,tf=t.m`
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 4px;
  bottom: 4px;
  border: 1px solid var(--website-plate-rule, var(--surface-rule));
  backdrop-filter: invert(1);
  -webkit-backdrop-filter: invert(1);
`,tu=t.q`
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
`,tb=t.q`
  from { transform: scaleY(1); }
  to { transform: scaleY(0); }
`,tw=t.U.div.withConfig({displayName:"HomeContentSectionStyles__WebsiteScanner",componentId:"sc-c2abd6b8-46"})`
  ${tg}
  z-index: 5; /* above the rows' own positioned bits (the marker is z-index 2) so the whole row inverts, not part */

  &::after {
    ${tf}
    ${e=>e.$exiting?t.m`
            transform-origin: ${e.$down?"50% 100%":"50% 0%"};
            animation: ${tb} ${180}ms ${eS} both;
          `:t.m``}
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
    }
  }
`,tx="cubic-bezier(0, 1, 0.2, 1)",tv=t.U.div.withConfig({displayName:"HomeContentSectionStyles__WebsiteHoverScanner",componentId:"sc-c2abd6b8-47"})`
  ${tg}
  z-index: 4; /* below the selected overlay, above the row content */

  &::after {
    ${tf}
    /* The crossed edge is the anchor: entering across the top opens downward out of the plate's top edge, and leaving
       across the top closes back up into it. */
    transform-origin: ${e=>e.$above?"50% 0%":"50% 100%"};
    ${e=>"activate"===e.$mode?t.m`
            animation: ${tu} ${540}ms ${tx} both;
          `:"in"===e.$mode?t.m`
            animation: ${tu} ${180}ms ${tx} ${100}ms both;
          `:t.m`
            animation: ${tb} ${100}ms ${"ease-in"} both;
          `}
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
    }
  }
`,ty=t.U.button.withConfig({displayName:"HomeContentSectionStyles__WebsiteListItem",componentId:"sc-c2abd6b8-48"})`
  position: relative;
  /* Title on top, label row on the bottom; each row lifts above the selected-box fill (z-index below). */
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: left;
  box-sizing: border-box;
  /* Each item exactly 1/n of the (definite) list height → identical heights regardless of video size. MUST stay in
   * step with WebsiteScanner's height, which is how the scan head lands on a row without measuring anything. */
  height: calc(100% / ${e=>e.$n});
  flex: 0 0 calc(100% / ${e=>e.$n});
  min-height: 0;
  /* Mobile: the list is auto-height (see WebsiteList), so the row is its own content — title, a fixed 24px, label. That
   * fixed gap is the point: with \`space-between\` against a stretched box the two ends drifted apart by however much
   * slack the row had, which is what left a chasm between the title and its label. \`flex-start\` + \`gap\` pins it. */
  @media (max-width: 899px) {
    height: auto;
    flex: 0 0 auto;
    justify-content: flex-start;
    gap: 24px;
  }
  /* The whole item (and its selected/hover box) is shifted left by one \`--website-overhang\` via the negative margin and
   * widened by two, so it also overhangs the right rule — the box hangs into the gutter on both sides while the text
   * lands back on the baseline (0). The rules themselves stay put (see ::before / list). The right padding is the
   * overhang plus 10px, which is the clearance the corner marker sits in. */
  margin-left: calc(-1 * var(--website-overhang));
  width: calc(100% + 2 * var(--website-overhang));
  padding: 8px calc(var(--website-overhang) + 10px) 7px var(--website-overhang);
  border: 0;
  border-radius: 0;
  /* Opaque WHITE, not transparent. The scanner inverts its backdrop, so what the row sits on decides the plate's colour;
     letting the section show through made that colour a function of the page theme (see WebsiteList). */
  background: var(--surface-bg);
  color: var(--surface-fg);
  /* A click selects the row; a double-click opens that site in a new tab. */
  cursor: pointer;
  transition: ${(0,l.B)(["color"],200,"ease")};

  /* Dashed top rule for every item. Inset by one \`--website-overhang\` on each side from the (over-hanging) box so it spans
   * the baseline 0…right-edge — i.e. the separators do NOT move when the item shifts/widens, and they stay on the baseline
   * even where the overhang changes. (List draws the closing bottom rule.) */
  &::before {
    content: '';
    position: absolute;
    left: var(--website-overhang);
    right: var(--website-overhang);
    top: 0;
    border-top: 1px dashed var(--surface-rule);
    z-index: 0;
  }

  /* No colour flip when active: the selected row is drawn by WebsiteScanner sliding over it, which inverts the row (and
   * the rules and the marker) in place. Two treatments would double up. */
`,t$=t.U.span.withConfig({displayName:"HomeContentSectionStyles__WebsiteItemMarker",componentId:"sc-c2abd6b8-49"})`
  position: absolute;
  /* Raised to match the row's bottom padding, and held one px PAST the dashed rule's right end — \`overhang - 1\` measured
   * from the over-hanging box's edge. Derived from the var rather than hard-coded so the marker keeps that same
   * relationship to the rule on mobile, where the overhang is 5px; at a literal 7px it landed outside the narrower
   * mobile box and got sliced by the column edge. */
  right: calc(var(--website-overhang) - 1px);
  bottom: 7px;
  display: block;
  line-height: 0;
  z-index: 2;
  color: var(--surface-fg);

  svg {
    display: block;
  }
  rect {
    fill: ${e=>e.$active?"currentColor":"var(--surface-bg)"};
    stroke: currentColor;
  }
`,tk=t.U.div.withConfig({displayName:"HomeContentSectionStyles__WebsiteItemLabelRow",componentId:"sc-c2abd6b8-50"})`
  position: relative;
  z-index: 1; /* above the selected-box fill */
  display: flex;
  align-items: center;
  gap: 12px;
`,tS=t.U.span.withConfig({displayName:"HomeContentSectionStyles__WebsiteItemLabel",componentId:"sc-c2abd6b8-51"})`
  font-family: ${ey};
  font-style: normal;
  font-weight: 400;
  font-size: 12px;
  line-height: 112%;
  text-align: right;
  text-transform: uppercase;
  letter-spacing: -0.03em;
  color: inherit;

  /* 20% down on mobile. */
  @media (max-width: 899px) {
    font-size: 9.6px;
  }
`,tC=t.U.span.withConfig({displayName:"HomeContentSectionStyles__WebsiteItemTitle",componentId:"sc-c2abd6b8-52"})`
  position: relative;
  z-index: 1; /* above the selected-box fill */
  display: block;
  align-self: stretch;
  font-family: ${ek};
  font-style: normal;
  font-weight: 400;
  font-size: 24px;
  line-height: 112%;
  letter-spacing: -0.03em;
  color: inherit;

  /* 10% down on mobile. */
  @media (max-width: 899px) {
    font-size: 21.6px;
  }
`,t_=t.U.div.withConfig({displayName:"HomeContentSectionStyles__WebsiteVideoPanel",componentId:"sc-c2abd6b8-53"})`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  min-height: 320px;
  /**
   * The 320px floor has to go on mobile, and not because the panel wants to be shorter: combined with the aspect ratio it
   * gives this box an automatic MIN-WIDTH of 320 * 16/9 = 569px. Below that the grid's \`1fr\` column cannot shrink past
   * 569px either, so the whole websites block — list included — overflowed its container by ~24px and WebsitesLayout's
   * clip cut the right end off every row: the corner markers and the scanner's right overhang were being sliced off there,
   * not by anything in the rows themselves. Zeroing the floor lets the column collapse to the column width.
   */
  @media (max-width: 899px) {
    min-height: 0;
    /* Taller window, same video: more painting above and below it (see MOBILE_WINDOW_H). */
    aspect-ratio: 1 / ${eC+4*(9/16-eC)};
  }
  overflow: hidden; /* clips the wipe layers, which overhang by 1px and zoom past the window mid-wipe */
  /* Rounds the paintings: one radius on the window rounds whichever is showing, matching the 8px on the video frame. */
  border-radius: 8px;
  cursor: pointer;
  background-color: var(--surface-bg);
  transition: opacity 200ms ease;

  &:hover {
    opacity: 0.9;
  }

  /* An opening section holds the video back until its row activates (WebsitesShowcase). !important because a wipe in
     between writes the frame's clip inline. */
  &[data-video-held] [data-film-frame] {
    clip-path: inset(0px 0px 100% 0px) !important;
  }
`,tI=t.U.div.withConfig({displayName:"HomeContentSectionStyles__WebsiteBackdrop",componentId:"sc-c2abd6b8-54"})`
  position: absolute;
  inset: 0;
  background-color: var(--surface-bg);
  background-image: ${e=>e.$load?`url('${e.$src}')`:"none"};
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
`,tN=t.U.div.withConfig({displayName:"HomeContentSectionStyles__WebsiteFilmFrame",componentId:"sc-c2abd6b8-55"})`
  position: absolute;
  border-radius: 8px;
  overflow: hidden;
  background-color: var(--surface-bg);
  background-image: ${e=>e.$load?`url('${e.$src}')`:"none"};
  /**
   * Same 5px, same reason as the video below: these stills are frames FROM those videos, so they carry the identical
   * green right-hand edge (measured: the last 3 columns of pca_full.jpg and scalingera.jpg). Without this the artifact
   * still shows in exactly the same place - on every frame not visited yet, and on visited ones until the video decodes.
   *
   * This replaces background-size cover, which cannot be asked for "cover, then 5px wider". Scaling by width with auto
   * height still covers every source here (they are all slightly NARROWER than this 16:9 frame, so a width-driven scale
   * over-covers vertically), and anything WIDER than the frame is cropped horizontally by cover anyway, which takes the
   * green edge with it. Anchored left so the whole overflow is on the right, where the artifact is; a background is
   * clipped by its own box, so this needs no overflow rule of its own.
   */
  background-size: calc(100% + 5px) auto;
  background-position: left center;

  video,
  img {
    display: block;
    /**
     * 5px WIDER than the frame, so the source files' green right-hand edge lands outside it and the frame's own
     * overflow (above) takes it off. The artifact is in the encodes, not in this layout, so the alternative would be
     * re-exporting every website video.
     *
     * Growing the box rather than nudging it left keeps the frame's LEFT edge flush; the overflow is entirely on the
     * right, which is the only side with anything to hide. object-fit cover then crops ~1.7px total off the top and
     * bottom (5 x 9/16) to keep the aspect, which is ~1.4px per edge.
     *
     * (No backticks in this comment: it sits inside a styled-components template literal, where one would end the string.)
     */
    width: calc(100% + 5px);
    height: 100%;
    object-fit: cover;
    /* Deliberately NOT opaque: an unloaded <video> paints nothing, so the frame's own still shows through until the
     * first video frame decodes. (The old panel set this to --surface-bg, which would hide the still.) */
    background: transparent;
  }
`,tP=t.q`
  from { opacity: 0; }
  to { opacity: 1; }
`,tD=t.q`
  from { opacity: 1; }
  to { opacity: 0; }
`,tT=t.U.div.withConfig({displayName:"HomeContentSectionStyles__WebsiteTextViewport",componentId:"sc-c2abd6b8-56"})`
  position: relative;
`,tU=t.U.div.withConfig({displayName:"HomeContentSectionStyles__WebsiteTextLayer",componentId:"sc-c2abd6b8-57"})`
  ${e=>"out"===e.$mode?t.m`
          position: absolute;
          inset: 0;
          pointer-events: none;
        `:t.m``}
  animation: ${e=>"in"===e.$mode?tP:tD} 300ms ${eS} both;
  ${e=>!1===e.$animate?"animation: none;":""}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,tH=t.U.div.withConfig({displayName:"HomeContentSectionStyles__WebsiteDetailsRow",componentId:"sc-c2abd6b8-58"})`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  align-items: start;
  margin-top: 0;

  /* Mobile reads body → meta → pill, the same order as the Films block. The description column dissolves into the grid
     so its pill can be reordered after the meta; the column's inline width caps only matter on desktop. Spacing comes from
     the body's own 24px margin and the meta's margin below, so it matches FilmColumns' meta-to-pill distance. */
  @media (max-width: 899px) {
    gap: 0;
    & > div:first-child {
      display: contents;
    }
    & > div:first-child > button {
      order: 2;
      justify-self: start;
    }
    & > div:last-child {
      order: 1;
      margin-bottom: 32px;
    }
  }

  @media (min-width: 900px) {
    grid-template-columns: minmax(0, 1fr) max-content;
    gap: 48px;
  }
`,tz=t.U.div.withConfig({displayName:"HomeContentSectionStyles__WebsiteMeta",componentId:"sc-c2abd6b8-59"})`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  text-align: left;
  font-family: ${ek};
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  color: var(--surface-fg);

  b {
    font-weight: 700;
  }
`,tA=t.U.div.withConfig({displayName:"HomeContentSectionStyles__FilmMaskStage",componentId:"sc-c2abd6b8-60"})`
  position: relative;
  height: calc(60vw * 9 / 16);
  @media (max-width: 899px) {
    height: calc(80vw * ${e=>e.$tallOnMobile?.9:9/16});
  }
`,tM=t.U.div.withConfig({displayName:"HomeContentSectionStyles__FilmMaskLayer",componentId:"sc-c2abd6b8-61"})`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  transform-origin: 0 0;
  cursor: pointer; /* a click plays/pauses the film (selecting it first when it is a neighbour) */
  transition:
    transform ${560}ms cubic-bezier(0.22, 1, 0.36, 1),
    clip-path ${560}ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity ${560}ms ease;
  will-change: transform, clip-path;

  > div {
    height: 100%;
  }
  /* The neighbouring films dim, as peeking cards do, until they are hovered (they play then) or playing. A variable,
     not a rule on the video: FilmCardVideo multiplies its own fade-in by it, which a plain \`&:hover video\` rule would
     outrank and force the trailer opaque before it has a frame (a flash of page background over the still). */
  --film-dim: ${e=>e.$lit?1:.55};
  @media (hover: hover) {
    &:hover {
      --film-dim: 1;
    }
  }
  img,
  video {
    opacity: var(--film-dim);
    transition: opacity ${560}ms ease;
  }
  /* Once the trailer shows (\`data-ready\`, see FilmTrailer), the still beneath it goes — in one step, after the
     trailer's fade-in has covered it — so a hover-out dims the trailer alone instead of mixing its paused frame with the
     first-frame still, which read as the still fading back in. */
  > div:has(> video[data-ready]) img {
    opacity: 0;
    transition: opacity 0s linear ${260}ms;
  }
  /* Overscan the trailers 2px on every side: some encodes (the first and third films) carry a lighter column on their
     right edge. The card's own overflow clips the extra, and cover-cropping keeps the picture otherwise unchanged. */
  video {
    width: calc(100% + 4px);
    height: calc(100% + 4px);
    margin: -2px;
  }
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;e.s(["_m",0,e_,"Yg",0,500,"Jg",0,"artifacts-sticky-header","KH",0,eP,"EG",0,eD,"Uk",0,eI,"GF",0,eE,"j",0,tc,"tn",0,td,"PE",0,"books-sticky-header","dl",0,eR,"OR",0,th,"S2",0,ts,"Y4",0,tr,"$x",0,tn,"zk",0,ta,"vL",0,eB,"D",0,to,"$P",0,e3,"$Q",0,e9,"UV",0,e7,"Rb",0,tt,"B_",0,560,"yK",0,840,"EU",0,260,"pi",0,e0,"GG",0,eJ,"Bi",0,ej,"tL",0,tl,"Dn",0,eY,"pC",0,eG,"aO",0,tM,"i5",0,tA,"qR",0,e1,"y2",0,eX,"VL",0,eK,"_D",0,eQ,"wK",0,eF,"v6",0,ez,"wj",0,eA,"XD",0,eZ,"tN",0,120,"$w",0,eV,"VX",0,e4,"kK",0,e8,"GJ",0,e2,"dA",0,e6,"od",0,e5,"$E",0,eH,"R",0,40,"lo",0,eL,"ty",0,eT,"kf",0,"cubic-bezier(0.37, 0, 0.63, 1)","k3",0,600,"PM",0,tI,"Sw",0,tH,"RC",0,tN,"$N",0,tv,"ID",0,tS,"WS",0,tk,"AI",0,t$,"EF",0,tC,"Ij",0,tm,"i6",0,ty,"qe",0,tz,"wV",0,tw,"aT",0,tU,"rm",0,tT,"HE",0,t_,"XR",0,tp,"N6",0,function(e){return 61.5+Math.max(64,Math.min(.12*e,137.5))+14+2},"js",0,(e,t)=>({background:`var(--press-boot-bg, ${e})`,opacity:+!!t,transition:`opacity ${t?s.m:120}ms ${s.J}, ${(0,l.B)(["background"])}`})],46831)}]);

//# debugId=f1486328-d560-d72a-7238-e835e7783b13