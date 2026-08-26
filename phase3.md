# Adventure Safaris East Africa — Phase 03 + 04

# Cinematic Hero + Interactive 3D Earth Experience

You are continuing development of the production website for:

**Adventure Safaris East Africa**

Project:

`E:\adventure-safaris`

GitHub:

`https://github.com/brunocoder256/adventure-safaris-east-africa.git`

Production deployment:

**Railway**

Phases already completed:

* Phase 01 — Design System
* Phase 02 — Premium Responsive Navigation

Your task is now to implement:

# PHASE 03 + PHASE 04

**Cinematic Hero + Interactive 3D Earth**

These two phases are intentionally combined because they should function as one cohesive visual experience.

Do NOT implement Phase 05 yet.

Do NOT build the destination pages, safari packages, backend, database, CMS, or booking system.

---

# 1. CORE OBJECTIVE

Transform the current homepage opening into a premium cinematic experience that communicates:

**Adventure Safaris East Africa**

through:

* cinematic African imagery
* sophisticated typography
* immersive motion
* interactive 3D Earth
* Africa-focused camera movement
* East Africa discovery
* subtle environmental atmosphere
* responsive WebGL
* high-performance implementation

The result should feel like an international luxury adventure/travel brand.

It must NOT look like:

* a generic WordPress tourism template
* a Bootstrap website
* a basic Three.js demo
* a spinning globe placed randomly on a page
* an over-animated landing page

The experience should feel intentional and editorial.

---

# 2. IMPORTANT IMPLEMENTATION BOUNDARY

Implement ONLY:

1. Cinematic Hero
2. 3D Earth
3. Integration between Hero and Earth
4. Initial transition behavior
5. Responsive WebGL behavior
6. Foundation required for future scroll storytelling

Do NOT implement the complete Phase 05 scroll narrative.

Do not build all destination sections yet.

Do not build safari packages yet.

Do not build backend functionality.

---

# 3. FIRST: INSPECT THE CURRENT APPLICATION

Before coding:

Inspect:

* Phase 01 design system
* Phase 02 navigation
* global styles
* homepage
* existing layout
* existing animation utilities
* existing assets
* existing logo
* existing images
* installed dependencies

Do not destroy or replace existing work.

Build on the existing architecture.

---

# 4. HERO EXPERIENCE

Create a full viewport cinematic hero.

The hero should occupy approximately:

`100svh`

rather than relying only on `100vh`.

This is important for mobile browsers.

The conceptual structure:

```text
┌──────────────────────────────────────────────┐
│ NAVIGATION                                   │
│                                              │
│                                              │
│             ADVENTURE                        │
│             SAFARIS                          │
│                                              │
│             EAST AFRICA                      │
│                                              │
│      Discover the wild.                      │
│                                              │
│       [ PLAN YOUR SAFARI ]                   │
│                                              │
│                         3D EARTH             │
│                                              │
│                    ↓                         │
└──────────────────────────────────────────────┘
```

The exact layout should be determined professionally rather than following this literally.

---

# 5. HERO VISUAL DIRECTION

The hero should use the existing safari imagery/assets where suitable.

If a supplied image works well:

Use it.

If multiple images are available:

Select the strongest appropriate image.

Do not invent fake business imagery.

Do not use random unrelated stock imagery if suitable project assets already exist.

The hero should feel:

* warm
* atmospheric
* adventurous
* sophisticated
* natural
* premium

---

# 6. HERO IMAGE TREATMENT

Do not simply place an image behind text.

Use a sophisticated treatment.

Possible effects:

* subtle dark gradient
* cinematic vignette
* controlled image scale
* subtle parallax
* soft atmospheric overlay
* controlled contrast

Do not over-darken the image.

The image must remain visually impressive.

---

# 7. HERO TYPOGRAPHY

Create a powerful editorial headline.

The brand name should be prominent.

Possible conceptual hierarchy:

```text
ADVENTURE

SAFARIS

EAST AFRICA
```

