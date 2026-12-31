# Design system: Dr. Phani Vardhan Ch

The source of truth is `src/app/globals.css` (`@theme`). This file says which token to use where. Light theme only, DM Sans 400, 500 and 600.

## Colour

| Role | Token | Value |
|---|---|---|
| Text | `foreground` (navy-950) | #0b1b45 |
| Secondary text | `muted-foreground` (slate-600) | #5b6478 |
| Text on navy | `slate-on-dark` | #c9d3ee |
| Page | `background` | #ffffff |
| Alternate section | `surface` (slate-50) | #f7f9fc |
| Pill, hover fill | `accent` (blue-50) | #eff3ff |
| Primary button | `primary` (blue-600), hover `primary-hover` | #1f6bff, #1a5ee8 |
| Links and blue text on tints | `link`, `accent-foreground` (blue-800) | #1757d6 |
| Card border | `border` (slate-200) | #e3e7ef |
| Input border | `input` (slate-400) | #8c94a6 |

Contrast rule: `primary` (blue-600) as text passes on white (4.56:1) and fails on blue-50 (4.11:1). On any tint use blue-800 (5.62:1). The `outline` button uses blue-800 text with a blue-600 border.

## Type

| Token | Size (phone to desktop) | Line height | Use |
|---|---|---|---|
| `text-display` | 38 to 66px | 1.03 | Hero name |
| `text-h1` | 34 to 52px | 1.06 | Page title outside the hero |
| `text-h2` | 28 to 44px | 1.08 | Section title |
| `text-h3` | 22 to 28px | 1.15 | Sub-section |
| `text-h4` | 19px | 1.3 | Card title, header name |
| `text-body-lg` | 16 to 18px | 1.6 | Lead text |
| `text-body` | 16px | 1.6 | Body |
| `text-body-sm` | 14px | 1.55 | Facts, floating labels |
| `text-caption` | 13px | 1.45 | Pill, hints |
| `text-button` | 15px | 1 | Buttons |

Headings are weight 500 with `tracking-heading`. Titles at `text-h4` use `tracking-title`. Nothing goes above `text-display` or below `text-caption`.

## Spacing and size

4px scale only. Steps in use: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80.

| Need | Value |
|---|---|
| Between related lines | `gap-3` (12px) |
| Between groups (text to buttons, text to photo) | `gap-6` (24px) |
| Between buttons | `gap-3` |
| Side margin | `page-container` (20px, 40px from 768px) |
| Hero top and bottom | `py-12`, `py-16` from 768px |
| Section padding | `py-section-mobile`, `py-section-tablet`, `py-section` |
| Band padding | `py-band-mobile`, `py-band` |

| Token | Value | Use |
|---|---|---|
| `spacing-tap` | 44px | Smallest tap target |
| `spacing-control` | 48px | Full-width phone button (`h-control`) |
| `spacing-header` | 72px | Header height (`h-header`) |
| `spacing-offset` | 24px | Blue block behind the portrait, desktop |
| `spacing-offset-mobile` | 16px | The same on phones |
| `container-content` | 1200px | Page width |
| `container-measure` | 640px | Heading and text column (`max-w-measure`) |
| `container-measure-wide` | 880px | FAQ list (`max-w-measure-wide`) |

## Shape, shadow, motion

- Radius: `rounded-sm` 8, `rounded-md` 12, `rounded-card` 16, `rounded-panel` 24, `rounded-button` pill.
- Buttons have no shadow. Cards have a border and no shadow until hover (`card-hover`).
- Motion: `ease-standard`, 200ms for colour, 220ms for cards and icons. Reduced motion is honoured globally.

## Components

- Buttons: `buttonClasses(variant, size)` from `src/components/button-styles.ts`. `lg` is 44px on phones and 52px from 768px.
- Sections: `Section` and `SectionHeading`.
- Icons: lucide-react, 20px (`size-5`) in buttons.

## Chosen hero (design G, not yet built)

| Part | Desktop | Phone |
|---|---|---|
| Columns | Text left, portrait right, 7:5, `gap-16` | One column, text first |
| Name | `text-display` | `text-display` |
| Portrait | 392 × 472 | 334 × 334 |
| Block offset | `offset` | `offset-mobile` |
| Buttons | `lg`, side by side | Full width, `h-control`, stacked |

## Content rules

No testimonials or ratings. No "best", "leading", "expert" or "gold medalist". No Yashoda branding. Unknown facts stay as labelled placeholders.

## Open items in the code

Found on 2026-12-31 and not yet fixed.

1. `section-heading.tsx`, `about.tsx`, `faqs.tsx`: `max-w-[640px]` and `max-w-[880px]` can become `max-w-measure` and `max-w-measure-wide`.
2. `header.tsx`: `h-18` and `4.5rem` can use `header`.
3. Icon sizes mix `size={18}`, `size={20}`, `size={22}` and `size-5`.
4. Unused tokens: `shadow-deck`, `shadow-float`, `bg-hero-navy`, `text-h1`.
