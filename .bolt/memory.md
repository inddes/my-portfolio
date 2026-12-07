# Project memory

## Product intent & audience

- Personal branding site for Indrani Deshmukh, experienced AI Engineer ("15+ years"); portfolio of skills, projects, experience, process, about, contact.
- Audience refocus for Contact: recruiters, hiring managers, potential employers (career opportunities, not client projects).
- Goal: premium, sophisticated, professional feel — NOT a generic developer template. Quality-bar reference: debasishdash.io (polish only; no layout/content copying).
- Backend must remain untouched end-to-end: contact form submission logic, booking backend, database config, Edge Functions, email settings.
- User expects substantial, visible changes; some tasks are focused content simplifications rather than redesigns.

## Brand personality & voice

- Senior, restrained, engineering-led credibility over flash.
- Warm personal intro tone in hero ("Hello, I'm") balanced with precise, hype-free copy.
- Contact copy is availability-focused and employer-directed ("open to AI Engineering and Generative AI opportunities").

## Visual design & UX direction

- **Stack**: Vite + React, JSX, Tailwind, lucide-react icons only (no extra UI/theme/icon packages without explicit need).
- **Palette (implemented)**: deep navy/charcoal dark theme; single restrained blue accent; green only for semantic success states (e.g. availability pulse). Light mode uses soft off-white/neutral premium background.
- **Typography (implemented)**: Inter (Manrope fallback); balanced professional heading sizes.
- **Hero (implemented)**: two-column ~1200px max width; intro text left, profile photo (`hkhr-indu.webp`) right in rounded frame with offset border. CTAs: "Let's Connect" → Contact, "Explore My Work" → Featured Projects; LinkedIn/GitHub icons with verified links; compact three-item highlights strip with hairline separators.
- **Projects (implemented)**: heading "Selected Projects." with new intro copy on GenAI/automation. Only Test Copilot and Life Manual publicly visible; their cards, demo/GitHub links untouched. Earlier Work (heading, filters, six cards, metrics, expandable details) hidden from render but components/data retained.
- **Contact (refocused)**: keeps "Let's Connect" heading and two-column layout (contact options + form). New intro copy about AI/GenAI career opportunities. Status text now "Open to career opportunities"; response-time statement removed. Public "Book a Meeting" section and all visible booking buttons/links/wording removed; extra whitespace cleaned up. Email, LinkedIn, GitHub, telephone details retained.
- **Layout**: uniform max content width; consistent vertical rhythm; hero and Contact stack to single column on mobile; fully responsive across breakpoints.
- **Components**: unified card system; standardized section headers; solid blue primary / quiet bordered secondary buttons; consistent badges.
- **Avoid**: gradients, gradient text, neon/glow, floating elements, unnecessary animations. Keep: subtle availability pulse, gentle scroll fade-in, hairline timeline. Light/dark toggle retained; accessibility contrast in both themes.

## Decisions, constraints & rationale

- Section work is scoped one section at a time; content-simplification tasks preserve existing design.
- Booking hidden, not deleted: booking components and backend retained in codebase for possible future restoration — do not prune them.
- Earlier Work hidden rather than deleted; underlying components/data retained for restoration — do not prune that code.
- Hero redesign: old hero paragraphs relocated intact to About; real photo used instead of placeholder.
- Contact simplification rationale: employer-focused positioning while preserving form and future booking capability.
- Future sections (Skills, Experience, Process, About) pending similarly substantial redesign proposals.

## Open questions & assumptions

- Assumption in force: "15+ years" figure is correct site-wide (hero, Skills, Experience, SEO description).
- Assumption: a configured telephone contact exists and should remain displayed.
- Open: whether hidden Earlier Work should be restored or repurposed later (e.g. archive page) — not requested yet.
- Open: whether booking will ever be restored publicly, or removed from codebase later — not requested yet.
- Open: whether remaining sections get the same refined treatment; not yet explicitly requested.