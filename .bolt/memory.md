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
- **Palette (implemented)**: deep navy/charcoal dark theme; single restrained blue accent; green only for semantic success states (e.g. availability dot). Light mode uses soft off-white/neutral premium background.
- **Typography (implemented)**: Inter as single global font family (Manrope fallback), applied via reusable global typography tokens — not component-level sizes. Desktop scale: hero name 48/700, professional title 28/600, section headings 32/600, card headings 20/600, body 16/400, nav & buttons 14/500, supporting 14/400, small labels 12/600. Body line-height ~1.6; responsive sizes for tablet/mobile. No monospace, no excessive letter spacing.
- **Hero (implemented)**: two-column ~1200px max width; intro text left, profile photo (`hkhr-indu.webp`) right in rounded frame with offset border. CTAs: "Let's Connect" → Contact, "Explore My Work" → Featured Projects; LinkedIn/GitHub icons with verified links; compact highlights strip with hairline separators.
- **Projects (implemented)**: heading "Selected Projects." with GenAI/automation intro copy. Only Test Copilot and Life Manual publicly visible; cards, demo/GitHub links untouched. Earlier Work hidden from render but components/data retained.
- **Contact (current)**: "Let's Connect" heading + professional intro. Contact form (Name/Email/Subject/Message/Send) removed from render — component and submission logic retained in codebase. Contact options as elegant compact cards: LinkedIn, Email (`mailto:`), GitHub (`https:`). No telephone displayed publicly. "Open to career opportunities" subtle availability indicator with small green dot. Booking fully hidden. Section compact and responsive.
- **Public contact email (current)**: `indrani9985@gmail.com` — used in Contact email card, footer, and all `mailto:` links across frontend. Previous public email replaced site-wide (frontend only).
- **Theme consistency (implemented)**: theme-aware design tokens replace hardcoded colors; no unintended dark cards in light mode; consistent cards, borders, text colors, buttons; contrast verified in both themes. Light/dark toggle retained.
- **Layout**: uniform max content width; consistent vertical rhythm; hero and Contact stack to single column on mobile; fully responsive.
- **Components**: unified card system; standardized section headers; solid blue primary / quiet bordered secondary buttons; consistent badges.
- **Avoid**: gradients, gradient text, neon/glow, floating elements, unnecessary animations. Keep: subtle availability pulse/dot, gentle scroll fade-in, hairline timeline; accessibility contrast in both themes.

## Decisions, constraints & rationale

- Section work is scoped one section at a time; content-simplification tasks preserve existing design.
- Hidden-not-deleted policy: contact form, booking components/backend, and Earlier Work components/data retained in codebase for possible future restoration — do not prune.
- Hero redesign: old hero paragraphs relocated intact to About; real photo used instead of placeholder.
- Contact simplification rationale: employer-focused positioning; phone removed deliberately for privacy — treat all contact details as verified-only; never invent contact info.
- Email update policy: only public-facing frontend references to the contact email are updated; backend/private booking service may retain an old organizer/notification address — that is out of scope unless user explicitly authorizes backend changes.
- Typography standardization via global tokens to guarantee identical sizes/weights across all sections.
- No redesign of overall site, content, project descriptions, employment info, or photo; no new sections/features; backend untouched.

## Open questions & assumptions

- Assumption in force: "15+ years" figure is correct site-wide (hero, Skills, Experience, SEO description).
- Assumption: `indrani9985@gmail.com` is the verified public email; LinkedIn, GitHub also verified channels; telephone exists but stays hidden.
- Open: whether the old email inside the private booking service should later be updated (pending explicit user authorization).
- Open: whether hidden Earlier Work should be restored or repurposed later (e.g. archive page) — not requested yet.
- Open: whether booking or the contact form will ever be restored publicly, or removed from codebase later — not requested yet.
- Open: whether remaining sections (Skills, Experience, Process, About) get further refinements; not yet explicitly requested.