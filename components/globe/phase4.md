# ADVENTURE SAFARIS EAST AFRICA

# PHASE 05 + 06 + 07

# Cinematic Scroll Storytelling + Destinations + Safari Experiences

You are continuing development of the production website for:

**Adventure Safaris East Africa**

Project:

`E:\adventure-safaris`

GitHub:

`https://github.com/brunocoder256/adventure-safaris-east-africa.git`

Production:

**Railway**

Completed phases:

* Phase 01 — Design System
* Phase 02 — Premium Navigation
* Phase 03 — Cinematic Hero
* Phase 04 — Interactive 3D Earth

Your task is now to implement:

# PHASE 05 + PHASE 06 + PHASE 07

These phases are intentionally combined into one cohesive storytelling experience.

---

# CORE EXPERIENCE

The homepage should now tell a visual story:

```text
HERO
  ↓
3D EARTH
  ↓
SCROLL
  ↓
AFRICA
  ↓
EAST AFRICA
  ↓
DESTINATIONS
  ↓
UGANDA
KENYA
TANZANIA
RWANDA
  ↓
SAFARI EXPERIENCES
  ↓
WILDLIFE
GORILLA TREKKING
BIG FIVE
MIGRATION
MOUNTAINS
CULTURE
BIRDING
  ↓
CONTINUE EXPLORING
```

This should feel like one continuous premium editorial experience.

Do not make it feel like three unrelated website sections.

---

# IMPORTANT IMPLEMENTATION RULE

Before coding:

Inspect the existing implementation from Phases 01–04.

Do not rewrite working components unnecessarily.

Do not replace the existing:

* design system
* navigation
* hero
* Earth
* responsive architecture

Build on them.

---

# PART A

# PHASE 05 — CINEMATIC SCROLL STORYTELLING

## 1. OBJECTIVE

Connect the existing hero and 3D Earth to the rest of the website using sophisticated scroll-driven storytelling.

The user should feel like they are traveling from:

**Earth → Africa → East Africa → Safari**

rather than simply scrolling through ordinary sections.

---

# 2. TECHNOLOGY

Use the existing animation stack:

* Lenis
* GSAP
* ScrollTrigger
* React
* Three.js
* React Three Fiber

Do not introduce another scrolling library.

Do not create multiple competing smooth-scroll systems.

---

# 3. LENIS + GSAP INTEGRATION

Integrate Lenis correctly with GSAP ScrollTrigger.

The implementation must avoid:

* duplicate animation loops
* scroll synchronization bugs
* excessive React state updates
* memory leaks

Ensure:

```text
Lenis
   ↓
GSAP ticker
   ↓
ScrollTrigger
   ↓
3D camera / section animations
```

works consistently.

---

# 4. EARTH SCROLL STORY

The major scroll sequence should conceptually be:

```text
EARTH
  ↓
slow rotation
  ↓
AFRICA enters visual focus
  ↓
camera moves toward Africa
  ↓
East Africa becomes emphasized
  ↓
camera settles
  ↓
destination experience begins
```

Do not make the camera move too quickly.

The animation should feel cinematic.

---

# 5. SCROLL-DRIVEN CAMERA

The Earth camera should respond to scroll progress.

Use GSAP/ScrollTrigger.

Create a controlled sequence.

Conceptual timeline:

```text
0%
Global Earth

20%
Africa appears

40%
Camera approaches Africa

60%
East Africa becomes prominent

80%
East Africa destination markers appear

100%
Transition out of globe
```

These percentages are conceptual.

Tune the actual timing based on visual quality.

---

# 6. PINNED EARTH SECTION

Consider using a pinned section while the Earth story plays.

Conceptually:

```text
┌──────────────────────────────┐
│                              │
│        3D EARTH              │
│                              │
│      EAST AFRICA             │
│                              │
└──────────────────────────────┘
       ↑
       │
    user scrolls
       │
       ↓
camera/story changes
```

The Earth should remain visually stable while the story progresses.

Do not make the entire page feel locked.

