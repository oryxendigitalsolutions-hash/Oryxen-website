# Animation and Interaction Audit

**Scope:** runtime code reachable from `src/main.tsx` -> `src/App.tsx`, plus a separately labeled loose file under `public/`. Source review only; no application files were changed.

## 1. Libraries and Tooling

| Package | `package.json` version | Runtime imports and use | Plugin/setup status |
|---|---:|---|---|
| `framer-motion` | `^14.14.0` | Used in About, Hero, Approach, Industries, Navbar, Services, and Why Choose Us (`contactus.tsx`): motion values, scroll progress, springs, view reveals, presence/layout transitions, and looping effects. | No separate plugin registration. |
| `gsap` | `^3.15.1` | Used in Hero, Approach, Industries, and Services: timelines, `quickTo`, count-up, cursor follow, typewriter, and GSAP ticker. | `gsap.registerPlugin(...)` is not present. `ScrollTrigger` is neither imported nor registered. |
| `three` | `^0.187.0` | Imported in Services and used directly for a WebGL ring tunnel. | Raw Three.js renderer; no React Three Fiber. |
| `tailwindcss` | `^4.3.5` | Utility classes provide many transitions, hover states, transforms, and `animate-ping`. | CSS is loaded with `@import "tailwindcss"`; the Vite integration is `@tailwindcss/vite` `^4.3.5`. |

React is `^19.3.1`; animation behavior is implemented by the packages above and browser APIs. No imports or dependencies were found for Lenis, Locomotive Scroll, Lottie, AOS, Anime.js, Swiper, Barba, or React Three Fiber. No custom animation package is imported from `src/assets`. `lucide-react` is used for icons, not animation.

## 2. Scroll Animations and Scroll Setup

