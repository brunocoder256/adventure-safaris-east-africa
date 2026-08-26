# Adventure Safaris East Africa — Phase 02: Premium Navigation System

You are continuing development of the production website for:

**Adventure Safaris East Africa**

Project:

`E:\adventure-safaris`

The project is already connected to GitHub and Railway.

Phase 01 — Design System — has been completed.

Your task now is to implement **PHASE 02 ONLY: the premium responsive navigation system**.

Do not implement Phase 03 or any later phase.

---

# 1. FIRST: INSPECT THE EXISTING PROJECT

Before modifying anything:

* inspect the current project structure
* inspect the existing design tokens
* inspect the global CSS
* inspect existing components
* inspect the existing logo/assets
* inspect the current layout
* inspect any existing animation utilities

Reuse the existing design system created during Phase 01.

Do not unnecessarily replace existing styles or architecture.

---

# 2. NAVIGATION DESIGN GOAL

The navigation should feel like the navigation of a premium international adventure/luxury travel brand.

It must be:

* elegant
* minimal
* cinematic
* responsive
* highly usable
* accessible
* fast
* visually refined

Do NOT create a generic Bootstrap navigation bar.

Avoid:

* excessive borders
* excessive shadows
* giant navigation bars
* unnecessary gradients
* overly rounded UI
* excessive animation

The navigation should complement the future cinematic hero.

---

# 3. DESKTOP NAVIGATION

Create a desktop navigation approximately structured as:

```text
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│  LOGO       DESTINATIONS   SAFARIS   EXPERIENCES   ABOUT     │
│                                                   PLAN SAFARI │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

Actual layout can be improved based on the existing design system.

Navigation items:

* Destinations
* Safaris
* Experiences
* About
* Contact

Primary CTA:

**Plan Your Safari**

Use appropriate links/placeholders.

Do not invent URLs for pages that don't yet exist.

If pages don't exist yet, structure the links so they can easily be connected later.

---

# 4. LOGO

Use the existing Adventure Safaris East Africa logo from the project assets.

Do not recreate the logo.

Do not alter its proportions.

Do not distort it.

Do not unnecessarily place a colored box around it.

Make sure the logo remains readable at desktop and mobile sizes.

Use an optimized image format where appropriate.

If the existing filename is poorly named, it may be renamed to a clean descriptive filename.

---

# 5. HERO / TRANSPARENT STATE

The navigation must be designed to work with the future cinematic hero.

Initially support a transparent/overlay state:

```text
      LOGO

DESTINATIONS  SAFARIS  EXPERIENCES  ABOUT     PLAN YOUR SAFARI
```

The navigation should sit naturally over a future full-screen image/video hero.

Use appropriate contrast.

Do not add a permanent opaque background over the hero.

---

# 6. SCROLL STATE

When the user scrolls down, transition the navigation into a refined solid/frosted state.

Conceptually:

Initial:

```text
transparent
```

Scrolled:

```text
┌────────────────────────────────────────────────────┐
│ LOGO   DESTINATIONS ...              PLAN SAFARI   │
└────────────────────────────────────────────────────┘
```

The scrolled state may use:

* deep forest green
* dark translucent background
* subtle backdrop blur
* subtle border
* subtle shadow if necessary

Keep the effect elegant.

Do not make the navigation visually heavy.

---

# 7. NAVIGATION HEIGHT

Use a responsive navigation height.

Do not hard-code one height that looks good only on one screen size.

Desktop should feel spacious.

Mobile should be compact.

Make sure content isn't accidentally hidden behind the fixed/sticky navigation.

---

# 8. STICKY BEHAVIOR

The navigation should remain available while scrolling.

Use either:

* fixed
* sticky

depending on what best fits the existing architecture.

Do not allow it to jump or change layout dimensions unexpectedly.

---

# 9. DESKTOP HOVER INTERACTIONS

Add subtle hover interactions.

For navigation links:

Normal:

```text
Destinations
```

Hover:

```text
Destinations
      ↑
 subtle visual indicator
