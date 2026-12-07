# Project memory

## Product intent & audience

- Personal branding site for Indrani Deshmukh, experienced AI Engineer ("15+ years"); portfolio of skills, projects, experience, process, about, contact/booking.
- Goal: premium, sophisticated, professional feel — NOT a generic developer template.
- Inspiration for quality bar: debasishdash.io (professional polish only; no layout/branding/content copying).
- Preserves existing functionality end-to-end: contact form, booking, Edge Functions, database config, email settings must remain untouched.
- User expects substantial, visible changes; may request focused content simplifications rather than full redesigns depending on task.

## Brand personality & voice

- Senior, restrained, engineering-led credibility over flash.
- Warm personal intro tone in hero ("Hello, I'm") balanced with precise, hype-free copy.

## Visual design & UX direction

- **Stack**: Vite + React, JSX, Tailwind, lucide-react icons only (no extra UI/theme/icon packages without explicit need).
- **Palette (implemented)**: deep navy/charcoal dark theme; single restrained blue accent applied consistently. Green only in semantic success states (form confirmations, availability pulse). Light mode uses soft off-white/neutral premium background.
- **Typography (implemented)**: Inter (Manrope fallback); balanced professional heading sizes — oversized mega-headings removed.
- **Hero (implemented)**: two-column layout within ~1200px max width; left = intro text, right = profile photo (`hkhr-indu.webp`) in rounded frame with subtle offset border. CTAs: "Let's Connect" → Contact, "Explore My Work" → Featured Projects; LinkedIn/GitHub icons with verified links. Compact three-item highlights strip with hairline separators.
- **Projects section (refined, in progress)**: heading renamed "Selected Projects."; "Selected Work" label retained; new intro copy about GenAI, intelligent automation, practical software engineering. Only Test Copilot and Life Manual publicly visible; their cards, styling, demo and GitHub links untouched. Earlier Work subsection (heading, category filters, six cards, metrics, expandable details) hidden from render but components/data retained for easy restoration; extra spacing cleaned up after hiding.
- **Layout**: uniform max content width across all sections; consistent vertical rhythm; responsive across mobile/tablet/desktop; hero stacks to single column on mobile.
- **Components**: unified card system (one border weight, radius, shadow, hover); standardized section header pattern; unified buttons (solid blue primary, quiet bordered secondary); consistent badge styling.
- **Aesthetics to avoid**: gradients, gradient text, neon/glow, floating elements, unnecessary animations. Keep: subtle availability pulse, gentle scroll fade-in, hairline timeline.
- Light/dark toggle retained; accessibility contrast required in both themes.

## Decisions, constraints & rationale

- Section redesigns scoped one section at a time; other sections untouched until requested. Content simplification tasks must preserve existing design (not redesign).
- Earlier Work hidden rather than deleted: user explicitly wants underlying components/data retained for later restoration — do not prune that code.
- Hero redesign: old hero paragraphs relocated intact to About (no content loss); real photo used instead of placeholder.
- Rationale for refinements: signals senior professional brand and addresses "no visible improvement" feedback while keeping the site focused on two strong public projects.
- Future sections (Skills, Experience, Process, About) pending similarly substantial redesign proposals.

## Open questions & assumptions

- Assumption in force: "15+ years" figure is correct site-wide (hero, Skills, Experience, SEO description).
- Open: whether hidden Earlier Work should be restored or repurposed elsewhere later (e.g. dedicated archive page) — not requested yet.
- Open: whether remaining sections get the same refined treatment; not yet explicitly requested.