The pinned section should eventually release naturally.

---

# 7. SCROLL PROGRESS

Use scroll progress rather than arbitrary scroll events.

Avoid code like:

```ts
window.addEventListener("scroll", ...)
```

for every animation.

Use ScrollTrigger timelines wherever possible.

---

# 8. CAMERA MOVEMENT

The camera should move smoothly.

Avoid:

* sudden jumps
* shaky camera
* aggressive zoom
* excessive rotation

Use easing appropriate for cinematic movement.

---

# 9. EAST AFRICA REVEAL

When the camera reaches East Africa:

Introduce subtle visual emphasis.

Possible:

* warm location glow
* subtle markers
* atmospheric highlight
* geographic focus
* elegant labels

The effect should feel like:

**"This is where your adventure begins."**

not like a video game map.

---

# 10. DESTINATION MARKERS

Introduce four primary destination markers:

```text
UGANDA
KENYA
TANZANIA
RWANDA
```

Use restrained visual markers.

Each marker should have:

* location
* country name
* subtle indicator

Do not clutter the globe.

---

# 11. MARKER ANIMATION

Markers should appear sequentially or naturally as the camera arrives.

Use:

* fade
* scale
* opacity
* subtle movement

Do not make them pulse aggressively.

---

# 12. SCROLL TRANSITION OUT OF EARTH

When the Earth sequence is complete:

transition toward the destination content.

Possible:

```text
Earth
 ↓
East Africa
 ↓
full-screen destination image
 ↓
Uganda
```

The transition should feel intentional.

Do not simply jump from the canvas to a normal white section.

---

# 13. MOBILE SCROLL STORY

This is critical.

Do NOT simply run the desktop ScrollTrigger sequence on mobile.

Mobile should have a simplified version.

Possible:

```text
Earth
 ↓
Africa
 ↓
East Africa
 ↓
destination reveal
```

Reduce:

* camera distance
* animation complexity
* particle effects
* pinned duration
* WebGL workload

Maintain the story.

---

# 14. REDUCED MOTION

Respect:

`prefers-reduced-motion`

If enabled:

* disable pinned cinematic movement where necessary
* remove dramatic camera animations
* reduce transitions
* provide static destination progression

The content must remain fully accessible.

---

# PART B

# PHASE 06 — DESTINATIONS

# 15. DESTINATION EXPERIENCE

After the Earth sequence, introduce the destinations.

Initial destinations:

* Uganda
* Kenya
* Tanzania
* Rwanda

Do not claim the company operates a destination unless confirmed by actual company content.

These can initially represent the East African travel region.

---

# 16. DESTINATION INTRODUCTION

Create an editorial section introducing the region.

Potential concept:

```text
EAST AFRICA

A continent of wild landscapes,
ancient forests and unforgettable
encounters.
```

Do not necessarily use this exact copy.

Write concise, premium copy that does not make unverifiable claims.

---

# 17. DESTINATION LAYOUT

Do NOT use a boring:

```text
[image] [text]

[image] [text]

[image] [text]
```

Instead create an editorial composition.

Possible layouts:

* large asymmetric image
* overlapping typography
* horizontal destination panels
* full-screen destination cards
* image reveal
* horizontal scroll on desktop
* vertical storytelling on mobile

Choose the design that best fits the existing visual system.

---

# 18. UGANDA

Create a destination presentation for Uganda.

Potential themes:

* gorilla trekking
* rainforest
* wildlife
* mountains
* lakes
* primates

Do not invent exact statistics.

Use only factual, general descriptions unless verified company content exists.

---

# 19. KENYA

Potential themes:

* savanna
* wildlife
* Maasai Mara
* landscapes
* cultural experiences

Avoid fabricated company-specific claims.

---

# 20. TANZANIA

Potential themes:

* Serengeti
* wildlife
* Ngorongoro
* Kilimanjaro
* safari landscapes

Keep content concise.

---

# 21. RWANDA

Potential themes:

* mountain landscapes
* gorilla trekking
* forests
* wildlife
* cultural experiences