with a supporting message beneath.

Do not blindly use this exact wording if the existing design system suggests a stronger composition.

Typography should have:

* large display scale
* controlled line height
* excellent contrast
* responsive scaling
* refined letter spacing

Do not make every word huge.

Use visual hierarchy.

---

# 8. HERO COPY

Do not fabricate company claims.

You may use a short brand-oriented statement such as:

"Discover the wild heart of East Africa."

or another similarly concise line.

Avoid claims such as:

* years of experience
* number of travelers
* awards
* certifications
* guaranteed sightings

unless those facts already exist in the project.

---

# 9. PRIMARY CTA

Include:

**PLAN YOUR SAFARI**

This is the primary conversion action.

Use the existing design system.

The button should feel premium.

Add subtle interaction:

```text
PLAN YOUR SAFARI →
```

The arrow can move slightly on hover.

Do not create exaggerated button animations.

---

# 10. SECONDARY ACTION

Provide a secondary exploration action if appropriate.

Possible:

**EXPLORE EAST AFRICA**

This can eventually connect to the destination experience.

If the destination route doesn't exist yet, structure the link cleanly without inventing a broken URL.

---

# 11. SCROLL INDICATOR

Create a subtle scroll indicator.

It should communicate:

"Continue exploring"

Use a minimal animation.

Do not create a distracting bouncing arrow.

Respect reduced-motion preferences.

---

# 12. HERO ENTRANCE ANIMATION

When the page loads:

1. Navigation appears.
2. Hero imagery settles into place.
3. Main typography enters.
4. Supporting copy appears.
5. CTA appears.
6. 3D Earth becomes visible.

Use controlled sequencing.

Suggested overall entrance:

approximately 700–1500ms depending on the animation.

Do not delay the entire page unnecessarily.

The user should be able to interact quickly.

---

# 13. IMPORTANT: DON'T BLOCK INITIAL RENDER

The hero must render before the heavy 3D experience finishes loading.

Architecture should conceptually be:

```text
PAGE
 │
 ├── Hero content
 │
 ├── Hero image/video
 │
 └── 3D Earth
       │
       └── dynamically loaded
```

Do not make the entire homepage depend on Three.js loading.

---

# 14. 3D EARTH EXPERIENCE

Create a high-quality 3D Earth using:

* Three.js
* React Three Fiber
* Drei

The Earth should be a major visual feature.

It should NOT look like a basic sphere.

---

# 15. EARTH VISUAL DESIGN

Create:

* realistic globe surface
* atmospheric rim
* subtle lighting
* dark space/background treatment
* subtle clouds if performance allows
* realistic land/ocean treatment

Do not overuse:

* bloom
* neon
* glow
* particles
* lens flare
* excessive post-processing

The goal is cinematic realism, not a sci-fi interface.

---

# 16. EARTH LIGHTING

Use sophisticated lighting.

Potential setup:

* directional/sun light
* subtle ambient light
* atmospheric rim
* optional subtle night-side treatment

The Earth should have dimensionality.

Avoid flat lighting.

---

# 17. EARTH ROTATION

The Earth may rotate slowly.

However:

DO NOT make it spin rapidly.

The default movement should feel:

slow

calm

cinematic

premium.

Allow user interaction.

---

# 18. USER INTERACTION

Desktop users should be able to interact with the Earth.

Support:

* mouse drag rotation
* controlled zoom if appropriate
* pointer interaction
* hover states for future destination markers

Do not allow unrestricted camera movement that lets users destroy the composition.

Keep interaction constrained.

---

# 19. CAMERA SYSTEM

Create a dedicated camera system.

Do not put camera logic directly into the homepage.

Conceptually:

```text
EarthCamera
EarthScene
Earth
EarthAtmosphere
EarthControls
```

The camera should be controllable by future GSAP/ScrollTrigger storytelling.

---

# 20. AFRICA FOCUS

The most important geographic focus is:

**Africa**

and specifically:

**East Africa**

The Earth should eventually support a cinematic transition:

```text
GLOBAL EARTH
       ↓
AFRICA
       ↓
EAST AFRICA
```

For this phase:

Implement the technical foundation and initial camera positioning.

Do not implement the full Phase 05 scroll narrative.

---

# 21. EAST AFRICA REGION

Prepare the globe for highlighting:

* Uganda
* Kenya
* Tanzania
* Rwanda

Do not create fake geographic borders.

If precise geographic boundaries are required, use an appropriate geographic dataset or vector data rather than manually drawing inaccurate shapes.

The implementation should be structured so destination markers can later be added.

---

# 22. DESTINATION MARKERS

You may implement a minimal foundation for future markers.

Example:

```text
UGANDA
KENYA
TANZANIA
RWANDA
```

But do NOT build the complete destination interaction system yet.

Markers should be subtle.

Do not cover the globe with labels.

---

# 23. AFRICA HIGHLIGHT

Prepare an elegant visual state for East Africa.

Possible effects:

* subtle warm glow
* small location marker
* atmospheric highlight
* controlled outline
* subtle pulse

Avoid neon map effects.

The brand should remain natural and premium.

---

# 24. EARTH ATMOSPHERE

Create an atmospheric layer around the Earth.

Possible implementation:

* transparent sphere
* Fresnel-like rim
* subtle blue/green atmospheric edge

Keep it restrained.

The atmosphere should visually separate Earth from the background.

---

# 25. OPTIONAL CLOUDS

Clouds can be added only if performance remains good.

If implementing clouds:

* use optimized textures
* avoid expensive geometry
* keep cloud opacity subtle
* ensure mobile devices don't suffer

If clouds significantly hurt performance:

Do not implement them.

---

# 26. STAR FIELD

A very subtle star field may be used.

Do not create a giant particle effect.

Stars should support the Earth composition rather than compete with it.

On mobile, reduce or remove the star field if necessary.

---

# 27. HERO + EARTH COMPOSITION

The hero and Earth must feel like one composition.

Avoid:

```text
Hero image

THEN

Random globe below
```

Instead create a visual relationship.

Possible composition:

```text
African landscape
       +
editorial typography
       +
Earth emerging/floating
```

The exact composition should be decided based on the actual assets and viewport.

---

# 28. DESKTOP EXPERIENCE

On large screens:

Use the full experience.

Potential composition:

```text
┌───────────────────────────────────────────────┐
│ LOGO                 NAVIGATION               │
│                                               │
│   ADVENTURE                    🌍             │
│   SAFARIS                    EARTH            │
│   EAST AFRICA                                 │
│                                               │
│   Discover the wild heart                     │
│   of East Africa.                             │
│                                               │
│   [ PLAN YOUR SAFARI ]                        │
│                                               │
└───────────────────────────────────────────────┘
```

Do not copy this literally.

Use it as conceptual direction.

---

# 29. TABLET EXPERIENCE

At tablet sizes:

* reduce Earth size
* simplify effects
* maintain typography hierarchy
* ensure navigation remains usable
* avoid text overlapping the globe

The composition should be intentionally redesigned.

---

# 30. MOBILE EXPERIENCE

Mobile is NOT a scaled-down desktop.

At mobile widths:

* prioritize typography
* keep CTA visible
* reduce Earth size
* simplify 3D effects
* potentially reposition Earth below/behind content
* maintain readable text
* avoid WebGL overflow

Test:

320px

375px

390px

414px

---

# 31. MOBILE WEBGL

Implement device-aware quality settings.

Potential levels:

```text
HIGH
MEDIUM
LOW
FALLBACK
```

Desktop:

HIGH

Tablet:

MEDIUM

Low-power/mobile:

LOW or FALLBACK

Do not assume every phone can comfortably render the desktop scene.

---

# 32. WEBGL FALLBACK

If:

* WebGL unavailable
* device is extremely low-powered
* GPU initialization fails
* browser blocks WebGL

the website must still look excellent.

Fallback:

Use a high-quality static Earth/image composition.

The user must never see:

* blank black canvas
* error message
* broken component
* loading forever

---

# 33. LOADING EXPERIENCE

Create a lightweight loading state for the Earth.

Do not create an enormous loading screen.

Possible:

* subtle atmospheric placeholder
* blurred Earth image
* elegant progress indicator

The rest of the hero must remain usable.

---

# 34. 3D COMPONENT ISOLATION

Use a clean structure such as:

```text
src/components/globe/

EarthScene.tsx
Earth.tsx
EarthAtmosphere.tsx
EarthCamera.tsx
EarthControls.tsx
EarthFallback.tsx
EastAfricaMarker.tsx
```

Exact structure can differ if a better architecture already exists.

Do not put all 3D code in:

`page.tsx`

---

# 35. CLIENT COMPONENT BOUNDARIES

The 3D scene must be a client component.

Do NOT make the entire homepage a client component merely because the globe is interactive.

Keep Server Components wherever possible.

Use a dynamic client boundary for the heavy WebGL experience.

---

# 36. GSAP FOUNDATION

Use GSAP only where useful.

Create a clean foundation for future ScrollTrigger integration.

The Earth camera should eventually be controllable by GSAP.

For this phase:

Implement initial entrance/camera animation.

Do NOT build the entire scroll-driven Earth journey.

That belongs to Phase 05.

---

# 37. PHASE 05 COMPATIBILITY

The architecture must make it easy to later implement:

```text
SCROLL
  ↓
EARTH ROTATES
  ↓
AFRICA ENTERS VIEW
  ↓
CAMERA ZOOMS
  ↓
EAST AFRICA HIGHLIGHTED
  ↓
UGANDA / KENYA / TANZANIA / RWANDA
  ↓
TRANSITION TO DESTINATION STORY
```

Do not hard-code the current implementation in a way that prevents this.

---

# 38. LENIS

Do not fully implement the Phase 05 scroll system yet.

However, ensure the hero/globe architecture will work correctly with Lenis later.

Do not create competing smooth-scroll implementations.

---

# 39. REDUCED MOTION

Respect:

`prefers-reduced-motion`

When enabled:

* disable dramatic entrance sequences
* disable unnecessary Earth rotation
* reduce camera movement
* reduce parallax
* keep the Earth usable

The website must remain visually coherent.

---

# 40. ACCESSIBILITY

Ensure:

* semantic hero structure
* correct heading hierarchy
* keyboard-accessible CTA
* accessible navigation from Phase 02
* meaningful alternative content for WebGL
* screen-reader-friendly fallback
* visible focus states

Do not rely solely on visual effects to communicate information.

---

# 41. PERFORMANCE REQUIREMENTS

This is critical.

Avoid:

* giant unoptimized textures
* excessive geometry
* unnecessary post-processing
* huge JavaScript bundles
* unnecessary client components
* continuous expensive calculations

Use:

* dynamic imports
* lazy loading
* optimized textures
* appropriate device pixel ratio
* capped DPR
* efficient animation loops
* cleanup on unmount

Do not render the globe at unlimited pixel density.

---

# 42. DEVICE PIXEL RATIO

Cap device pixel ratio.

For example, use a sensible maximum rather than blindly using:

`window.devicePixelRatio`

on high-density displays.

The goal is visual quality without excessive GPU cost.

---

# 43. ANIMATION LOOP

Ensure the Three.js rendering loop is efficient.

Do not create:

* duplicate requestAnimationFrame loops
* duplicate GSAP tickers
* unnecessary React state updates

Keep animation state inside the 3D system where possible.

---

# 44. MEMORY MANAGEMENT

Clean up:

* textures
* geometries
* materials
* event listeners
* GSAP contexts
* animation loops

when components unmount.

Avoid memory leaks during route changes.

---