```

Possible effects:

* subtle underline animation
* slight opacity change
* small indicator
* very subtle movement

Do NOT use exaggerated animations.

Keep transitions fast and smooth.

---

# 10. CTA BUTTON

Create a premium CTA:

**PLAN YOUR SAFARI**

The CTA should use the project's design tokens.

It should have:

* clear hierarchy
* strong contrast
* subtle hover animation
* accessible focus state

Potential interaction:

```text
PLAN YOUR SAFARI →
```

On hover, the arrow can move slightly.

Keep it subtle.

---

# 11. MOBILE NAVIGATION

Create a completely intentional mobile navigation.

Do not simply shrink the desktop navigation.

Mobile header should contain:

```text
┌────────────────────────────────────┐
│ LOGO                         ☰      │
└────────────────────────────────────┘
```

The exact layout should follow the brand system.

The menu button must be large enough for touch interaction.

Minimum comfortable touch target:

approximately 44px.

---

# 12. MOBILE MENU

When the menu button is opened, create a premium full-screen or near-full-screen menu.

Conceptual design:

```text
┌────────────────────────────────────┐
│ LOGO                         ×      │
│                                    │
│                                    │
│ DESTINATIONS                       │
│                                    │
│ SAFARIS                            │
│                                    │
│ EXPERIENCES                        │
│                                    │
│ ABOUT                              │
│                                    │
│ CONTACT                            │
│                                    │
│                                    │
│ ┌──────────────────────────────┐   │
│ │      PLAN YOUR SAFARI        │   │
│ └──────────────────────────────┘   │
│                                    │
└────────────────────────────────────┘
```

The actual visual design should be more sophisticated than this ASCII representation.

Use the Adventure Safaris color palette.

---

# 13. MOBILE MENU ANIMATION

Use the existing animation stack.

Prefer:

* Motion

for simple menu transitions.

GSAP may be used if it fits the existing architecture, but do not create unnecessary GSAP complexity for a simple mobile menu.

Animation should include:

* menu panel entrance
* staggered navigation links
* CTA entrance
* close transition

Keep animation short.

Target approximately:

200–500ms depending on the transition.

---

# 14. MENU ACCESSIBILITY

The mobile menu must be accessible.

Implement:

* keyboard accessibility
* focus management
* visible focus indicators
* Escape key closes menu
* proper button semantics
* appropriate aria-label
* aria-expanded
* aria-controls
* prevent accidental interaction with hidden menu content

When the menu is open:

* focus should move appropriately
* background content should not become confusingly interactive

---

# 15. BODY SCROLL

When the mobile menu is open:

Prevent inappropriate background scrolling.

When the menu closes:

Restore normal scrolling.

Ensure this works on:

* desktop browsers
* Android
* iOS Safari

Do not create a body-scroll-lock implementation that causes layout jumping.

---

# 16. RESPONSIVE BREAKPOINTS

Test the navigation at:

```text
320px
375px
390px
414px
480px
768px
1024px
1280px
1440px
1920px
```

Requirements:

* no horizontal overflow
* no clipped logo
* no overlapping links
* CTA remains accessible
* mobile menu works
* desktop navigation doesn't appear prematurely
* tablet navigation remains usable

---

# 17. TABLET BEHAVIOR

Do not assume tablet should always use desktop navigation.

At narrower tablet widths, determine whether:

* desktop navigation still fits comfortably

or:

* mobile navigation should activate.

Avoid situations where navigation items become compressed or collide.

---

# 18. COMPONENT ARCHITECTURE

Create a clean navigation component architecture.

Suggested:

```text
src/components/navigation/

Navbar.tsx

DesktopNav.tsx

MobileNav.tsx

NavLinks.tsx

MobileMenu.tsx

