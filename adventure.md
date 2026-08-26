# Adventure Safaris East Africa — Master Production Design & Engineering Specification

## 1. PROJECT IDENTITY

You are working on the production website for:

**Adventure Safaris East Africa**

GitHub repository:

`https://github.com/brunocoder256/adventure-safaris-east-africa.git`

The application is already connected to Railway and has a successful production build.

Local project:

`E:\adventure-safaris`

This is NOT a generic tourism template.

The objective is to create a premium, cinematic, modern East African safari website with an immersive visual experience comparable to high-end international travel brands and advanced interactive WebGL websites.

The website must feel:

* premium
* adventurous
* cinematic
* elegant
* trustworthy
* modern
* African
* immersive
* fast
* highly responsive
* production-ready

Do not create a generic Bootstrap-style travel website.

---

# 2. EXISTING TECHNOLOGY

The project already uses:

* Next.js
* TypeScript
* App Router
* Tailwind CSS
* ESLint
* Three.js
* React Three Fiber
* @react-three/drei
* GSAP
* GSAP ScrollTrigger
* Lenis
* Motion

Do not replace the existing stack.

Do not introduce unnecessary frameworks.

Before changing architecture, inspect the existing project.

---

# 3. IMPORTANT ENGINEERING RULE

Work incrementally.

DO NOT attempt to build the entire website in one giant implementation.

Work in phases.

After completing each phase:

1. Run lint.
2. Run TypeScript validation.
3. Run production build.
4. Fix all errors.
5. Verify responsive behavior.
6. Keep the application runnable.
7. Make a clean Git commit.

Never leave the project in a broken state.

Do not remove existing working functionality just to simplify implementation.

---

# 4. BRAND DIRECTION

The brand is:

**Adventure Safaris East Africa**

The visual identity should communicate:

* East African wilderness
* exploration
* luxury adventure
* nature
* authenticity
* discovery
* professional safari expertise

Use the existing Adventure Safaris East Africa logo/assets where appropriate.

Do not redesign the logo unless specifically instructed.

Do not distort the logo.

Do not place the logo on visually noisy backgrounds without providing adequate contrast.

---

# 5. COLOR SYSTEM

Develop a sophisticated natural color palette.

Primary direction:

* deep forest green
* dark wilderness green
* warm savanna gold
* muted earth orange
* sand
* ivory/off-white
* charcoal
* subtle warm brown

Avoid excessive bright yellow.

Avoid neon green.

Avoid oversaturated colors.

The site should feel luxurious rather than cartoonish.

Create the colors as reusable design tokens rather than scattering arbitrary hex values throughout components.

---

# 6. TYPOGRAPHY

Use a sophisticated typography system.

Typography should have:

* elegant large display headings
* highly readable body text
* strong hierarchy
* generous spacing
* responsive sizing

Use modern web-safe or Google-compatible fonts where appropriate.

Do not use excessive font weights.

Large headings should feel editorial and cinematic.

Example visual hierarchy:

ADVENTURE

SAFARIS

EAST AFRICA

with carefully controlled typography rather than excessive decorative effects.

---

# 7. DESIGN PHILOSOPHY

The website should combine:

Photography
+
Video
+
Typography
+
Whitespace
+
Subtle motion
+
3D
+
Interactive storytelling

Do NOT make every section 3D.

3D should be strategically used where it creates genuine visual impact.

The website should still look beautiful if WebGL is unavailable.

---

# 8. HOMEPAGE EXPERIENCE

Build the homepage as a cinematic story.

Recommended structure:

## SECTION 01 — HERO

Full viewport hero.

Use a high-quality safari/wilderness visual.

The hero should include:

* Adventure Safaris East Africa branding
* strong headline
* short supporting statement
* primary CTA
* secondary exploration CTA
* subtle scroll indicator

Example conceptual headline:

"YOUR EAST AFRICAN ADVENTURE BEGINS HERE."

Do not necessarily use this exact wording if a better brand-focused headline is appropriate.

Hero should feel premium and spacious.

Use subtle entrance animations.

Avoid excessive animation on initial load.

---

# 9. 3D EARTH EXPERIENCE

This is one of the signature features of the website.

Create a high-quality interactive 3D Earth using:

* Three.js
* React Three Fiber
* Drei

The experience should conceptually work like:

FULL EARTH

↓

rotate / reveal Africa

