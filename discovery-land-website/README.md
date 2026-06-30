# Discovery Land Company — Website

A professional, responsive website inspired by [discoverylandco.com](https://discoverylandco.com/), built with pure HTML, CSS, and vanilla JavaScript.

## Quick Start

1. Extract the zip file
2. Open `index.html` in your browser
3. That's it — no build step, no dependencies

## File Structure

```
discovery-land-website/
├── index.html                    Main website (all 8 sections)
├── .gitignore                    Git configuration
├── README.md                     This file
├── DAILY-PROGRESS.md             Progress tracking
├── TUESDAY-NOTES.md              Day 1 build notes
├── assets/
│   ├── css/
│   │   ├── reset.css             Browser normalization
│   │   ├── variables.css         Design tokens (colors, fonts, spacing)
│   │   ├── style.css             Main layout and section styles
│   │   ├── components.css        Reusable components (buttons, forms, badges)
│   │   └── responsive.css        Mobile, tablet, desktop breakpoints
│   ├── js/
│   │   └── main.js               All interactive functionality
│   └── images/
│       ├── hero/                 Hero background
│       ├── communities/          6 community images
│       └── properties/           4 property images
```

## Features (Tuesday — Day 1)

- **8 Complete Sections**: Navigation, Hero, Our Worlds, Real Estate, Experiences, Discovery Family, CTA with Contact Form, Footer
- **Responsive Design**: Mobile (320px+), Tablet (576px+), Desktop (992px+), Large (1200px+)
- **Interactive Filtering**: Filter communities by region, properties by type
- **Smooth Scrolling**: Anchor links with offset for fixed nav
- **Mobile Menu**: Hamburger toggle with animated icon
- **Scroll Animations**: Fade-in elements on scroll via IntersectionObserver
- **Contact Form**: Full validation with success/error messages
- **Newsletter Signup**: Email subscription in footer
- **Search Prompt**: Basic search functionality
- **Accessibility**: ARIA labels, keyboard navigation, semantic HTML, reduced motion support
- **Print Styles**: Clean print layout

## Design Specs

| Token     | Value                           |
|-----------|---------------------------------|
| Primary   | `#1a1a1a` (Black)               |
| Secondary | `#ffffff` (White)               |
| Accent    | `#d4af37` (Gold)                |
| Light BG  | `#f5f5f5`                       |
| Dark BG   | `#0f0f0f`                       |
| Fonts     | System sans-serif + Georgia     |

## Browser Support

- Chrome 90+
- Firefox 90+
- Safari 14+
- Edge 90+
- Mobile Safari & Chrome

## Deploy to GitHub Pages

```bash
git init
git add .
git commit -m "Initial commit: Discovery Land website"
git remote add origin https://github.com/YOUR-USERNAME/discovery-land-website.git
git branch -M main
git push -u origin main
```

Then enable GitHub Pages in your repo settings (Settings → Pages → Source: main branch).

## Upcoming

- **Wednesday (Day 2)**: Enhanced animations, lazy loading, SEO meta tags, performance improvements
- **Thursday (Day 3)**: Cross-browser polish, accessibility audit, final content, production optimization