| Name/Effect | File:line | Component/Element | Library or CSS | Trigger | Properties animated | Duration | Easing | Delay/Stagger | Notes |
|---|---|---|---|---|---|---|---|---|---|
| Hero scroll narrative | [Hero.tsx](src/components/Hero.tsx#L1848) | `Hero`, sticky `#home` (420svh) | Framer Motion + custom wheel/touch JS | Scroll progress over hero | Scene clipping, opacity, scale, Y, 3D rotations/Z, parallax, statement words, ticks, CTA | Scroll-linked; not time-based | Spring `stiffness:120,damping:28,mass:0.3` on non-coarse pointers; touch uses direct progress | Timeline mapping `[0,.1,1] -> [0,.24,1]` | Five scene beats and closing CTA are scrubbed by scroll. |
| Desktop smooth wheel scrolling | [Hero.tsx](src/components/Hero.tsx#L98) | `useSmoothScroll` | Native wheel listener + `requestAnimationFrame` | Wheel on non-coarse pointer, unless reduced motion | Scroll Y | Exponential approach to wheel target; no fixed duration | Per-frame `k = 1 - (1 - 0.1)^(dt/16.67)`; `dt` capped at 50ms | None | Cancels active RAF and restores prior root `scrollBehavior` on unmount. Scrollable descendants and Ctrl+wheel are excluded. |
| Desktop hero one-screen snap | [Hero.tsx](src/components/Hero.tsx#L166) | Hero screen stops | Custom JS + RAF | One wheel gesture inside hero | `window.scrollY` | 560ms | Cubic ease-out `1-(1-t)^3` | 900ms minimum lock; unlock after 250ms quiet; ignores deltas under 4 | Stops derive from `SNAP_T=[0,.365,.49,.63,.83,1]`, converted by `tToP`; prevents one gesture advancing multiple scenes. |
| Touch hero one-swipe snap | [Hero.tsx](src/components/Hero.tsx#L1876) | Hero screen stops | Custom touch handlers + RAF | One touch swipe inside hero (coarse pointer) | Scroll Y | `clamp(abs(distance)*.6,450,900)` ms | Cubic ease-out | One screen per gesture; settles after 140ms idle | Native touch momentum is intercepted inside hero; first/last stop permits normal page scrolling outward. |
| Global anchor scrolling | [index.css](src/index.css#L10) | `html`, `section[id]` | CSS native scroll | Anchor navigation / browser scroll | Scroll position | Browser-defined | Browser-defined smooth behavior | `scroll-padding-top` and `scroll-margin-top`: 110px | Hero JS temporarily sets root `scrollBehavior` to `auto` on desktop and in the touch stopper. |
| Navbar scroll progress | [Navbar.tsx](src/components/Navbar.tsx#L18) | Bottom edge of fixed navbar | Framer Motion `useScroll` + `useSpring` | Whole-document scroll | `scaleX` from left | Scroll-linked | Spring: stiffness 120, damping 24, mass 0.3 | None | Separate from hero timeline. Navbar active section is updated with IntersectionObserver (`rootMargin: -45% 0px -50% 0px`, same file around line 38). |
| Section entrance reveals | [About.tsx](src/components/About.tsx#L104), [Services.tsx](src/components/Services.tsx#L351), [contactus.tsx](src/components/contactus.tsx#L123), [industries.tsx](src/components/industries.tsx#L246) | About copy/cards/mascot, Industry cards, process heading, Why section | Framer Motion `whileInView` | Enter configured viewport; most reveal once | Opacity and Y; About mascot also X/scale | .7-.9s; About mascot 1.05s | Common `[.22,1,.36,1]` | About cards `.12s` each; Industry cards `.12s` by column; additional services `.1s` by column; Why copy `.1s` | Thresholds/margins are configured per component; see corresponding source for exact viewport settings. |
| Hero scene transitions and wipe | [Hero.tsx](src/components/Hero.tsx#L1761) | `Scene`, `TechTransition` | Framer Motion transforms | Hero progress crosses scene boundaries | `clipPath`, opacity, `rotateX`, image scale/Y, wipe Y | Scroll-linked | Progress interpolation | Scene entry windows use 0.07 progress, first scene has its own opening range | Desktop perspective 1200px; scene visibility is gated to nearby progress ranges. |
| Social scene parallax | [Hero.tsx](src/components/Hero.tsx#L847) | Social mascot, bubbles, light trails | Framer Motion `useTransform` | Hero progress .26-.52 | Y, scale, opacity; SVG dash offset | Scroll-linked; trail loops 6s/8s | Linear on trails | None for scroll-bound values | Separate ambient elements loop continuously; bubbles also rise/fade in timed loops. |
| Website 3D gallery | [Hero.tsx](src/components/Hero.tsx#L1105) | Five-card website ring | Framer Motion + GSAP | Hero progress .38-.60; mouse on desktop | `rotateY` scrub -90° to 70°; gallery rotation; tilt; card entrance | Ring loop 40s; entrance ring 2.1s/cards .9s | Linear loop; `expo.out` ring entrance | Cards stagger .1s | CSS 3D transforms, perspective 1800px, `preserve-3d`; loop pauses outside its active progress interval. |
| Services scroll timeline and tunnel | [Services.tsx](src/components/Services.tsx#L696) | Sticky Services section and cards | Framer Motion + Three.js | Scroll progress through section (section height `N*110+100` vh) | Intro opacity/Y; card translate3d/rotateX/rotateY/opacity; tunnel camera Z and color | Scroll-linked; tunnel frame loop | Spring `85/24/.4`; tunnel follows progress with factor `.045` (1 when reduced motion) | None | Tunnel renders eleven line rings and points; 34-unit camera travel; a ResizeObserver sizes the renderer. |
| Horizontal portfolio | [Approach.tsx](src/components/Approach.tsx#L612) | Sticky `#work` track | Framer Motion scroll values | Vertical scroll through `#work` section | Track X from 0 to measured negative overflow; backdrop text X; progress scaleX | Scroll-linked | Spring `120/28/.3` | None | Section height is `100svh + shift`; this is scroll-driven horizontal movement, not a carousel package. Prev/next uses `window.scrollTo({behavior:"smooth"})`. |
| Service/process progress controls | [Services.tsx](src/components/Services.tsx#L562) | How We Work progress rail and tabs | CSS transition + React state | Select step / previous/next | Progress width; active/inactive colors | 500ms width; 300ms colors | `ease-out` for width; default Tailwind easing for color | None | On narrow screens selected step scrolls into view with native smooth behavior. |
| IntersectionObserver effects | [Navbar.tsx](src/components/Navbar.tsx#L38), [Services.tsx](src/components/Services.tsx#L136), [Approach.tsx](src/components/Approach.tsx#L371), [industries.tsx](src/components/industries.tsx#L316) | Nav active state, tunnel render gate, mobile work video playback, industry video preload/playback | Browser IntersectionObserver / Framer `useInView` | Elements enter/leave configured viewport margins or thresholds | State and video playback; associated reveals | No duration on observer itself | N/A | Industry cards also have load timeout `500 + index*300ms` | About/Services/Approach/Industries additionally use Framer `whileInView`; thresholds/margins are per component. |
| CSS scroll-driven animation | [index.css](src/index.css#L1) | Stylesheet scan | CSS | N/A | N/A | N/A | N/A | N/A | No `animation-timeline` or `scroll-timeline` declarations found. |

### Exact Smooth-Scroll Configuration

There is no Lenis/Locomotive configuration. The active desktop setup is custom in `Hero.tsx`:

- Disabled when `(prefers-reduced-motion: reduce)` or `(pointer: coarse)` matches.
- Temporarily sets `document.documentElement.style.scrollBehavior = "auto"`.
- Adds a non-passive `wheel` listener; normalizes line/page wheel deltas (`33px` per line, viewport height per page), then clamps the target to document bounds.
- Smooth free-scroll uses `requestAnimationFrame`, `dt = min(now-last, 50)`, and `k = 1 - (1 - .1)^(dt/16.67)`; snaps to target below `.4px` error.
- Inside hero, one wheel gesture moves to the adjacent stop over **560ms** using cubic ease-out. Lock constants: **900ms** minimum, **250ms** wheel-quiet period, **4px** minimum delta.
- Touch hero stopper uses the same `SNAP_T` stop sequence and duration `min(900,max(450,abs(distance)*.6))`, also cubic ease-out; it settles after **140ms** idle.
- Global CSS still sets `scroll-behavior:smooth`; code paths using native `{behavior:"smooth"}` can therefore remain smooth even when the custom handler is disabled for reduced motion.

## 3. Page and Route Transitions

| Name/Effect | File:line | Component/Element | Library or CSS | Trigger | Properties animated | Duration | Easing | Delay/Stagger | Notes |
|---|---|---|---|---|---|---|---|---|---|
| Hero mount intro | [Hero.tsx](src/components/Hero.tsx#L531) | Intro text, character, badges | GSAP timeline | Component mount | Opacity/Y/scale | Text 1s; character 1.4s; badges .7s | Timeline `power4.out`; character `expo.out`; badges `back.out(1.7)` | Text .12s, badges .12s; starts .2/.35/.9s | Page-load-style sequence; not a preloader. |
| Hero scene change cue | [Hero.tsx](src/components/Hero.tsx#L445) | Scan line and scene label | GSAP + GSAP typewriter | Scene index changes | Scan top, chip opacity/Y, typed label | Scan .8s; chip .25s; fade .3/.2s | `power2.inOut`, `power3.out`, `power2.in` | Cue timeline offsets .1/.15s | Overlay is killed/restarted on subsequent scene changes. |
| Approach detail/lightbox transitions | [Approach.tsx](src/components/Approach.tsx#L544) | Portfolio cards and lightbox/project detail | Framer Motion `AnimatePresence` | Filter changes, open/close, previous/next project | Opacity, Y, scale, rotateX, layout | Cards .5s; overlay .3s; detail .45s; media .6s | Shared `EASE=[.22,1,.36,1]` | None | `mode="popLayout"` for card filtering; `mode="wait"` for project detail. No route transitions or shared-element cross-route animation. |
| How-we-work content swap | [Services.tsx](src/components/Services.tsx#L608) | Selected step details | Framer Motion `AnimatePresence` | Step selection | Opacity and Y | .28s | `EASE=[.22,1,.36,1]` | None | `mode="wait"`; no page navigation involved. |

`App.tsx` renders a single page of sections; no router, route-change hook, route transition, or application preloader was found. The only mount sequence is the Hero intro. `public/CtaScene-block.tsx` contains a separate CTA animation implementation but is not imported by the app and is not included in the active runtime inventory.

## 4. Interaction Animations

| Name/Effect | File:line | Component/Element | Library or CSS | Trigger | Properties animated | Duration | Easing | Delay/Stagger | Notes |
|---|---|---|---|---|---|---|---|---|---|
| Navbar glass/CTA/mobile menu | [Navbar.tsx](src/components/Navbar.tsx#L80) | Header, logo, CTA, mobile menu links | Tailwind CSS transitions | Scroll state, hover, menu toggle | Shadow/background/border/opacity; logo glow/scale; arrow rotate; menu grid rows/opacity and link Y | 300-500ms; mobile links 500ms | `ease-out` on menu; otherwise Tailwind defaults | Menu link index * 60ms | Scroll state toggles once `scrollY > 12`; not an entrance animation. |
| Active nav pill | [Navbar.tsx](src/components/Navbar.tsx#L135) | Current desktop nav link | Framer Motion shared layout ID | Active section changes | Position and dimensions | Spring | Spring stiffness 380, damping 32 | None | `layoutId="nav-pill"`; active section is observer-driven. |
| About service cards | [About.tsx](src/components/About.tsx#L138) | Service article and icon bar | Framer Motion + CSS | Enters view; pointer hover | Opacity/Y reveal; hover Y/scale; border/color; scaleY accent bar; arrow X/Y | Reveal .75s; hover CSS .3-.5s | Reveal `[.22,1,.36,1]` | Card delay `index*.12s` | Reveal once at 20% viewport. Hover lift is omitted for reduced motion. |
| Magnetic controls | [Hero.tsx](src/components/Hero.tsx#L307), [Approach.tsx](src/components/Approach.tsx#L238) | Hero chips/CTAs and portfolio CTA | GSAP `quickTo` | Mouse move/leave; disabled for coarse pointer | X/Y offset returning to zero | .9s | `elastic.out(1,.4)` | None | Strength defaults differ (.35 Hero, .3 Approach); several Hero instances use .25. |
| Custom cursor | [Hero.tsx](src/components/Hero.tsx#L338), [Approach.tsx](src/components/Approach.tsx#L314) | Hero dot/ring and portfolio “VIEW/WATCH” ring | GSAP `quickTo`/`to` | Mouse movement and pointer over links/buttons/cards | Position, opacity, scale, background color | Dot .1s; Hero ring .55s; hover .3-.4s; work ring .45s position/.35s show | `power3`, show `back.out(1.8)` | None | Disabled on coarse pointers; cursor only appears at desktop breakpoints. |
| Portfolio card tilt/parallax | [Approach.tsx](src/components/Approach.tsx#L351) | Work cards/media | Framer Motion values/springs | Mouse move/leave; tap | RotateX ±8°, rotateY ±10°, media X/Y ±14px, glow position, tap scale .98 | Spring-driven; tap duration implicit | Springs 160/18 and 120/20; card transition .45s with `EASE` | None | Perspective 1000px; hovered cards also dim others and rotate a conic border in a 5s loop. |
| Services stack tilt and 3D cards | [Services.tsx](src/components/Services.tsx#L172) | Service-card stack | Framer Motion | Pointer move; scroll progression | Card translate3d/rotateX/Y/opacity; stack tilt ±3-4° | Scroll-linked; spring 60/16 for pointer | Spring | None | Card style explicitly sets `willChange: transform, opacity`. Disabled stack tilt for reduced motion. |
| Like button pop | [Hero.tsx](src/components/Hero.tsx#L1430) | Reel phone like/heart | GSAP `fromTo` | Click/tap | Scale .6 -> 1 | .5s | `elastic.out(1.2,.4)` | None | Likes count toggles alongside the scale animation. |
| Hover details and icons | [Approach.tsx](src/components/Approach.tsx#L412), [Navbar.tsx](src/components/Navbar.tsx#L172) | Portfolio card details, CTAs, arrows | CSS/Tailwind | Hover/focus on applicable controls | Opacity/max-height, translate, rotate 45°, shadow/color | 300-700ms (card detail .5s) | `ease-out` or Tailwind default | None | Portfolio reveals details on hover and explicitly reveals them on `hover:none` devices. |
| Industries/service cards and footer controls | [industries.tsx](src/components/industries.tsx#L207), [Footer.tsx](src/components/Footer.tsx#L103) | Logo tiles, service cards, social/CTA buttons | Tailwind CSS | Hover | TranslateY, border/background/shadow, opacity, icon rotate | 300-500ms; some default duration | Tailwind defaults | None | No drag interaction, ripple, or magnetic cursor outside the GSAP wrappers was found. |

## 5. Text Effects

| Name/Effect | File:line | Component/Element | Library or CSS | Trigger | Properties animated | Duration | Easing | Delay/Stagger | Notes |
|---|---|---|---|---|---|---|---|---|---|
| Typewriter + caret | [Hero.tsx](src/components/Hero.tsx#L255), [industries.tsx](src/components/industries.tsx#L17) | Hero scene copy and Industries heading | GSAP timeline, text content updated per tick | Scene becomes active / header enters view | Character count/text content; caret opacity | `max(.2s, chars * data-speed)`; default .04s/character | `none`; caret `steps(1)` | .1s gap between strings | Last caret blinks .3s, repeat 5, yoyo. GSAP timeline is killed on cleanup. |
| Word reveal | [Hero.tsx](src/components/Hero.tsx#L1821) | Hero statement sentence | Framer Motion `useTransform` | Hero scroll progress, per-word threshold | Opacity .15 -> 1 | Scroll-linked | Linear interpolation | Word offsets distributed across statement range | Not split-text library; words are explicit React nodes. |
| Gradient text shine | [Hero.tsx](src/components/Hero.tsx#L521) | Intro headline | Framer Motion | Continuous | `backgroundPosition` 200% -> 0% | 6s | Linear | None | Implemented as animated gradient, not character animation. |
| Industries gradient heading/tick shine | [industries.tsx](src/components/industries.tsx#L126) | Industry heading and ticker surface | CSS keyframes | Continuous | Background position | 4.5s and 5s | Linear | Shine text offset .35s | Reduced-motion media query disables these loops. |
| Repeating text marquees | [About.tsx](src/components/About.tsx#L69), [industries.tsx](src/components/industries.tsx#L157), [Services.tsx](src/components/Services.tsx#L744) | About, brands/services tickers | CSS keyframe / Framer Motion | Continuous | X from 0 to -50% (or -50% to 0%) | 32s, 30s, 32s; Services ticker 28s | Linear | Duplicate content creates seamless loop | No pause-on-hover behavior found. About ticker disables under reduced motion; other Framer marquees do not. |
| Circular SVG text | [Approach.tsx](src/components/Approach.tsx#L495) | Portfolio end-panel label | Framer Motion | Continuous | SVG rotation 360° | 16s | Linear | None | Text follows an SVG textPath; path itself is static. |
| Reel equalizer bars | [Approach.tsx](src/components/Approach.tsx#L309) | Active video badge on portfolio cards | Framer Motion | Video is playing (hover or visible on touch) | Bar heights: 30%, 100%, 45%, 85%, 30% | `1s + index*.2s` | `easeInOut` | Delay `index*.12s` | Four independently phased bars; unmounted/hidden when the video is not playing. |

## 6. Background, 3D, Canvas, and Media

| Name/Effect | File:line | Component/Element | Library or CSS | Trigger | Properties animated | Duration | Easing | Delay/Stagger | Notes |
|---|---|---|---|---|---|---|---|---|---|
| Three.js ring tunnel | [Services.tsx](src/components/Services.tsx#L58) | Services section background | Three.js WebGLRenderer | Services scroll progress; IntersectionObserver pauses rendering offscreen | Camera Z and slight pointer XY; ring/dust color follows progress | RAF render loop | Camera progress smoothing `.045` per frame (1 if reduced) | None | 11 line loops, point dust, fog; DPR capped at 1.5, low-power renderer, resize observer and disposal cleanup. No custom shader. |
| Ambient gradient blobs | [Hero.tsx](src/components/Hero.tsx#L580), [About.tsx](src/components/About.tsx#L77), [Approach.tsx](src/components/Approach.tsx#L259) | Hero scenes, About, Portfolio | Framer Motion | Continuous | X/Y translate; some scale/opacity | 14-30s (About 18/22s; Hero varies 22-30s) | `easeInOut` | None | Background blur can be expensive; Hero hides some blur/backdrop filters below 1024px. |
| Orbit/float mascot motifs | [About.tsx](src/components/About.tsx#L189), [contactus.tsx](src/components/contactus.tsx#L33) | About mascot and Why Choose Us | Framer Motion + CSS | Continuous; Why CSS pauses outside viewport | Rotation, Y, opacity | About orbit 70s, dot 3.5s, mascot 5s; Why orbit 40s, bob 6s | Linear / `easeInOut` | About floating point sequence | Why animation loops pause when its section is outside a 200px margin and honor reduced motion. |
| Social scene particles and strokes | [Hero.tsx](src/components/Hero.tsx#L886) | SVG light trails, sparks, twinkles, bubbles | Framer Motion | Continuous while social scene is mounted | SVG `strokeDashoffset`; dots X/Y/opacity; stars scale/rotate/opacity; bubble Y/scale/opacity | Trails 6/8s; twinkle 2.8s; bubble 6-7.5s; sparks 7-9.5s | Linear / `easeOut` / `easeInOut` | Per-element offsets and delays | SVG paths animate dash offset, not path geometry. |
| Animated logo videos | [Hero.tsx](src/components/Hero.tsx#L631), [Footer.tsx](src/components/Footer.tsx#L93) | Hero logo and footer logo asset | HTML video / animated image asset | Autoplay loop | Media frames | Asset-defined | Asset-defined | None | Hero video has `autoPlay`, muted, loop, playsInline. Footer uses an animated PNG asset if the asset itself is animated. |
| Industry and portfolio videos | [industries.tsx](src/components/industries.tsx#L316), [Approach.tsx](src/components/Approach.tsx#L276) | Industry cards and work cards | HTML video playback | Industry card in view; portfolio hover (or >60% visible on coarse pointer) | Video frames; play/pause | Media-defined | Media-defined | Industry video source armed on near-view/load timeout | Playback is gated by viewport or hover; videos are not CSS animation. |
| Reel metrics and timeline | [Hero.tsx](src/components/Hero.tsx#L1320) | Reel analytics counts/bars/donut | GSAP + CSS transitions | Reel scene active | Number text, width, SVG strokeDashoffset | Counts 1.6s; bars 1.4-1.6s | `power2.out`; bars cubic-bezier(.22,1,.36,1) | Bar delays .3-.7s | Video progress bar is updated directly from `timeupdate` as `scaleX`. |

No Lottie, canvas 2D loop, SVG morphing, shader animation, or Three.js scene outside Services was found. SVG path drawing is used on the Hero underline (`pathLength:0 -> 1`, 1.1s, 1s delay; [Hero.tsx](src/components/Hero.tsx#L655)) and the inactive public CTA prototype; this is stroke reveal, not morphing.

## 7. Authored CSS Keyframes

| Keyframe | File:line | Properties/keyframes | Duration | Easing | Iteration / delay | Reduced-motion behavior |
|---|---|---|---:|---|---|---|
| `aboutTicker` | [About.tsx](src/components/About.tsx#L69) | `transform: translateX(0)` -> `translateX(-50%)` | 32s | `linear` | Infinite | Disabled by `prefers-reduced-motion`. |
| `why-spin` | [contactus.tsx](src/components/contactus.tsx#L33) | `transform: rotate(360deg)` | 40s | `linear` | Infinite | Disabled; animation also paused outside view. |
| `why-bob` | [contactus.tsx](src/components/contactus.tsx#L34) | `translate3d(0,0,0)` -> `translate3d(0,-8px,0)` -> start | 6s | `ease-in-out` | Infinite | Disabled; animation also paused outside view. |
| `ind-float` | [industries.tsx](src/components/industries.tsx#L126) | `translateY(0)` -> `translateY(-5px)` -> start | 3.6s | `ease-in-out` | Infinite; per-card delay `index*.45s` | Disabled. |
| `ind-shine` | [industries.tsx](src/components/industries.tsx#L129) | `background-position: 200% 0` -> `0% 0` | 4.5s | `linear` | Infinite; `.ind-shine-text` delay .35s | Disabled. |
| `ind-tick-sheen` | [industries.tsx](src/components/industries.tsx#L132) | `background-position: 150% 0` -> `-50% 0` | 5s | `linear` | Infinite | Disabled. |
| `ctaBar` | [CtaScene-block.tsx](public/CtaScene-block.tsx#L89) | `width: 0` -> `100%` | 4200ms (set from `CTA_CYCLE_MS`) | `linear` | One `forwards` fill | In loose, unimported prototype only; no reduced-motion rule. |

Tailwind's generated `animate-ping` utility is used in the rendered Services/Industries markup ([Services.tsx](src/components/Services.tsx#L933)). Its default `ping` keyframe scales to 2 and fades opacity to 0 at 75-100%; it runs for 1s with `cubic-bezier(0,0,0.2,1)` infinitely. This keyframe is generated by Tailwind, not authored in project CSS.

## 8. CSS Transitions and Transform/Filter Techniques

Authored and utility-class transitions are primarily short interface feedback, not timeline animations:

| Surface | Properties and observed timings | Source |
|---|---|---|
| Starter App CSS | `border-color .3s` on `.counter`; `box-shadow .3s` on social links. | [App.css](src/App.css#L8) |
| Navbar | All/background/shadow 500ms; color 300ms; logo glow 500ms; CTA overlays/arrows 300ms; mobile menu grid rows + opacity 500ms with 60ms link cascade. | [Navbar.tsx](src/components/Navbar.tsx#L80) |
| Content cards and CTAs | Border/color 300ms; accent transforms 500ms; icon/arrow transforms commonly 300ms; hover lift/shadow commonly 300-500ms. | [About.tsx](src/components/About.tsx#L146), [industries.tsx](src/components/industries.tsx#L207), [Footer.tsx](src/components/Footer.tsx#L103) |
| Portfolio cards | Border glow/spotlight opacity 500ms; detail max-height/opacity 500ms; arrow rotation 300ms; card state transition 450ms. | [Approach.tsx](src/components/Approach.tsx#L408) |
| Process rail | Width 500ms `ease-out`; step colors 300ms. | [Services.tsx](src/components/Services.tsx#L562) |
| Reel metrics | Width 1.4-1.6s cubic-bezier(.22,1,.36,1), with .3-.7s delays; donut stroke offset 1.6s. | [Hero.tsx](src/components/Hero.tsx#L1346) |

3D techniques: Hero sticky panel uses perspective 1100px and `preserve-3d` on desktop ([Hero.tsx](src/components/Hero.tsx#L2056)); the website gallery uses perspective 1800px and `preserve-3d` ([Hero.tsx](src/components/Hero.tsx#L1192)); Services uses perspective 1300px and `preserve-3d` ([Services.tsx](src/components/Services.tsx#L870)); portfolio cards use perspective 1000px ([Approach.tsx](src/components/Approach.tsx#L409)). `clip-path: inset(...)` morphs the Hero viewport. CSS masks soften Hero video and clip marquee edges; `backdrop-filter` is used for glass surfaces, with some Hero backdrop blur removed on smaller screens. No authored `mask` animation was found.

## 9. Five Distinctive Re-creation Snippets

These are minimal patterns lifted from the active implementation; surrounding component setup is omitted.

### 1. One-screen wheel snap

```ts
const duration = 560;
const step = (now: number) => {
  const t = Math.min((now - startedAt) / duration, 1);
  const eased = 1 - Math.pow(1 - t, 3);
  window.scrollTo(0, from + (destination - from) * eased);
  if (t < 1) requestAnimationFrame(step);
};
requestAnimationFrame(step);
```

### 2. GSAP timeline with staggered entrance

```ts
gsap.timeline({ defaults: { ease: "power4.out" } })
  .fromTo(text, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, stagger: 0.12 }, 0.2)
  .fromTo(character, { opacity: 0, y: 40, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 1.4, ease: "expo.out" }, 0.35);
```

### 3. Scroll-linked 3D service tunnel cards

```tsx
const transform = useTransform(progress, (v) => pose(index, v).transform);
const opacity = useTransform(progress, (v) => pose(index, v).opacity);
return <motion.div style={{ transform, opacity, willChange: "transform, opacity" }} />;
```

### 4. Mouse-following magnetic control

```ts
const xTo = gsap.quickTo(element, "x", { duration: 0.9, ease: "elastic.out(1, 0.4)" });
const yTo = gsap.quickTo(element, "y", { duration: 0.9, ease: "elastic.out(1, 0.4)" });
element.addEventListener("mousemove", (event) => {
  xTo((event.clientX - centerX) * strength);
  yTo((event.clientY - centerY) * strength);
});
```

### 5. Scroll-scrubbed horizontal portfolio

```tsx
const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
const x = useTransform(progress, [0, 1], [0, -overflowWidth]);
return <motion.div style={{ x }} />;
```

## 10. Re-creation Recommendations

| Existing effect | Recommended implementation | Install command |
|---|---|---|
| Scroll-linked reveal, springs, layout/presence swaps, word opacity, hover/tap motion | Framer Motion (already used) | `npm install framer-motion` |
| Sequenced intros, typewriter, magnetic/cursor movement, number counters, timeline control | GSAP core (already used); add plugins only if a project explicitly needs them | `npm install gsap` |
| WebGL ring tunnel / raw 3D scene | Three.js (already used). Use React Three Fiber only if moving scene ownership into React components. | `npm install three` (optional: `npm install @react-three/fiber @react-three/drei`) |
| Simple ticker, hover feedback, reduced-motion overrides | CSS keyframes/transitions and Tailwind utilities; no extra package | None |
| Smooth scrolling | Keep the current custom RAF implementation for exact wheel/snap behavior; if replacing it with a maintained smooth-scroll package, Lenis is the closest fit, but it is not installed or configured here. | `npm install lenis` (only if replacing the custom controller) |

No need to add ScrollTrigger for the current page: its scroll-bound effects are already implemented with Framer Motion values and custom JS. There is no need to add Lottie, AOS, Anime.js, Swiper, or Barba to reproduce the effects inventoried here.

## 11. Timing, Performance, and Accessibility Summary

- **Common timings:** UI feedback is usually 300-500ms; reveals are commonly 700-1050ms; recurring ambience ranges from 2.6s to 70s. GSAP typewriter defaults to 40ms per character plus 100ms between targets. Industry/portfolio entrances use a shared cubic-bezier `[.22,1,.36,1]`.
- **Common easing:** Framer `easeInOut`, `linear`, and `[.22,1,.36,1]`; GSAP `power2/3/4.out`, `expo.out`, and `elastic.out`; CSS `ease-out` and `cubic-bezier(.22,1,.36,1)`.
- **Staggers:** common 100-120ms; mobile nav 60ms per item; service cards 120ms per item; industries 100-120ms by column; intro badge sequence 120ms.
- **Transform/opacity practice:** Many motion effects use transforms and opacity. Explicit `will-change` appears on the Hero panel and Services cards; Why CSS uses `will-change: transform`. However, animated background positions, blur filters, width, text content, SVG stroke offset, and shadow/filter changes also occur and can be more expensive.
- **Frame scheduling:** Custom scroll and snapping use RAF with cancellation on cleanup. Three.js uses a RAF render loop, guarded from rendering while offscreen. GSAP ticker drives the reel HUD timecode.
- **Visibility/resource management:** The Three.js renderer stops drawing when offscreen; GSAP website-ring loops pause outside their scene; videos play/pause based on view/hover. ResizeObserver manages WebGL dimensions. Cleanup disposes WebGL geometry/materials and renderer.
- **Reduced motion:** Hero custom smooth scroll exits when the preference is set; About motion and ticker, Industries keyframes, and Why orbit/float are disabled. Services disables pointer tilt and reduces tunnel lag. Coverage is incomplete: Hero scroll-linked scene transitions and many ambient loops, portfolio loops, other Framer Motion reveals, marquees, and Tailwind `animate-ping` are not consistently disabled. Global native smooth scrolling can also remain active in reduced-motion mode.
- **Not present:** no `will-change` on most animated layers, no global reduced-motion policy, no drag/ripple effect, no route transition system, and no CSS scroll timeline.
- **Duplication note:** `Services.tsx` contains a rendered Industries section after its services/process content, while `App.tsx` also renders `Industries.tsx` as a separate section. Both sets of industry ticker/card animations are therefore active in the page.