↓

zoom toward Africa

↓

focus on East Africa

↓

highlight safari destinations

The Earth should not feel like a cheap spinning globe.

It should feel cinematic.

Use:

* realistic lighting
* subtle atmosphere
* controlled rotation
* camera transitions
* soft glow
* realistic surface treatment
* subtle cloud/atmosphere effects if performance allows

Avoid excessive bloom or visual effects.

---

# 10. 3D PERFORMANCE

The 3D system must be production-aware.

Implement WebGL capability detection.

Use graceful fallback behavior.

Desktop:

Full 3D experience.

Tablet:

Reduced complexity.

Mobile:

Optimized 3D or high-quality fallback depending on device capabilities.

Do not force expensive WebGL rendering on low-powered devices.

Do not load large 3D assets before they are needed.

Use dynamic imports for heavy client-side 3D components.

Avoid blocking the initial page render.

---

# 11. CAMERA STORYTELLING

The Earth should not simply rotate continuously.

Create controlled cinematic movement.

Potential sequence:

1. Earth appears.
2. Earth rotates slowly.
3. Africa enters view.
4. Camera begins moving toward Africa.
5. East Africa becomes emphasized.
6. Safari destinations appear.
7. User can interact with the globe.
8. Scroll can influence the camera/story progression.

Use GSAP and ScrollTrigger where appropriate.

Do not create motion that makes the website difficult to use.

---

# 12. SMOOTH SCROLLING

Use Lenis.

Integrate Lenis correctly with GSAP ScrollTrigger.

Do not create competing animation loops.

Make sure:

* scrolling remains responsive
* touch scrolling works
* mobile scrolling remains natural
* reduced-motion users are respected

---

# 13. DESTINATIONS

Create an immersive destination section.

Initial East African destinations can include:

Uganda

Kenya

Tanzania

Rwanda

Do not invent fake business information.

Use placeholder content only where actual company content is unavailable.

The design should allow destinations to later become CMS/database-driven.

Each destination should support:

* location
* description
* hero image
* safari experiences
* wildlife
* activities
* duration
* CTA

---

# 14. SAFARI EXPERIENCES

Create visually rich experience sections.

Potential categories:

* Gorilla Trekking
* Big Five Safaris
* Wildlife Safaris
* Great Migration
* Mountain Adventures
* Cultural Experiences
* Bird Watching
* Nature & Forest Experiences

Use real supplied assets when available.

Do not fabricate testimonials, statistics, awards, years of experience, prices, certifications, or company claims.

Use clearly marked placeholders where real information is unavailable.

---

# 15. SAFARI PACKAGE CARDS

Create premium safari cards.

Cards should support:

* image
* safari name
* location
* duration
* experience tags
* short description
* price when available
* CTA

Do not make every card identical.

Use subtle hover movement.

Desktop can use horizontal layouts or immersive grids.

Mobile should become clean vertical cards.

---

# 16. CINEMATIC IMAGE SECTIONS

Use large editorial image sections.

Examples:

Uganda rainforest

Savanna

Elephants

Gorillas

Lions

Mountains

Sunrise/sunset

Safari vehicles

Do not overuse parallax.

Use subtle image scale/reveal effects.

Images should feel like photography rather than decorative backgrounds.

---

# 17. NAVIGATION

Create a premium navigation system.

Desktop:

* logo
* Destinations
* Safaris
* Experiences
* About
* Contact
* Plan Your Safari CTA

Mobile:

* compact logo
* menu trigger
* animated full-screen/mobile navigation

Navigation should transition smoothly between transparent hero state and solid/scrolled state.

Ensure strong contrast.

---

# 18. INTERACTION DESIGN

Use Motion/GSAP for:

* page transitions
* menu animation
* card hover
* image reveals
* section entrances
* button interactions
* navigation transitions
* scroll-linked storytelling

Animations must be purposeful.

Avoid:

* excessive bouncing
* random floating elements
* unnecessary rotating text
* excessive blur
* excessive glowing
* animation on every element

The website should feel expensive, not busy.

---

# 19. MICROINTERACTIONS

Create polished microinteractions.

Examples:

CTA button:

normal
→ hover
→ subtle arrow movement

Destination card:

normal
→ image scale
→ content movement
→ subtle overlay

Navigation:

transparent
→ scroll
→ refined background

Cursor effects may be used on desktop only if they improve the experience.

