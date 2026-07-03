# Discovery Land Company — Website

A professional, responsive website inspired by [discoverylandco.com](https://discoverylandco.com/), built with pure HTML, CSS (Flexbox), and vanilla JavaScript. Production ready — no build step, no dependencies.

## Quick Start

1. Extract the zip file
2. Open `index.html` in your browser (internet required for images)
3. That's it — deploy anywhere

## File Structure

```
discovery-land-website/
├── index.html                    Main website (8 sections, SEO, accessibility)
├── .gitignore                    Git configuration
├── README.md                     This file
├── DAILY-PROGRESS.md             3-day progress tracking
├── TUESDAY-NOTES.md              Day 1 build notes
├── WEDNESDAY-NOTES.md            Day 2 feature notes
├── THURSDAY-NOTES.md             Day 3 polish notes
├── assets/
│   ├── css/
│   │   ├── reset.css             Browser normalization
│   │   ├── variables.css         Design tokens (colors, fonts, spacing)
│   │   ├── style.css             All section styles + animations
│   │   ├── components.css        Buttons, forms, badges, utilities
│   │   └── responsive.css        Mobile, tablet, desktop, large breakpoints
│   └── js/
│       └── main.js               All interactive functionality (10 modules)
```

Images load from Unsplash CDN — internet connection required.

## Features

- **8 Sections**: Navigation, Hero, Our Worlds, Real Estate, Experiences, The Difference, Contact, Footer
- **100% Flexbox Layout**: Zero CSS Grid — all layouts use Flexbox exclusively
- **Responsive**: Mobile (320px+), Tablet (576px+), Desktop (992px+), Large (1200px+)
- **12 Online Images**: Real photography from Unsplash with lazy loading
- **Interactive Filters**: Community filter by region, property filter by type
- **Contact Form**: Real-time validation, loading states, success/error messages
- **Newsletter Signup**: Email validation with confirmation
- **Animations**: Scroll-triggered fade-in, stagger effects, slide-in, scale
- **SEO**: OpenGraph, Twitter Cards, JSON-LD structured data, semantic HTML
- **Accessibility**: Skip link, ARIA labels, keyboard navigation, focus trapping, high contrast mode
- **Performance**: Lazy loading, preconnect, passive listeners, debounced resize

## Flexbox Properties Demonstrated

| Property | Usage |
|---|---|
| `display: flex / inline-flex` | 26+ containers (nav, grids, forms, footer, buttons) |
| `flex-direction: row / column` | Responsive switching (row on desktop, column on mobile) |
| `flex-wrap: wrap` | Card grids, filter tabs, footer columns |
| `justify-content` | center, space-between, flex-start |
| `align-items` | center, stretch, flex-start |
| `align-self` | Individual item alignment overrides |
| `flex: <grow> <shrink> <basis>` | calc()-based column sizing (33%, 50%, 25%, 100%) |
| `flex-grow` | Footer brand column (2x wider than link columns) |
| `gap` | Consistent spacing in every flex container |
| `order` | Hero buttons reordered on mobile |
| `min-width` | Triggers flex-wrap when items get too narrow |

## Design Tokens

| Token | Value |
|---|---|
| Primary | `#1a1a1a` (Black) |
| Secondary | `#ffffff` (White) |
| Accent | `#d4af37` (Gold) |
| Fonts | System sans-serif + Georgia serif |

## Browser Support

Chrome 90+, Firefox 90+, Safari 14+, Edge 90+, Mobile Safari, Mobile Chrome, High Contrast Mode

## Deploy to GitHub Pages

```bash
git init
git add .
git commit -m "Discovery Land website — production ready"
git remote add origin https://github.com/YOUR-USERNAME/discovery-land-website.git
git branch -M main
git push -u origin main
```

Settings → Pages → Source: main branch.
