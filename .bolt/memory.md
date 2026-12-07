# Project memory

## Product intent & audience

- Personal branding site for Indrani Deshmukh, experienced AI Engineer ("15+ years"); portfolio of skills, projects, experience, process, about, contact/booking.
- Goal: premium, sophisticated, professional feel — NOT a generic developer template.
- Inspiration for quality bar: debasishdash.io (professional polish only; no layout/branding/content copying).
- Preserves existing functionality end-to-end: contact form, booking, Edge Functions, database config, email settings must remain untouched.
- User found previous visual-only redesign insufficiently visible; now expects substantial structural redesigns, section by section, hero first.

## Brand personality & voice

- Senior, restrained, engineering-led credibility over flash.
- Warm personal intro tone in hero ("Hello, I'm") balanced with precise, hype-free copy.

## Visual design & UX direction

- **Stack**: Vite + React, JSX, Tailwind, lucide-react icons only (no extra UI/theme/icon packages without explicit need).
- **Palette (implemented)**: deep navy/charcoal dark theme; single restrained blue accent applied consistently. Green only in semantic success states (form confirmations, availability pulse). Light mode uses soft off-white/neutral premium background.
- **Typography (implemented)**: Inter (Manrope fallback); balanced professional heading sizes — oversized mega-headings removed.
- **Hero (redesigned, implemented)**: two-column layout within ~1200px max width; left = intro text ("Hello, I'm", name, "AI Engineer", tagline, 15+ years sentence), right = actual profile photo (`hkhr-indu.webp`) in rounded frame with subtle offset border. CTAs: "Let's Connect" → Contact, "Explore My Work" → Featured Projects; subtle LinkedIn/GitHub icons with verified links below. Compact three-item highlights strip with hairline separators (15+ Years, Enterprise Software Engineering, GenAI & Intelligent Applications).
- **Removed from hero**: monospace keyword line, grid background pattern, oversized heading.
- **Layout**: uniform max content width across all sections; consistent vertical rhythm; responsive — hero stacks to single column on mobile.
- **Components**: unified card system (one border weight, radius, shadow, hover); standardized section header pattern; unified buttons (solid blue primary, quiet bordered secondary); consistent badge styling.
- **Aesthetics to avoid**: gradients (all removed), gradient text, neon/glow, floating elements, unnecessary animations. Keep: subtle availability pulse, gentle scroll fade-in. Process timeline uses subtle hairline.
- Light/dark toggle retained; accessibility contrast required in both themes.

## Decisions, constraints & rationale

- Overall: visual redesign of whole site must preserve section order and content integrity; each redesign scoped to a section (currently hero) — other sections untouched until requested.
- Hero redesign implemented per explicit user spec: longer old hero paragraphs relocated intact to About (no content loss); real photo used instead of placeholder since it existed in project.
- Rationale: two-column personal layout + removal of monospace/grid noise signals senior professional brand and addresses "no visible improvement" feedback.
- Future sections (Featured Projects, Roadmap, Skills, Experience) pending similarly substantial redesign proposals.

## Open questions & assumptions

- Assumption in force: "15+ years" figure is correct site-wide (hero, Skills, Experience, SEO description).
- Open: whether user wants the same two-column/refined treatment rolled out to remaining sections next; not yet requested explicitly.