Avoid unsupported company claims.

---

# 22. DESTINATION DATA ARCHITECTURE

Do not hard-code destination content directly into visual components.

Create typed structured data.

Conceptually:

```ts
type Destination = {
  slug: string;
  name: string;
  country: string;
  tagline: string;
  description: string;
  heroImage: string;
  highlights: string[];
};
```

Then:

```ts
const destinations: Destination[] = [...]
```

Use this data to render the UI.

---

# 23. DESTINATION COMPONENT ARCHITECTURE

Create modular components.

Possible:

```text
components/destinations/

DestinationsSection.tsx
DestinationCard.tsx
DestinationPanel.tsx
DestinationMarker.tsx
DestinationReveal.tsx
```

Use the existing architecture if it already provides a better structure.

Do not create unnecessary abstractions.

---

# 24. DESTINATION INTERACTION

On desktop, destination cards can support:

* hover image zoom
* text reveal
* subtle movement
* arrow animation
* image transition

On mobile:

Use simpler touch-friendly interactions.

Do not rely on hover for important information.

---

# 25. DESTINATION IMAGES

Use supplied project images where available.

Prioritize:

* high-resolution wildlife
* landscapes
* forests
* mountains
* safari scenes

Do not stretch images.

Use proper:

* aspect ratios
* object positioning
* responsive image sizes

---

# 26. IMAGE REVEALS

Use cinematic image reveal effects.

Examples:

```text
masked image
    ↓
reveals during scroll
```

or:

```text
image starts slightly zoomed
    ↓
settles into position
```

Keep animations subtle.

---

# 27. DESTINATION NAVIGATION

The destination section should allow users to explore.

Potential CTA:

**EXPLORE UGANDA**

**EXPLORE KENYA**

etc.

If detailed pages do not exist yet, structure links cleanly for future routes.

---

# PART C

# PHASE 07 — SAFARI EXPERIENCES

# 28. OBJECTIVE

After destinations, introduce the actual experiences travelers can have.

This section should communicate emotion and possibility.

It should answer:

**What can I experience in East Africa?**

---

# 29. EXPERIENCE CATEGORIES

Create initial categories:

### Gorilla Trekking

Rainforest and primate experiences.

### Wildlife Safaris

Wildlife viewing across East African landscapes.

### Big Five

Lion, leopard, elephant, buffalo and rhino experiences.

### Great Migration

Migration-focused safari experiences.

### Mountain Adventures

Mountain and highland experiences.

### Cultural Experiences

Local communities, traditions and cultural discovery.

### Bird Watching

East Africa's diverse birdlife.

### Forest & Nature

Rainforests, lakes, forests and natural landscapes.

These are content categories, not claims about specific services offered by the company.

---

# 30. EXPERIENCE DATA

Create structured data.

Conceptual:

```ts
type SafariExperience = {
  slug: string;
  title: string;
  shortDescription: string;
  image: string;
  category?: string;
};
```

Keep content separate from UI.

---

# 31. EXPERIENCE SECTION DESIGN

Do not use a generic grid of eight identical cards.

Instead create an editorial layout.

Possible:

```text
        GORILLA
        TREKKING

WILDLIFE              BIG FIVE

        [ LARGE IMAGE ]

MOUNTAINS              CULTURE

        MIGRATION
```

Or another asymmetric composition.

The final layout should be visually sophisticated.

---

# 32. FEATURED EXPERIENCE

Choose one experience to act as the visual anchor.

Potentially:

**Gorilla Trekking**

because it strongly represents East African adventure.

However, if project assets suggest another experience is stronger, choose accordingly.

Do not claim it is the company's most popular experience unless verified.

---

# 33. EXPERIENCE CARDS

Cards should include:

* image
* title
* short description
* subtle CTA

Do not overload them with information.

The detailed safari package system belongs to Phase 08.

---

# 34. EXPERIENCE ANIMATION

Use scroll-based reveals:

* image clipping
* opacity
* subtle scale
* text movement
* stagger

Do not animate every element independently.

