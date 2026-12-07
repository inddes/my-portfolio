# Project memory

## Product intent & audience

- Personal branding site for an experienced AI Engineer; portfolio of skills, projects, experience, process, about, contact/booking.
- Goal: premium, sophisticated, professional feel — NOT a generic developer template.
- Inspiration for quality bar: debasishdash.io (professional polish only; no layout/branding/content copying).
- Preserves existing functionality end-to-end: contact form, booking, Edge Functions, database config, email settings must remain untouched.

## Brand personality & voice

- Senior, restrained, engineering-led credibility over flash.
- Voice implied by content discipline: precise, no hype, no decorative excess.

## Visual design & UX direction

- **Stack**: Vite + React, JSX, Tailwind, lucide-react icons only (no extra UI/theme/icon packages without explicit need).
- **Palette**: deep navy/charcoal foundation (dark surfaces + dark text in light mode); single restrained accent (blue or teal — pending user choice). Replacing prior slate + dual blue/emerald system.
- **Typography**: Inter (Manrope as display fallback); consistent hierarchy across headings/subheadings/body.
- **Layout**: uniform max content width across all sections; consistent vertical rhythm/section spacing; responsive desktop/tablet/mobile.
- **Components**: unified card system (one border weight, radius scale, shadow level, hover behavior) across Skills, Projects, Experience, Process, About, Contact; standardized section header pattern (icon + heading + intro); unified button system (solid accent primary, quiet bordered secondary).
- **Aesthetics to avoid**: gradients (removed from nav logo, hero, achievement bar, About highlight, contact panel, footer), gradient text, neon/glow effects, unnecessary animations. Keep: subtle availability pulse, gentle scroll fade-in.
- Supports light/dark; single dark-only option pending user decision.
- Accessibility: strong color contrast required in both themes.

## Decisions, constraints & rationale

- Visual-layer-only redesign: no text changes (one exception below), no section additions/removals, no section reordering, no edits to project descriptions/links.
- Approved exception: "12+ years of experience" → "15+ years" in hero intro and behind-the-scenes/meta descriptions.
- Rationale for design overhaul: eliminate inconsistent dual accents, gradient noise, and uneven spacing to signal senior professional brand.
- Flagged to user, unresolved: two sections spell out "Twelve-plus years" (Technical Skills intro, Professional Experience intro) — updating them may violate the no-text-change rule.

## Open questions & assumptions

- Accent color: blue vs teal?
- Should spelled-out "Twelve-plus years" mentions also become fifteen?
- Keep light/dark theme toggle vs. dark-only premium theme?