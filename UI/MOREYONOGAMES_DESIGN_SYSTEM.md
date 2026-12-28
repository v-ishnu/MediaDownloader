# MOREYONOGAMES_DESIGN_SYSTEM.md

Extracted directly from `https://moreyonogames.com/` live stylesheets (HTTP 200, 290,711 bytes HTML + Astra/Elementor CSS; 2,168 CSS variables analyzed).

> Note: Chrome DevTools remote debugging was unavailable in this session, so design tokens were extracted directly from the live production CSS rather than rendered screenshots.

## Extracted Brand Palette (Actual Reference Frequency)
| Role | Hex | Usage in Reference |
| --- | --- | --- |
| Primary Brand / Accent | `#6D28D9` | Most frequent color (49 occurrences) — Royal Violet CTAs, highlights, active states |
| Accent Hover / Bright | `#7C3AED` | Interactive hover/focus accent (5 occurrences) |
| Soft Violet Tint | `#F5F3FF` | Badges, soft highlight panels (7 occurrences) |
| Light Background | `#F8FAFC` / `#FCFBFE` | Clean soft slate/violet page canvas |
| Light Surface | `#FFFFFF` | Cards, header, modals, inputs |
| Light Border | `#E2E8F0` | Card/divider borders (15 occurrences) |
| Light Primary Text | `#0F172A` / `#1E293B` | Headings and primary copy |
| Light Secondary Text | `#475569` / `#64748B` | Descriptions, labels, nav links |
| Success | `#10B981` | Status checkmarks & ready states |
| Brand Deep / Highlight | `#060097` / `#C10FFF` / `#FFCD57` | Global Astra palette accents |

## Dark Mode Adaptation (Preserves Royal Violet Brand Identity)
| Token | Light | Dark |
| --- | --- | --- |
| `--bg` | `#F8FAFC` | `#0B0D14` |
| `--surface` | `#FFFFFF` | `#131622` |
| `--surface-2` | `#F5F3FF` | `#1C2030` |
| `--fg` | `#0F172A` | `#F1F5F9` |
| `--fg-muted` | `#475569` | `#94A3B8` |
| `--border` | `#E2E8F0` | `#282E42` |
| `--accent` | `#6D28D9` | `#8B5CF6` |
| `--accent-hover` | `#7C3AED` | `#7C3AED` |

## Typography
- **Headings (`h1`, `h2`, `h3`, `h4`)**: **`Outfit`** (loaded via `next/font/google`)
- **Body & UI**: **`Plus Jakarta Sans`** (loaded via `next/font/google`)

## Radii & Layout
- Cards / feature panels: `16px` (`rounded-2xl`)
- Buttons / inputs / dropdown items: `12px` (`rounded-xl`)
- Small badges / chips: `8px` (`rounded-lg`)
- Full pills: `9999px` (`rounded-full`)