Use coordinated timelines.

---

# 35. EXPERIENCE IMAGE HOVER

Desktop:

image subtly zooms.

Text shifts slightly.

Arrow moves.

Mobile:

do not rely on hover.

Use touch-friendly interaction.

---

# 36. SECTION TRANSITIONS

The transition should flow:

```text
DESTINATIONS
      ↓
regional imagery
      ↓
EXPERIENCES
      ↓
individual adventures
```

Avoid abrupt color changes.

Use the brand palette to connect the sections.

---

# 37. VISUAL STORYTELLING

The page should progressively move from:

```text
PLANET
```

to:

```text
CONTINENT
```

to:

```text
REGION
```

to:

```text
DESTINATION
```

to:

```text
EXPERIENCE
```

This is the central storytelling principle.

---

# 38. TYPOGRAPHIC STORY

Use typography to reinforce scale.

Earth:

large / minimal

Africa:

bold editorial

East Africa:

regional focus

Destination:

large location title

Experience:

emotional / descriptive

Avoid excessive text.

---

# 39. COLOR TRANSITIONS

Use controlled color progression.

Possible:

```text
Dark space
    ↓
Deep forest
    ↓
Earth / sand
    ↓
Ivory
    ↓
Forest
```

Do not force these colors if they conflict with Phase 01.

---

# 40. SECTION SPACING

Use generous vertical spacing.

This is a premium website.

Do not compress sections to fit more content.

Whitespace is part of the design.

---

# 41. RESPONSIVE DESIGN

Create intentionally different compositions.

Desktop:

* immersive
* asymmetric
* large imagery
* complex animation

Tablet:

* simplified layout
* reduced animation

Mobile:

* vertical storytelling
* large readable typography
* optimized images
* simplified motion

Test:

```text
320px
375px
390px
414px
768px
820px
1024px
1280px
1440px
1920px
```

---

# 42. MOBILE PERFORMANCE

On mobile:

Reduce:

* WebGL complexity
* ScrollTrigger count
* image sizes
* animation density
* simultaneous effects

Do not run expensive animation continuously when it is not visible.

Use viewport-aware activation.

---

# 43. INTERSECTION / VISIBILITY

Where possible, activate expensive animations only when sections are near the viewport.

Do not keep every section running an animation loop.

---

# 44. ACCESSIBILITY

Ensure:

* proper heading hierarchy
* meaningful alt text
* keyboard navigation
* visible focus
* no hover-only information
* reduced-motion support
* sufficient contrast

Do not put critical destination information only inside animation.

---

# 45. SEO

Each destination and experience should have meaningful semantic structure.

Prepare the architecture for future routes:

```text
/destinations
/destinations/uganda
/destinations/kenya
/destinations/tanzania
/destinations/rwanda

/experiences
/experiences/gorilla-trekking
/experiences/wildlife
/experiences/big-five
```

Do not necessarily create all individual routes in this phase.

The architecture should make them easy to add.

---

# 46. CONTENT RULE

Do not fabricate:

* testimonials
* prices
* awards
* company statistics
* company history
* certifications
* partnerships
* customer counts
* years of operation

Use general destination/experience descriptions only.

---

# 47. NO GENERIC TEMPLATE SECTIONS

Do NOT create:

```text
Why Choose Us
3 Columns
Icon
Text
Icon
Text
Icon
Text
```

unless there is an actual content reason.

This website should feel editorial.

---

# 48. PERFORMANCE ARCHITECTURE

Avoid turning the entire homepage into a client component.

Use:

Server Components for:

* static content
* destination data
* experience data
* page structure

Client Components for:

* WebGL
* interactive cards
* animation
* scroll effects

---

# 49. COMPONENT ARCHITECTURE

A possible architecture:

```text
src/components/

story/

  StoryController.tsx
  StoryProgress.tsx
  EarthStory.tsx
  AfricaReveal.tsx
  EastAfricaReveal.tsx

destinations/

  DestinationsSection.tsx
  DestinationCard.tsx
  DestinationGrid.tsx
  DestinationReveal.tsx

experiences/

  ExperiencesSection.tsx
  FeaturedExperience.tsx
  ExperienceCard.tsx
  ExperienceGrid.tsx
```