Never allow custom cursor effects to interfere with accessibility.

---

# 20. RESPONSIVE DESIGN

This is mandatory.

Do NOT simply shrink the desktop design.

Create intentional layouts for:

* large desktop
* desktop
* tablet
* mobile

Test at minimum:

320px
375px
390px
414px
768px
1024px
1280px
1440px
1920px

Requirements:

* no horizontal scrolling
* no clipped text
* no overlapping sections
* no broken navigation
* no oversized images
* no WebGL overflow
* no fixed elements covering content
* readable typography
* touch-friendly controls

---

# 21. ACCESSIBILITY

Implement:

* semantic HTML
* keyboard navigation
* visible focus states
* alt text
* appropriate button labels
* sufficient contrast
* reduced-motion support
* accessible navigation
* correct heading hierarchy

Respect:

`prefers-reduced-motion`

When reduced motion is enabled:

* disable cinematic camera movement
* reduce parallax
* reduce transition duration
* avoid unnecessary animation

---

# 22. PERFORMANCE

Performance is a first-class requirement.

Optimize:

* images
* fonts
* JavaScript
* WebGL
* videos
* third-party scripts

Use:

* Next.js Image
* lazy loading
* dynamic imports
* code splitting
* compressed media
* appropriate caching

Do not import Three.js into components that do not need it.

Do not make the entire application a client component.

Use Server Components wherever possible.

---

# 23. IMAGE SYSTEM

Organize assets cleanly.

Use:

`public/images/`

Create meaningful filenames.

Avoid filenames such as:

`images (1).jfif`

Rename assets into descriptive names when appropriate.

Example:

`safari-elephant.jpg`

`bwindi-gorilla.jpg`

`serengeti-landscape.jpg`

`uganda-safari.jpg`

Do not delete the original assets without verifying their use.

Use the supplied Adventure Safaris assets as the primary starting point.

---

# 24. VIDEO SYSTEM

Design the architecture to support:

* hero videos
* destination videos
* safari experience videos

Videos must:

* load efficiently
* have poster images
* avoid blocking page rendering
* support mobile alternatives
* respect reduced motion/data-saving considerations

Do not automatically download huge video files on mobile.

---

# 25. SEO

Implement a professional SEO foundation.

Include:

* title
* description
* Open Graph metadata
* Twitter/X metadata where appropriate
* canonical URLs where appropriate
* favicon
* semantic structure

Create reusable metadata configuration.

Initial homepage title should communicate the brand clearly.

Do not keyword-stuff.

---

# 26. PROJECT ARCHITECTURE

Keep components modular.

Recommended structure:

src/

app/

components/

navigation/

hero/

globe/

destinations/

experiences/

safari/

gallery/

testimonials/

cta/

footer/

animations/

ui/

lib/

hooks/

types/

config/

Do not create giant 1,000+ line components.

Break complex experiences into manageable components.

---

# 27. 3D ARCHITECTURE

Create isolated 3D components.

Example conceptual structure:

components/globe/

EarthScene.tsx

Earth.tsx

EarthAtmosphere.tsx

EarthCamera.tsx

EastAfricaMarker.tsx

GlobeFallback.tsx

Do not put all 3D logic inside page.tsx.

---

# 28. ANIMATION ARCHITECTURE

Centralize reusable animation utilities.

Do not scatter complicated GSAP timelines everywhere.

Use reusable utilities/hooks where appropriate.

GSAP timelines must be cleaned up correctly when components unmount.

Avoid memory leaks.

---

# 29. DATA ARCHITECTURE

Even though this is initially a marketing website, structure content so that later it can come from:

CMS

or

NestJS/PostgreSQL API.

Do not hard-code business logic directly into visual components.

Use typed data objects.

Example conceptual type:

SafariPackage

Destination

Experience

Testimonial

---

# 30. FUTURE BACKEND COMPATIBILITY

Do not implement a backend yet unless explicitly instructed.

However, architecture must allow future integration with:

NestJS

Prisma

PostgreSQL

Booking system

Contact/inquiry system

CMS

Admin dashboard

Payments

Do not tightly couple the UI to mock data.

---

# 31. WHATSAPP / CONTACT

Prepare the UI architecture for future:

* WhatsApp inquiry
* phone
* email
* booking inquiry
* contact form

Do not invent actual contact details.

