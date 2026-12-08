---
name: enterprise-ui-guardrails
description: >-
  Enforces strict enterprise visual discipline, anti-AI-slop rules, semantic
  color tokens, typographic rigor, and GPU-composited Framer Motion choreography
  for all UI components, pages, and interactive modules in this workspace. Use
  whenever designing, building, styling, animating, or reviewing frontend code.
---

# Enterprise UI Guardrails

Non-negotiable visual, behavioral, and engineering standards for every interface built in this workspace. These rules override default generative UI habits.

## 1. Anti-Slop Visual Floor

- **Zero cliché AI gradients:** Strictly forbid purple, violet, indigo, magenta, or cyan/neon gradients (`bg-gradient-to-*` with `#8B5CF6`, `#6366F1`, `#EC4899`, `#06B6D4`, etc.) on backgrounds, cards, headlines, badges, or buttons.
- **Zero glassmorphism clutter:** Do not apply decorative `backdrop-blur-*`, frosted translucent overlays, glowing borders, ambient neon halos, or floating glossy blobs over content panels. Use solid, high-contrast surfaces.
- **Zero generic buzzwords or synthetic filler:** Never write hyperbolic AI copy (*"unlock the power of"*, *"revolutionize"*, *"seamless next-gen"*, *"elevate your workflow"*, *"AI-powered magic"*). Write direct, domain-authentic operational copy in both Arabic and English.
- **Zero decorative emoji UI:** Do not place emojis inside headings, sidebar navigation items, status badges, or CTA labels. Use clean geometric `lucide-react` icons with consistent stroke weight.
- **Zero card-in-card clutter or oversized radii:** Avoid nesting rounded cards inside rounded cards with heavy drop shadows. Rely on crisp spacing, hierarchy, and `1px` borders.

## 2. Surfaces, Borders & Semantic Palette

All color values must be declared as CSS custom properties in `:root` / `.dark` and mapped to semantic tokens—never hardcode arbitrary colors inside components.

### Light Mode (Default)
- **Canvas Background:** `#F7F7F5` (Warm Alabaster / Off-White)
- **Elevated Card / Panel Surface:** `#FFFFFF` (Pure Crisp White)
- **Hairline Borders:** Strict `1px solid #E4E4DF` (never `border-2` decorative wrappers or muddy shadows)
- **Primary Brand & Structural Accent:** `#0F233C` (Deep Slate Navy)

### Dark Mode
- **Primary Canvas:** `#0D1015` (Deep Charcoal)
- **Elevated Surface / Card:** `#141920` (Obsidian)
- **Dark Hairline Borders:** Crisp `1px` low-glare neutral border (`#232A35`) with high-contrast legible foreground typography—never `#000000` pitch black and never neon glow.

### Semantic Status Tokens (Consistent Across Modes)
- **Authorized / Safe / Empty-Available:** `#15803D` (Muted Emerald)
- **Moderate Density / Pending / Grace Window:** `#B45309` (Warm Amber)
- **Active Alert / Emergency / Access Denied:** `#B91C1C` (Restrained Crimson)

## 3. Typography & Numeric Discipline

- **Arabic Stack:** Pair `Cairo` (headings/display) with `IBM Plex Sans Arabic` (body, labels, dense operational telemetry).
- **English Stack:** Pair `Plus Jakarta Sans` (headings/display) with `Inter` (body, UI controls, dense operational telemetry).
- **Tabular Numerals (`tabular-nums`):** Mandatory on all timers, countdowns, GPS coordinates, occupancy percentages, timestamps, tracking IDs, and ticket numbers so numbers never jitter horizontally during live updates.
- **No Tracked Uppercase Micro-Slop:** Avoid `uppercase tracking-[0.2em]` eyebrow spam; keep labels readable in both LTR English and RTL Arabic (never apply `letter-spacing` to Arabic text, as it breaks cursive glyph ligatures).

## 4. GPU-Composited Framer Motion & Zero Layout Shift

- **Compositor-Only Properties:** Animate exclusively `transform` (`x`, `y`, `scale`), `opacity`, and subtle `filter` (`blur(...)`).
- **Forbidden Layout Animations:** Never animate `width`, `height`, `top`, `left`, `right`, `bottom`, `margin`, or `padding` in Framer Motion or CSS transitions. Never use `transition: all`.
- **Zero Layout Shift (CLS = 0):** Reserve fixed container heights (`min-h-*`) for dynamic rows, step-by-step status callouts, and directional entrance stacks so elements never jump during entrance, replay, or RTL/LTR language switching.
- **Overflow Safety:** Apply `overflow-x: clip` (or `overflow-x: hidden` on animated entrance wrappers) to prevent directional slide-ins from creating horizontal scrollbars on mobile or desktop.
- **Motion Accessibility:** Respect `prefers-reduced-motion: reduce` and keep spring physics damped and intentional (no bouncy rubber-band loops or infinite ambient pulsing).

## 5. Bilingual RTL / LTR & Safe Operational UX

- **Logical Properties:** Prefer CSS logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`) over physical left/right utilities so `dir="rtl"` and `dir="ltr"` mirror cleanly with zero layout breakage.
- **Isolated Simulation Triggers:** Demo/test triggers must sit cleanly inside module headers/toolbars away from primary safety actions and never fire on scroll. Always provide an explicit one-click **Reset** control.
- **Real-Time Visual Guidance:** When a simulation runs, show concise, step-by-step operational state transitions rather than paragraphs of static text.

## 6. Pre-Delivery Verification Gate

Before marking any UI work complete, verify:
1. Zero purple/neon gradients, zero `backdrop-blur` clutter, zero emojis in UI chrome, zero buzzword copy.
2. Every surface uses `#F7F7F5` / `#FFFFFF` (or `#0D1015` / `#141920`), `1px` crisp borders, and `#0F233C` / `#15803D` / `#B45309` / `#B91C1C` semantics.
3. All numeric readouts carry `tabular-nums`.
4. All animations use `transform` / `opacity` / `filter` only and cause zero horizontal overflow or vertical shift across `dir="rtl"` and `dir="ltr"`.
