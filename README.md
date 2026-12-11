# The Usual. — V5
Fictional neighbourhood café, Hyderabad. No online ordering, checkout, payment, real restaurant or actual booking.

## Deploy on Vercel
Extract the ZIP, upload the **contents** into a GitHub repository root (index.html and vercel.json at root), import that repository into Vercel, select Other if prompted and deploy. Keep the checked-in build settings: `node scripts/build.mjs`, output `dist`. No npm packages or environment variables. Node 20+.
The build attempts to download each stock photograph into `dist/assets/images` and rewrites data to use local copies. If a photo cannot be downloaded, its original external URL remains; if that fails in a visitor's browser, the layout displays an unobtrusive unavailable notice. This is not a guarantee of photo availability: check the build log `Photo cache: N/44` and visually inspect the deployed menu before sharing. Photo bytes were not available in the creation environment; some references are unverified and may not match the proposed dish. See PHOTO-CREDITS.md. No AI food images.

## Preview locally
Run `python3 -m http.server 8000` from this directory and open http://localhost:8000. The source preview uses remote photos. For the cached build, run `node scripts/build.mjs` and serve `dist` instead. `node scripts/build.mjs --offline` tests build structure without networking.

## Demo functionality
35 fictional dishes, unique photo references, dietary filters and search; dish details; responsive navigation and slideshow; calendar and capacity simulated in browser; create/reschedule/cancel local bookings; sample event and group enquiries; gallery and café guide. Use fictional names; localStorage stays on the browser and is not synced. The booking capacity is local-only, not a real reservation system. Menu recipes, allergens, prices, schedules, and hours are fictional. Replace with verified business information before commercial launch. No trademark clearance performed. Georgia and system sans-serif typography are used as offline-safe alternatives to the planned Fraunces and DM Sans.

## Verification
JavaScript syntax, menu data uniqueness, static file links and offline build passed. Chromium navigation was blocked by the environment (ERR_BLOCKED_BY_ADMINISTRATOR), so the rendered site, interactions, mobile layout and actual image downloads were not verified here.
