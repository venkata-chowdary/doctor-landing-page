# Dr. Phani Vardhan Ch: one-page site

One-page website for Dr. Phani Vardhan Ch, an endocrinologist in Hyderabad.

## Stack

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, lucide-react.
- No animation or smooth-scroll libraries.
- Read the relevant docs in `node_modules/next/dist/docs` before writing Next.js code.
- Commands: `npm run typecheck`, `npm run lint`, `npm run build`.

## Design system

Reused from the Hemalatha Health Care project (`D:\Agency\Landing Pages\hemalatha-health-care`, `docs/DESIGN_SYSTEM.md`). Do not edit that project. Do not copy its `.env`, logos, content, webhooks, brand lockup, Merriweather font, star colour or review styles.

- All tokens live in `src/app/globals.css` (`@theme`): colours, type scale, radii, shadows, section spacing, container width. Use the generated utilities, never raw hex values.
- `bg-hero-navy`: gradient from #13265a to #0b1b45 with two soft blue radial glows.
- Font: DM Sans through `next/font` (400, 500, 600). Headings are weight 500 with the heading tracking token.
- Light theme only.
- Spacing comes only from the 4px scale and the spacing tokens (`py-section`, `py-section-tablet`, `py-section-mobile`, `py-band`, `max-w-content`, `page-container`).
- Buttons are pills (`rounded-full`) with no shadow or glow in any state. Cards are bordered (`border-border`) with no shadow at rest; `shadow-hover` only on hover.
- Icons: lucide-react only.
- WCAG 2.2 AA: 44px tap targets, visible focus ring, labelled inputs, one `h1`, landmarks.

## Code style

- Flat and readable. Keep logic inline in the function that uses it. Extract a function or component only when it is reused.
- No comments or docstrings that restate the code. No section-divider comments.
- No leading underscore on any function, method or variable.
- Descriptive names (`existing_todo`, not `data`).
- Imports at the top, grouped (standard library, third-party, local), no aliases.

## Content rules

- No testimonials, reviews or ratings (NMC advertising rules).
- No "best", "leading", "expert", "gold medalist", success rates or patient numbers.
- No Yashoda Hospitals name, logo or colours.
- Never invent qualifications, addresses or other facts. Use a clearly labelled placeholder, for example `[PLACEHOLDER: clinic address]`.
