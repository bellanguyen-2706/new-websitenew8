# CLAUDE.md — CapQ Marketing Site (Project Memory)

## WHY (Purpose)
- Build a consistent, accessible marketing site using Next.js + shadcn/ui + Tailwind.
- Optimize for fast iteration while preserving CapQ visual consistency (tokens/theme).

## WHAT (Stack & Structure)
- Framework: Next.js (App Router) + TypeScript
- Package manager: pnpm
- Routes: `app/*` (e.g. `app/company/page.tsx`)
- shadcn/ui: `components/ui/*`
- Shared components: `components/*`
- Utilities: `lib/utils.ts` (use `cn()` consistently)
- Global styling (authoritative): `app/globals.css`

## HOW (Rules & Guardrails)

### Next.js conventions
- Prefer Server Components by default; add `"use client"` only when necessary.
- Use `layout.tsx` for shared wrappers; keep pages lean.
- Metadata: use Next.js `export const metadata` (title/description/OG) on pages/layouts.
- Do not introduce new routing patterns (route groups, dynamic routes) unless requested.

### Styling & Theme (highest priority)
1) Always prefer `app/globals.css` for:
   - theme tokens (CSS variables), global typography, base styles
   - site-wide fixes and shared patterns
2) Do not hardcode random colors in components; use tokens and design patterns.
3) Tailwind utilities are default for layout/spacing; avoid inline styles unless unavoidable.
4) If a new global token/pattern is needed, add it in `globals.css` (not per-page hacks).

### Layout & design consistency
- Use consistent section spacing: prefer `py-16 md:py-24` unless specified otherwise.
- Keep readable text widths: prefer `max-w-prose` or equivalent.
- Prefer shadcn variants and shared patterns over one-off styling.

### Mobile-first & Responsive QA (must-do)
- Mobile-first: start from small screens, then override with `sm/md/lg`.
- Never ship UI changes without checking mobile layouts.
- No horizontal scroll on mobile; avoid overflow-x bugs.
- Touch targets: ensure links/buttons are easy to tap; pad icon-only actions.
- Images: use `next/image` with sensible sizes; avoid huge hero images on mobile.

Required checks before finishing a UI change:
- Viewports: 360×800, 390×844, 768×1024, 1024+.
- Verify: no overlap/clipping, CTAs visible, nav/menu works, headings don’t overflow, text readable.

### Components & accessibility
- Prefer existing `components/ui/*` (shadcn) before custom components.
- Use semantic HTML and accessible patterns (labels, aria-* when needed).
- Ensure focus states are visible; keyboard nav should work.

### Performance guardrails
- Avoid unnecessary `"use client"` on pages; keep JS minimal.
- Don’t ship unoptimized large images; prefer `next/image`.
- Avoid heavy dependencies unless approved.

### Workflow
1) Inspect related files before editing (page + components + globals.css).
2) Make minimal, safe changes; avoid sweeping refactors unless requested.
3) If unclear, propose 2 options with tradeoffs and choose the safest default.

### Security / Secrets
- Never add API keys or credentials to code or markdown.
- If needed, document env var names only (no values).

## Definition of Done (marketing pages)
- Page has correct metadata (title/description + OG where relevant).
- No broken links; external links use `rel="noopener noreferrer"`.
- Passes basic Lighthouse expectations (Perf/A11y/SEO reasonable).
- Responsive QA complete per viewports above.

## Commands
- Install: `pnpm i`
- Dev: `pnpm dev`
- Build: `pnpm build`
- Lint: `pnpm lint`
