# Wednesday Build Notes — Day 2 Features

## What's New in This Delivery

This zip builds on Tuesday's foundation with real online images, lazy loading, enhanced animations, full SEO, and polished interactions.

## Key Changes from Tuesday

### 1. Online Images (Replacing SVG Placeholders)
All 11 images now load from Unsplash via direct URLs — no local image files needed.

| Image | Source |
|---|---|
| Hero Background | Mountain landscape aerial |
| Moncayo | Tropical beach, Costa Rica |
| Territory 1889 | Mountain peaks |
| Discovery Dunes | Desert landscape |
| CostaTerra | Coastal ocean view |
| Tenuta Toscana | Rolling green hills |
| Mohala | Hawaiian beach |
| West Beach Residence | Modern luxury home |
| Coco Cottage | Luxury residential exterior |
| South Shore Villa | Contemporary villa |
| Estate 89 | Modern architecture home |
| Experiences | Luxury resort pool |

### 2. Image Lazy Loading
- Uses `IntersectionObserver` to detect when images approach the viewport
- Images use `data-src` attribute — swapped to `src` when visible
- Color-matched SVG placeholders shown while loading
- Fade-in transition when real image loads
- Preloading via hidden `Image()` object for smooth swap
- Error fallback keeps placeholder if load fails
- Starts loading 200px before viewport entry

### 3. SEO Meta Tags
- Standard meta: description, keywords, author, robots, canonical
- OpenGraph: type, title, description, image, url, site_name, locale
- Twitter Card: card type, title, description, image
- JSON-LD: RealEstateAgent structured data with name, description, address, contact
- Preconnect + DNS prefetch for Unsplash CDN

### 4. Enhanced Animations
- `slideInLeft` / `slideInRight` — horizontal entrance
- `scaleIn` — scale from 0.9 to 1.0
- `slideUp` — vertical entrance
- Staggered filter animation — cards appear sequentially
- Staggered mobile menu — links animate in one by one
- "View Community →" hover text on world cards
- Gold underline animation on property card hover

### 5. Back-to-Top Button
- Appears after scrolling 600px
- Smooth scroll to top on click
- Hover effect with gold accent
- Responsive sizing (smaller on mobile)
- Uses Flexbox to center the SVG icon

### 6. Form Improvements
- Real-time validation on blur and input events
- Required fields marked with gold asterisks
- Submit button shows "Sending..." loading state
- Newsletter button shows "..." loading state
- Autocomplete attributes for better UX

### 7. Performance
- `<link rel="preconnect">` for Unsplash CDN
- `<link rel="dns-prefetch">` for faster DNS
- All scroll listeners use `{ passive: true }`
- Resize handler debounced at 250ms
- Lazy images start loading 200px before viewport
- Width/height attributes on images prevent layout shift

## Flexbox Usage (Unchanged)
All layouts continue to use 100% Flexbox — no CSS Grid anywhere.
22+ flex containers across navigation, grids, forms, footer, and the new back-to-top button.

## How to Use
1. Extract the zip
2. Open `index.html` in your browser
3. Images load from Unsplash (requires internet connection)
