# Project memory

## Product intent & audience

- Personal branding site for Indrani Deshmukh, experienced AI Engineer ("15+ years"); portfolio of skills, projects, experience, process, about, contact.
- Audience for Contact: recruiters, hiring managers, potential employers (career opportunities, not client projects).
- Goal: premium, sophisticated, professional feel — NOT a generic developer template. Quality-bar reference: debasishdash.io (polish only; no layout/content copying).
- Current task: strengthen personal brand identity only — hero tagline, ID monogram (nav + footer), SVG favicon, page title, dark theme default. No redesign.
- Backend must remain untouched end-to-end: contact form submission logic, booking backend, database config, Edge Functions, email settings.

## Brand personality & voice

- Senior, restrained, engineering-led credibility over flash.
- New hero tagline (current): "Engineering experience. AI innovation. Reliable solutions."
- Warm personal intro tone in hero balanced with precise, hype-free copy.
- Contact copy is availability-focused and employer-directed ("open to AI Engineering and Generative AI opportunities").

## Visual design & UX direction

- **Stack**: Vite + React, JSX, Tailwind, lucide-react icons only (no extra UI/theme/icon packages without explicit need).
- **Palette (implemented)**: deep navy/charcoal dark theme; single restrained blue accent; green only for semantic success states (e.g. availability dot). Light mode uses soft off-white/neutral premium background. **Dark mode is now the default theme**; light toggle and saved visitor preference retained.
- **Monogram & favicon (implemented/planned)**: minimal "ID" monogram in Inter with small blue accent dot; used subtly alongside full name in nav and footer; matching SVG favicon in browser tab; must stay crisp and consistent in both themes.
- **Page title**: "Indrani Deshmukh | AI Engineer".
- **Typography (implemented)**: Inter as single global font family (Manrope fallback), applied via reusable global typography tokens — not component-level sizes. Desktop scale: hero name 48/700, professional title 28/600, section headings 32/600, card headings 20/600, body 16/400, nav & buttons 14/500, supporting 14/400, small labels 12/600. Body line-height ~1.6; responsive sizes for tablet/mobile. No monospace, no excessive letter spacing.
- **Hero (implemented)**: two-column ~1200px max width; intro text left, profile photo (`hkhr-indu.webp`) right in rounded frame with offset border. CTAs: "Let's Connect" → Contact, "Explore My Work" → Featured Projects; LinkedIn/GitHub icons; compact highlights strip with hairline separators.
- **Projects (implemented)**: heading "Selected Projects." with GenAI/automation intro copy. Only Test Copilot and Life Manual publicly visible; cards, demo/GitHub links untouched. Earlier Work hidden from render but components/data retained.
- **Contact (current)**: "Let's Connect" heading + professional intro. Contact form removed from render — component and submission logic retained in codebase. Contact options as elegant compact cards: LinkedIn, Email (`mailto:`), GitHub (`https:`). No telephone displayed. "Open to career opportunities" availability indicator with small green dot. Booking fully hidden.
- **Public contact email (current)**: `indrani9985@gmail.com` — used in Contact email card, footer, and all `mailto:` links across frontend (frontend only).
- **Theme consistency (implemented)**: theme-aware design tokens replace hardcoded colors; consistent cards, borders, text colors, buttons; contrast verified in both themes.
- **Layout**: uniform max content width; consistent vertical rhythm; hero and Contact stack to single column on mobile; fully responsive. Existing typography scale, spacing, and section layouts must not change during brand work.
- **Avoid**: gradients, gradient text, neon/glow, floating elements, excessive decorative elements/animations (including in monogram/favicon). Keep: subtle availability pulse/dot, gentle scroll fade-in, hairline timeline.

## Decisions, constraints & rationale

- Section work is scoped one section at a time; content-simplification tasks preserve existing design.
- Hidden-not-deleted policy: contact form, booking components/backend, and Earlier Work components/data retained in codebase for possible future restoration — do not prune.
- Hero redesign: old hero paragraphs relocated intact to About; real photo used instead of placeholder.
- Contact simplification rationale: employer-focused positioning; phone removed deliberately for privacy — treat all contact details as verified-only; never invent contact info.
- Email update policy: only public-facing frontend references updated; backend/private booking service may retain an old address — out of scope unless user explicitly authorizes backend changes.
- Typography standardization via global tokens to guarantee identical sizes/weights across all sections.
- Brand identity task constraints: no changes to photograph, professional descriptions, projects, contact info, or section layouts; monogram must use existing Inter font and established palette (no new colors/fonts).
- No redesign of overall site, content, project descriptions, employment info; no new sections; backend untouched.

## Open questions & assumptions

- Assumption in force: "15+ years" figure is correct site-wide (hero, Skills, Experience, SEO description).
- Assumption: `indrani9985@gmail.com` is the verified public email; LinkedIn, GitHub also verified channels; telephone exists but stays hidden.
- Assumption: page title update implies metadata title only; other SEO metadata/descriptions stay unchanged unless otherwise directed.
- Open: whether the old email inside the private booking service should later be updated (pending explicit user authorization).
- Open: whether hidden Earlier Work should be restored or repurposed later (e.g. archive page) — not requested yet.
- Open: whether booking or the contact form will ever be restored publicly, or removed from codebase later — not requested yet.
- Open: whether remaining sections (Skills, Experience, Process, About) get further refinements; not yet explicitly requested.