Adapt this to the existing architecture.

---

# 50. GSAP CLEANUP

Every GSAP animation must be properly scoped.

Use GSAP context or equivalent cleanup.

When navigating away:

* kill ScrollTriggers
* remove timelines
* remove listeners

Avoid memory leaks.

---

# 51. SCROLLTRIGGER CLEANUP

Do not create duplicate ScrollTriggers during:

* hot reload
* route changes
* component remounts

Ensure proper cleanup.

---

# 52. LENIS CLEANUP

If the current application initializes Lenis globally:

reuse it.

Do not create another Lenis instance inside each section.

---

# 53. 3D CLEANUP

Do not recreate the Earth unnecessarily when scrolling between sections.

Reuse the existing Earth scene where appropriate.

Keep WebGL isolated.

---

# 54. TRANSITION QUALITY

The transition between the Earth and destination section is one of the most important parts.

It should feel like:

```text
🌍

The world

↓

Africa

↓

East Africa

↓

Uganda

↓

Gorilla / wildlife

↓

Adventure
```

The visitor should feel progressively closer to the destination.

---

# 55. FINAL SECTION OF THIS PHASE

End Phase 07 with a strong transition into the future safari package section.

Possible message:

**Your next adventure is closer than you think.**

Do not build the safari package system yet.

Create only the visual transition.

---

# 56. DO NOT IMPLEMENT PHASE 08

Do NOT create:

* booking cards with prices
* package database
* detailed itineraries
* booking forms
* availability
* payment
* reservation logic

Those belong to the next phase.

---

# 57. TESTING

Run:

```bash
pnpm lint
```

Run TypeScript validation.

Then:

```bash
pnpm build
```

All must pass.

Fix all errors before completion.

---

# 58. VISUAL QA

Actually inspect the rendered application.

Check:

### Hero → Earth

Is the transition natural?

### Earth → Africa

Does the camera movement feel cinematic?

### Africa → East Africa

Is the geographic focus clear?

### East Africa → Destinations

Does the transition feel intentional?

### Destinations → Experiences

Does the storytelling continue naturally?

### Mobile

Does the experience remain usable?

---

# 59. PERFORMANCE QA

Pay special attention to:

* GPU usage
* frame rate
* image loading
* JavaScript bundle
* WebGL
* scroll smoothness
* mobile memory
* animation count

Do not sacrifice usability for visual effects.

---

# 60. FINAL QUALITY BAR

The finished experience should feel like:

**an interactive visual journey through East Africa.**

The user should feel:

```text
"I am discovering Africa."
```

not:

```text
"I am scrolling through a website."
```

The website should communicate:

**Adventure**
+
**Nature**
+
**Luxury**
+
**Discovery**
+
**East Africa**
+
**Trust**

through design rather than excessive text.

---

# 61. GIT CHECKPOINT

After all three phases are complete and verified:

Create:

```text
feat: add cinematic storytelling destinations and experiences
```

Do not commit unrelated changes.

---

# 62. FINAL REPORT

At completion report:

1. Files created/modified.
2. Scroll storytelling implementation.
3. Lenis/GSAP/ScrollTrigger integration.
4. Earth camera storytelling.
5. Africa/East Africa transition.
6. Destination implementation.
7. Experience implementation.
8. Responsive behavior.
9. Mobile optimization.
10. Accessibility.
11. Performance optimizations.
12. Lint result.
13. TypeScript result.
14. Production build result.
15. Git commit hash.

Then STOP.

Do not automatically begin Phase 08.

---

# FINAL PRINCIPLE

The entire experience must tell one story:

**FROM THE WORLD → TO AFRICA → TO EAST AFRICA → TO YOUR ADVENTURE.**

Every animation, image, section and transition should reinforce that story.

Do not add an effect simply because it is technically possible.

Every effect must serve the story.
