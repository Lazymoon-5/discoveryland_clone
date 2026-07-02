# Tuesday Build Notes — Day 1 Foundation

## What's In This Delivery

This zip contains a complete, working website that you can open in any browser immediately. All 8 major sections are built, styled, and responsive.

## Sections Included

1. **Navigation** — Fixed header with logo, menu links, search icon, and responsive hamburger menu
2. **Hero** — Full-screen section with animated title, subtitle, and two CTA buttons
3. **Our Worlds** — 6 community cards with region-based filter tabs and hover effects
4. **Real Estate** — 4 property cards with type-based filter tabs, specs (sq.ft, beds, baths), and badges
5. **Experiences** — Centered showcase image with overlay text
6. **Discovery Family** — 3 feature cards with SVG icons, descriptions, and links
7. **CTA / Contact** — Call-to-action cards + full contact form with validation
8. **Footer** — 4-column layout with brand info, navigation links, newsletter signup, and legal links

## CSS Architecture

| File             | Purpose                                        |
|------------------|------------------------------------------------|
| `reset.css`      | Browser normalization, consistent defaults     |
| `variables.css`  | All design tokens as CSS custom properties     |
| `style.css`      | Section layouts, grid, typography, animations  |
| `components.css` | Buttons, forms, badges, alerts, utilities      |
| `responsive.css` | Mobile, tablet, desktop, large breakpoints     |

## JavaScript Features

- **Navigation**: Scroll-aware background change
- **Mobile Menu**: Hamburger toggle with animated icon, ESC to close
- **Filter Tabs**: Category-based filtering with fade animation
- **Smooth Scroll**: Anchor links with nav height offset
- **Scroll Animations**: IntersectionObserver-based fade-in
- **Form Validation**: Name, email, message validation with error messages
- **Newsletter**: Email validation with success confirmation
- **Search**: Basic search prompt
- **Resize Handler**: Auto-close mobile menu on desktop resize

## Images

SVG placeholders are used in place of real photography. Each has a luxury gradient background with the community/property name. Replace with real JPG/PNG images by updating the `src` attributes in `index.html` — filenames and paths are already organized.

## How to Use

1. Extract the zip
2. Open `index.html` in your browser
3. Everything works out of the box

## Next Steps (Wednesday)

- Enhanced animations and transitions
- Image lazy loading
- SEO meta tags (OpenGraph, Twitter, JSON-LD)
- Performance improvements
