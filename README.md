# The Usual. — V8
Fictional neighbourhood café, Hyderabad. No online ordering, checkout, payment, real restaurant or actual booking.

## Deploy on Vercel
Extract the ZIP, upload the **contents** into a GitHub repository root (index.html and vercel.json at root), import that repository into Vercel, select Other if prompted and deploy. Keep the checked-in build settings: `node scripts/build.mjs`, output `dist`. No npm packages or environment variables. Node 20+.
The build attempts to download each stock photograph into `dist/assets/images` and rewrites data to use local copies. If a photo cannot be downloaded, its original external URL remains; if that fails in a visitor's browser, the layout displays an unobtrusive unavailable notice. This is not a guarantee of photo availability: check the build log `Photo cache: N/44` and visually inspect the deployed menu before sharing. Photo bytes were not available in the creation environment; some references are unverified and may not match the proposed dish. See PHOTO-CREDITS.md. No AI food images.

## Preview locally
Run `python3 -m http.server 8000` from this directory and open http://localhost:8000. The source preview uses remote photos. For the cached build, run `node scripts/build.mjs` and serve `dist` instead. `node scripts/build.mjs --offline` tests build structure without networking.

## Demo functionality
35 fictional dishes, unique photo references, dietary filters and search; dish details; responsive navigation and slideshow; calendar and capacity simulated in browser; create/reschedule/cancel local bookings; sample event and group enquiries; gallery and café guide. Use fictional names; localStorage stays on the browser and is not synced. The booking capacity is local-only, not a real reservation system. Menu recipes, allergens, prices, schedules, and hours are fictional. Replace with verified business information before commercial launch. No trademark clearance performed. The new fixed-vector café wordmark, light variant, café seal and favicon are bundled. Headings and body prefer Fraunces and DM Sans, optionally cached during Vercel build; Georgia and system sans-serif are the fallbacks. The build logs report Font cache or a fallback warning. The gallery uses equal 4:3 image tiles with next/previous and keyboard navigation. Motion includes animated hero text, crossfades, scroll reveals, rotating seal, decorative coffee steam, menu and event interactions, and a pauseable marquee; reduced-motion preferences are respected. V5 browser storage keys are retained to preserve existing demo bookings.

## Contact setup
Set `cafeContact.phone` in `assets/js/contact.js` to a verified international-format phone number. Optional `whatsapp` (international digits) and `directions` (verified HTTPS map URL) enable the relevant footer controls. The Call control opens a contact-unavailable dialog until configured; it never dials a made-up number. Public-facing marketing copy no longer contains demo labels. Submission screens accurately explain the local-only requests. Events list activity types rather than unverified dates.

## Verification
See TESTING.md for V8 checks.

## V8 changes
- Forest-green scrollbar and top progress indicator; native page overflow and overscroll preserved. Desktop wheel smoothing is a small custom script rather than Lenis (no third-party dependency). Touch, keyboard, fine scroll deltas and reduced-motion users retain native scrolling. The OS/browser controls whether rubber-band overscroll or overlay scrollbars are visible.
- Compact dark-green scrolled header, consistent outline icons, cross-document view transitions in supporting browsers, image reveals, themed focus and selection, and a redesigned footer with back-to-top.
- Photo/list menu layouts, persistent view preference where localStorage is available, clear filters, shareable category/diet links, and a swipe-enabled gallery.
- Saved reservation requests can be downloaded as tentative calendar events; the default calendar duration is 90 minutes, not a confirmed reservation.
- Font acquisition occurs during deployment if network access permits. No font binaries are bundled. Fraunces and DM Sans are available under the SIL Open Font License; source: https://fonts.google.com/specimen/Fraunces and https://fonts.google.com/specimen/DM+Sans.