# 45. HERO IMAGE PERFORMANCE

Use Next.js Image where applicable.

Provide:

* appropriate sizing
* responsive loading
* correct aspect ratio
* lazy loading where appropriate

Do not lazy-load the most important above-the-fold hero image in a way that makes the initial experience blank.

---

# 46. HERO VIDEO

Do not add a large video unless a suitable video asset already exists.

If only images are available:

Build the hero beautifully around imagery.

Do not download random external videos.

The architecture can support video later.

---

# 47. IMAGE AND LOGO ASSETS

Use the project's supplied assets.

Do not remove them.

If assets have poor filenames, organize them cleanly.

Do not duplicate large assets unnecessarily.

---

# 48. VISUAL QUALITY

The final result should communicate:

**Luxury safari**

not:

**gaming website**

Avoid:

* neon green
* cyberpunk effects
* excessive particles
* excessive glowing
* spinning UI
* random 3D objects
* cartoon wildlife
* excessive gradients

Use natural cinematic aesthetics.

---

# 49. COLOR APPLICATION

Use the Phase 01 design tokens.

The globe should complement:

* forest green
* savanna gold
* earth orange
* ivory
* charcoal

Do not introduce an unrelated color system.

---

# 50. HERO TRANSITION TO FUTURE CONTENT

At the bottom of the hero, leave a visually natural transition point for the next section.

Do not implement the next section yet.

The hero should end cleanly and make users want to continue scrolling.

---

# 51. SEO

The hero must have a proper semantic H1.

Example concept:

`Adventure Safaris East Africa`

or a strong brand-aligned headline.

Do not create multiple H1 elements.

Do not hide important SEO content inside canvas.

The WebGL experience is visual enhancement, not the only source of information.

---

# 52. TESTING

After implementation run:

```bash
pnpm lint
```

Run the project's TypeScript validation.

Then:

```bash
pnpm build
```

All must pass.

Fix all errors.

---

# 53. RESPONSIVE QA

Inspect the actual website at:

### Mobile

320px
375px
390px
414px

### Tablet

768px
820px
1024px

### Desktop

1280px
1440px
1920px

Check:

* hero height
* typography
* CTA
* Earth positioning
* navigation
* canvas overflow
* WebGL performance
* image cropping
* text contrast

---

# 54. BROWSER QA

Where possible verify:

* Chrome
* Edge
* Safari/iOS behavior
* Android Chrome

Pay particular attention to:

* mobile viewport height
* touch controls
* WebGL initialization
* fixed navigation
* scrolling
* menu interaction

---

# 55. DO NOT IMPLEMENT YET

Do NOT implement:

* Phase 05 full scroll storytelling
* destination pages
* safari packages
* booking system
* backend
* PostgreSQL
* Prisma
* CMS
* admin dashboard
* payment system
* analytics

Only create the foundation necessary for these future phases.

---

# 56. GIT CHECKPOINT

After successful completion create a clean commit:

```text
feat: build cinematic safari hero and interactive earth
```

Do not make unrelated changes.

---

# 57. FINAL REPORT

At completion report:

1. Hero components created/modified.
2. 3D components created/modified.
3. Animation system used.
4. Responsive behavior.
5. WebGL fallback strategy.
6. Performance optimizations.
7. Accessibility implementation.
8. Files changed.
9. Lint result.
10. TypeScript result.
11. Production build result.
12. Git commit hash.

Then STOP.

Do not automatically continue to Phase 05.

The next phase will be the full cinematic scroll storytelling system connecting:

**Earth → Africa → East Africa → destinations → safari experience.**

---

# FINAL QUALITY BAR

Before declaring this complete, ask:

Does this look like a premium international safari brand?

Does the Earth feel integrated into the hero?

Does the hero feel cinematic without being overloaded?

Does it work beautifully on mobile?

Does the page remain fast?

Does the website still make sense if WebGL fails?

If the answer to any of these is no, improve the implementation before completing the phase.
