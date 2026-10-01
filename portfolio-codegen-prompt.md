# Code-Generation Prompt: Premium Developer Portfolio

Paste everything below into your coding assistant (Claude Code, Cursor, etc.) as a single instruction.

---

## Role

You are a top-tier creative front-end engineer. Build a **production-ready, premium, highly interactive personal portfolio website** for a modern Full-Stack / Front-End Software Developer. This must not read as a generic template or a traditional resume site — it should feel like it was built by a developer who is also a designer and product thinker.

## Tech Stack (do not add libraries beyond this list without strong justification)

- React + Vite (JavaScript/JSX, not TypeScript)
- Tailwind CSS
- Framer Motion — all standard UI animation (fades, slides, stagger, scale, layout transitions)
- GSAP + ScrollTrigger — only for advanced scroll/cursor work Framer Motion can't do cleanly (timeline drawing, scroll-scrubbed effects)
- Lucide React — icons
- CSS 3D/transforms — lightweight tilt/parallax effects
- Three.js / React Three Fiber — **only** if it genuinely improves one moment (e.g. hero visual); do not force WebGL elsewhere

Keep the app performant, modular, and maintainable. Every animation should use `transform`/`opacity` where possible.

## Project Structure

```
src/
  components/
  sections/
  data/
  hooks/
  assets/
  App.jsx
  main.jsx
  index.css
```

Do not put the whole site in `App.jsx`. Build these as separate, reusable components:
`Navbar`, `CustomCursor`, `Hero`, `About`, `ExperienceTimeline`, `ExperienceCard`, `SkillsUniverse`, `SkillNode`, `Projects`, `ProjectCard`, `ProjectModal`, `ThinkingSection`, `Contact`, `Footer`.

Store all repeated content (experience, projects, skills, nav links, social links) in `src/data/*.js` files — not hardcoded inline in components. External links (GitHub, LinkedIn, email, resume) must come from **one** central config file.

## Design System

**Colors**
| Token | Hex |
|---|---|
| Background primary | `#0B0B0F` |
| Background secondary | `#121218` |
| Primary violet | `#6C5CE7` |
| Secondary cyan | `#22D3EE` |
| White/foreground | `#F5F5F7` |
| Muted text | `#8B8B98` |

Use violet → blue → cyan gradients as accents, not everywhere.

**Visual language:** glassmorphism, soft glow, subtle blur, elegant shadows, large expressive typography. Feel: premium, technical, futuristic, creative, elegant. Avoid: excessive neon, gaming aesthetics, clutter, gratuitous animation.

**Typography:** a condensed/display font for headings (something with real character, not a default sans), paired with Inter/Manrope/Space Grotesk-style body text.

**Responsiveness:** fully responsive across desktop, tablet, mobile — see per-breakpoint behavior notes below.

## Navigation

Floating nav bar with links: Home, About, Experience, Skills, Work, Contact.

- Initial state: minimal/transparent.
- After scroll: glassmorphism background, backdrop blur, subtle border, active-section indicator, smooth scroll to anchors.
- Include a status pill: `● Available for opportunities`.
- Mobile: collapses into an animated menu (not the desktop bar shrunk down).

## Hero Section

Full-viewport hero.

- Headline: **"I Build Digital Experiences That Move Products Forward."**
- Subtitle: *"Software Developer focused on building fast, scalable and intuitive web applications — from thoughtful interfaces to reliable backend systems."*
- Name, title ("Software Developer"), and a short intro line.
- CTAs: "View My Work", "Let's Connect", "Download Resume".
- Social links: GitHub, LinkedIn, Email.
- A line reading: **"Currently building → meaningful digital products"**.

**Right-side / surrounding visual** (not a profile photo) — combine several of:
- Interactive orbital system
- Floating technology badges (React, JavaScript, Node.js, MongoDB, REST API, Spring Boot, Tailwind CSS)
- Small terminal/code window
- Abstract 3D shape
- Animated grid + gradient mesh background
- Floating glass UI cards
- Subtle particles
- Cursor-following parallax on the whole composition

## Custom Cursor

Desktop only.

- Default: small glowing dot.
- Hovering an interactive element: expands into a circle.
- Hovering a project card: shows "VIEW PROJECT" label.
- Hovering an image: shows "EXPLORE" label.
- Hovering a CTA: magnetic pull effect toward cursor.
- Must fully disable and revert to the native cursor on touch/mobile devices, and must never break keyboard accessibility or focus states.

## About Section

- Heading: `< About Me />`
- Lead line: *"I'm a Software Developer who enjoys turning complex problems into simple, intuitive digital experiences."*
- Supporting paragraph: *"Over the years, I've worked across front-end development, web applications, UI implementation, API integration and backend systems. I enjoy understanding how a product works as a whole — not just how it looks on screen."*
- Three animated cards, scroll-revealed:
  - **BUILD** — "Turning ideas into working products"
  - **SOLVE** — "Breaking complex problems into simple solutions"
  - **EXPLORE** — "Continuously learning modern technologies"
- Stat row: `5+ Years Experience`, `20+ Projects`, `10+ Technologies`, `100% Curiosity`.

## Professional Experience

Vertical timeline, heading `< Professional Journey />`.

1. **2022 — Present · Software Developer · DecisionFacts.ai · Chennai**
   "Developing data-driven web applications with a strong focus on front-end architecture, API integration, user experience and scalable application development."
   Tech: React, JavaScript, Node.js, REST APIs, MongoDB

