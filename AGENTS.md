---
description: Core enterprise UI architecture, anti-AI-slop rules, and local skill registry for SHA Guard.
---

# Workspace Agent Rules (`sha-guard`)

These rules are always active for every file and module inside this workspace.

## Loaded Design & Engineering Skills

Before designing, building, modifying, or auditing any UI component or page, read and follow the project skills installed under `.agent/skills/`:

1. **Enterprise UI Guardrails** (`.agent/skills/enterprise-ui-guardrails/SKILL.md`) — Non-negotiable workspace floor: semantic enterprise colors (`#F7F7F5`, `#FFFFFF`, `#E4E4DF`, `#0F233C`, `#15803D`, `#B45309`, `#B91C1C`, dark `#0D1015` / `#141920`), `1px` crisp borders, `tabular-nums`, Arabic/English typography pairing, RTL/LTR logical properties, and GPU-composited Framer Motion (`transform` / `opacity` / `filter`) with zero layout shift.
2. **Unslop** (`.agent/skills/unslop/SKILL.md` + `references/rtl.md`, `signs.md`, `tokens.md`) — Eliminates vibecoded tells, enforces quiet chrome, single focal elements, complete UI states (loading/empty/error/blocked), and Arabic RTL typographic craft.
3. **Taste Skill** (`.agent/skills/taste-skill/SKILL.md`) — Art direction, layout discipline, proportional spacing, crisp copywriting registers, and browser verification gates.
4. **shadcn/ui Skill** (`.agent/skills/shadcn/SKILL.md` + `rules/*.md`) — Composable Radix/shadcn primitives, `cn()` composition, `flex` + `gap-*` (no `space-x-*`/`space-y-*`), `size-*` shorthand, semantic tokens (no raw Tailwind color overrides), and accessible form/overlay patterns.

## Hard Invariants (Zero Exceptions)

- **Zero AI Slop:** No purple/violet/indigo/neon gradients, no frosted-glass `backdrop-blur` clutter, no decorative emojis in UI chrome, no synthetic marketing buzzwords.
- **Strict Borders & Palette:** `1px` crisp borders (`#E4E4DF` light / subtle charcoal dark). Every status uses semantic tokens (`#15803D` safe, `#B45309` warning/grace, `#B91C1C` alert/denied, `#0F233C` primary).
- **Motion Discipline:** Animate only `transform`, `opacity`, and `filter` (`blur`). Never animate layout geometry (`width`, `height`, `top`, `left`). Use fixed-height slots (`min-h`) and `overflow-x: clip` / `overflow-x: hidden` so entrances, replays, and RTL/LTR toggles produce zero layout shift.
- **Bilingual Parity:** Support instant `dir="rtl"` (Arabic: `Cairo` + `IBM Plex Sans Arabic`) and `dir="ltr"` (English: `Plus Jakarta Sans` + `Inter`) without page reload. Never apply letter-spacing to Arabic script.
- **Safe Operational UX:** Demo triggers must stay isolated in module headers with a one-click Reset button and must never trigger accidentally during scroll.