NavCTA.tsx
```

The exact structure can differ if the existing architecture has a better solution.

Do not create unnecessary components.

---

# 19. NAVIGATION DATA

Avoid duplicating navigation labels in multiple files.

Use a typed navigation configuration.

Conceptual example:

```ts
const navigationItems = [
  {
    label: "Destinations",
    href: "/destinations",
  },
  {
    label: "Safaris",
    href: "/safaris",
  },
  {
    label: "Experiences",
    href: "/experiences",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];
```

Use a shared data source for desktop and mobile navigation.

---

# 20. FUTURE PAGE COMPATIBILITY

The navigation must be easy to extend.

Future pages may include:

```text
/destinations
/destinations/uganda
/destinations/kenya
/destinations/tanzania
/destinations/rwanda

/safaris
/safaris/[slug]

/experiences
/experiences/[slug]

/about

/contact

/plan-your-safari
```

Do not create these pages during Phase 02 unless necessary for preventing broken build errors.

---

# 21. ACTIVE NAVIGATION STATE

Prepare support for indicating the current page.

Example:

```text
Destinations
────────────
```

or another subtle visual indicator.

Do not make the active state overly decorative.

Use the project's color tokens.

---

# 22. SCROLL DETECTION

Implement scroll-state detection efficiently.

Do not attach unnecessarily expensive scroll listeners.

Prefer:

* passive listeners
* requestAnimationFrame where appropriate
* existing framework utilities
* IntersectionObserver where appropriate

Avoid unnecessary React state updates on every pixel of scrolling.

---

# 23. PERFORMANCE

The navigation must remain extremely lightweight.

Do not import:

* Three.js
* React Three Fiber
* Drei

into the navigation component.

The future 3D globe must remain isolated.

Navigation should load immediately.

---

# 24. FUTURE HERO COMPATIBILITY

The hero will eventually contain:

* full-screen imagery/video
* cinematic animations
* 3D Earth
* scroll-driven transitions

Design the navigation so that it can overlay this future hero without requiring a complete rewrite.

---

# 25. DESKTOP VISUAL QUALITY

Aim for this type of visual hierarchy:

```text
LOGO

small refined navigation

large negative space

strong CTA
```

The navigation should not compete with the hero.

It should feel like part of the cinematic experience.

---

# 26. MOBILE VISUAL QUALITY

Mobile navigation should feel like a premium travel application rather than a standard website menu.

Use:

* large typography
* generous spacing
* elegant transitions
* strong imagery/color treatment where appropriate
* clear hierarchy

But do not overdesign it.

---

# 27. ACCESSIBILITY / REDUCED MOTION

Respect:

`prefers-reduced-motion`

When enabled:

* remove menu stagger
* reduce transitions
* remove unnecessary movement

The menu must remain fully usable.

---

# 28. NO PLACEHOLDER UI

Do not create fake:

* phone numbers
* email addresses
* social links
* WhatsApp numbers

Only use real information already present in the project.

If unavailable, omit the item or use a clearly marked internal placeholder that is not exposed as fake production contact information.

---

# 29. TESTING

After implementation:

Run:

```bash
pnpm lint
```

Run TypeScript validation using the project's existing command.

Then:

```bash
pnpm build
```

Fix all errors.

Do not report success if the build is failing.

---

# 30. VISUAL QA

Inspect the actual rendered website.

Check:

### Desktop

* 1280px
* 1440px
* 1920px

### Mobile

* 320px
* 375px
* 390px
* 414px

Verify:

* navigation alignment
* logo sizing
* menu spacing
* CTA
* scroll transition
* mobile menu
* keyboard behavior
* no overflow

---

# 31. GIT

Once Phase 02 is complete:

Create a clean commit:

```text
feat: implement premium responsive navigation
```

Do not modify unrelated project files unnecessarily.

Do not begin Phase 03.

---

# 32. FINAL REQUIREMENT

PHASE 02 is ONLY the navigation system.

Do NOT implement:

* cinematic hero
* 3D Earth
* destination sections
* safari package system
* booking system
* backend
* database
* CMS

Those belong to later phases.

At completion report:

1. Files created/modified.
2. Navigation functionality implemented.
3. Responsive behavior.
4. Accessibility behavior.
5. Animation behavior.
6. Test/build results.
7. Git commit hash.

Then STOP.

Do not automatically proceed to Phase 03.