Use clearly identifiable placeholders until real business information is provided.

---

# 32. DESIGN QUALITY BAR

The result should look closer to:

premium international safari company

than:

local tourism template.

Use:

* large photography
* editorial typography
* restrained color
* strong whitespace
* cinematic transitions
* elegant cards
* sophisticated navigation
* immersive storytelling

Do not use generic stock-template sections such as:

"Welcome to our website"

"Why choose us"

"Our services"

with repetitive three-column cards unless the content genuinely requires it.

---

# 33. IMPORTANT: DO NOT INVENT COMPANY INFORMATION

Never invent:

* company history
* founding year
* awards
* certifications
* number of travelers
* number of years
* destinations actually operated
* prices
* customer testimonials
* physical address
* phone number
* email
* partnerships

Use placeholders where information is missing.

---

# 34. IMPLEMENTATION PHASES

Follow this order.

## PHASE 01 — Design System

Implement:

* color tokens
* typography
* spacing
* global styles
* responsive foundations
* button system
* container system
* base UI components

Then:

lint

typecheck

build

---

## PHASE 02 — Navigation

Implement:

* desktop navigation
* mobile navigation
* hero transparent state
* scroll state
* mobile menu animation

Then test all breakpoints.

---

## PHASE 03 — Cinematic Hero

Implement:

* hero layout
* supplied imagery
* typography
* CTA
* entrance animation
* responsive behavior

Do not implement the Earth yet.

---

## PHASE 04 — 3D Earth

Implement:

* React Three Fiber scene
* Earth
* lighting
* atmosphere
* camera
* controls
* East Africa focus
* responsive performance
* fallback

Then integrate with scrolling.

---

## PHASE 05 — Scroll Storytelling

Implement:

* Lenis
* GSAP
* ScrollTrigger
* cinematic transitions
* image reveals
* camera progression

Ensure mobile remains usable.

---

## PHASE 06 — Destinations

Implement:

* Uganda
* Kenya
* Tanzania
* Rwanda

Use structured typed data.

---

## PHASE 07 — Experiences

Implement:

* wildlife
* gorilla trekking
* Big Five
* migration
* mountains
* culture
* nature

---

## PHASE 08 — Safari Packages

Create the package system and visual cards.

---

## PHASE 09 — Final CTA + Footer

Create a strong final conversion section.

---

## PHASE 10 — Production Hardening

Verify:

* lint
* TypeScript
* production build
* responsive layout
* accessibility
* performance
* reduced motion
* WebGL fallback
* SEO
* image optimization

---

# 35. GIT WORKFLOW

After each completed phase:

Run:

`pnpm lint`

Run TypeScript validation.

Run:

`pnpm build`

Then commit with meaningful messages.

Examples:

`feat: establish safari design system`

`feat: build cinematic navigation`

`feat: add immersive safari hero`

`feat: add interactive earth experience`

`feat: add destination storytelling`

Do not make one giant commit containing the entire website.

---

# 36. RAILWAY COMPATIBILITY

The application is already deployed on Railway.

Do not break the existing deployment.

Every major change must continue to pass:

`pnpm build`

Do not introduce local-only assumptions.

Do not use filesystem paths that only work on Windows.

Do not hard-code:

`E:\adventure-safaris`

inside application code.

The production application must work on Linux/Railway.

---

# 37. FINAL QUALITY REQUIREMENT

Before declaring a phase complete, inspect the actual rendered website.

Do not rely only on compilation.

Check:

* visual hierarchy
* spacing
* mobile layout
* desktop layout
* animation smoothness
* text overflow
* image quality
* navigation behavior
* accessibility
* performance

If something looks like a generic template, improve it.

If an animation exists only because it is technically possible, remove it.

The goal is:

**Premium + immersive + elegant + fast + usable.**

Not:

**maximum animations.**

---

# 38. FIRST TASK — START NOW

Begin with **PHASE 01 ONLY**.

Do not implement the entire website.

First inspect the existing project structure and assets.

Then implement the global Adventure Safaris East Africa design system.

Do not ask me to choose between multiple generic designs.

Make strong professional design decisions based on the specification above.

After Phase 01 is complete:

1. Run lint.
2. Run TypeScript validation.
3. Run production build.
4. Report exactly what was changed.
5. Do not proceed automatically to Phase 02.

The project must remain production-ready at the end of Phase 01.