2. **2021 — 2022 · UI Developer · BugTreat Technologies · Madurai**
   "Built responsive and user-focused websites while transforming design concepts into reusable and maintainable front-end interfaces."
   Tech: HTML5, CSS3, SASS, jQuery, Bootstrap

3. **2019 — 2021 · Service Delivery Executive · Neeyamo Enterprise Solutions · Madurai**
   "Managed client-facing operations, daily workflows and service delivery while developing strong communication, problem-solving and process-management skills."

Behavior: the timeline line draws in as the user scrolls; cards fade/slide into view; the current role has a glowing indicator; tech badges stagger in; hovering a card expands it slightly; use spring easing throughout.

## Skills

Heading `< Skills />`, subtitle "Tools I use to turn ideas into products." **No percentage bars.**

Build an interactive "technology universe": a central "Developer" node with orbiting technology nodes grouped by category —

- **Frontend:** React, JavaScript, HTML5, CSS3, Tailwind CSS, Bootstrap, Responsive Design
- **Backend:** Node.js, Spring Boot, REST API
- **Database:** MongoDB, SQL
- **Tools:** Git, GitHub, VS Code, Figma

Interactions: slow continuous orbital motion, cursor parallax, hover enlargement, connected-node glow, hover tooltips, desktop drag interaction, smooth physics-like easing. Must stay performant — simplify significantly on mobile (see Responsiveness).

## Freelance Projects

Heading `< Selected Freelance Work />`, subtitle "A few things I've built beyond my day job." Premium horizontal showcase (desktop) / vertical stack (mobile).

1. **WaterPanda** — "Modern water delivery management platform for customers, orders, inventory, riders, trips and delivery operations." Tech: React, Node.js, MongoDB, Tailwind CSS
2. **Business Analytics Dashboard** — "Data-driven analytics platform focused on transforming complex business data into actionable visual insights." Tech: React, JavaScript, REST API, Charts
3. **Custom Web Experience** — "Responsive business website focused on visual storytelling, performance and conversion-oriented UX." Tech: HTML5, SASS, JavaScript, Bootstrap

Use realistic placeholder mockups if real screenshots aren't available. Each card needs: image, name, description, tech badges, "View Project" action, and GitHub link where applicable.

Card interactions: image zoom, cursor-following gradient, expansion on hover, staggered tech badge reveal, animated CTA, subtle 3D tilt.

## Project Case Study Modal

Clicking a project opens an animated modal / full-screen overlay showing: Problem, Approach, Solution, My Contribution, Technologies, Results, Screenshots.

- Animated open/close.
- Escape key closes it.
- Background scroll is locked while open.
- Fully keyboard-navigable and focus-trapped.

## How I Think

Heading "How I Think" — three connected cards with an animated connector line that draws in on scroll:

- **01 — Understand** — "Understand the problem before writing the solution."
- **02 — Build** — "Create interfaces that feel as good as they function."
- **03 — Improve** — "Measure, learn, refine and keep moving."

## Contact

Strong closing CTA section.

- Heading: **"Have an idea? Let's build it."**
- Text: *"I'm always interested in interesting products, challenging problems and opportunities to create something meaningful."*
- Buttons: "Start a Conversation", "Download Resume".
- Links: Email, LinkedIn, GitHub.
- Subtle cursor-following radial gradient in the section background.

## Animation System

Use Framer Motion for standard UI motion: scroll reveal, fade/slide, stagger, scale transitions, section transitions, project card hover, image reveal, subtle 3D transforms.

Use GSAP/ScrollTrigger only where it's clearly better suited: parallax, text masking, timeline-drawing, scroll-scrubbed effects.

Use `requestAnimationFrame` carefully and efficiently for custom cursor tracking and magnetic button effects.

**Respect `prefers-reduced-motion`**: when enabled, significantly reduce or disable all non-essential animation across the entire app (not just one section).

## Responsiveness

- **Desktop:** full experience — custom cursor, orbital skill system, large horizontal project cards.
- **Tablet:** reduced visual complexity, animations retained, spacing/typography adapted.
- **Mobile:** no custom cursor (native cursor), simplified/static skill visualization instead of full orbit, vertical stacked project cards (no horizontal scroll), touch-friendly tap targets, mobile nav menu, minimal 3D effects, performance prioritized above all.

## Code Quality & Accessibility

- Semantic HTML throughout; proper `<button>`/`<a>` usage (no `<div onClick>` for interactive elements).
- Accessible labels (`aria-label`, roles where needed) and full keyboard navigation, including the project modal.
- No fake/non-functional UI — every button and link should do something real or be wired to real config values.
- All external links (GitHub, LinkedIn, email, resume file) sourced from one config/data file so they're trivial to update.

## Performance

- Lazy-load heavy images.
- Avoid unnecessary re-renders (memoize where it matters).
- Animate with `transform`/`opacity`, not layout-triggering properties.
- Avoid excessive WebGL usage — use it in at most one place if at all.
- Respect reduced-motion preference globally.
- Mobile performance must stay smooth even with the simplified visuals.

## Definition of Done

The site should immediately communicate: **Developer + Designer + Problem Solver + Product Thinker.** A visitor's first reaction should be "this person doesn't just write code — they build experiences." Avoid generic templates, avoid over-using cards, and lean on strong typography, whitespace, motion, and interactive storytelling to carry the design. Ship it production-ready and easy for a non-technical person to later update the data files with new content.
