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
- **Palette (implemented)**: deep navy/charcoal dark theme; single restrained blue accent applied consistently. Green remains only in semantic success states (form confirmations, availability pulse).
- **Typography (implemented)**: Inter (Manrope fallback) via Google Fonts; consistent heading tracking, antialiased rendering.
- **Layout**: uniform max content width across all sections; consistent vertical rhythm; responsive desktop/tablet/mobile.
- **Components (implemented)**: unified card system (one border weight, radius, shadow, hover) across all sections; standardized section header pattern; unified buttons (solid blue primary, quiet bordered white secondary); consistent badge styling.
- **Aesthetics to avoid**: gradients (all removed: nav logo, achievement bar, About highlight, contact panel, process timeline), gradient text, neon/glow, unnecessary animations. Process timeline uses subtle hairline. Keep: subtle availability pulse, gentle scroll fade-in.
- Light/dark toggle retained (default resolution of open question); accessibility contrast required in both themes.

## Decisions, constraints & rationale

- Visual-layer-only redesign: no section additions/removals/reordering; no edits to project descriptions/links; forms, booking, database config untouched.
- Redesign implemented per user approval with sensible defaults (user did not answer open questions): blue accent chosen, light/dark toggle kept, spelled-out figures updated.
- Experience figure fully updated to fifteen: "15+ years" in hero, "Fifteen-plus years" in Skills and Experience intros, plus SEO description in page head.
- Rationale: eliminate inconsistent dual accents, gradient noise, uneven spacing to signal senior professional brand.

## Open questions & assumptions

- None blocking. Assumptions in force (user may override): blue accent, dark/light toggle retained, fifteen-years figure is correct site-wide.