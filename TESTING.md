# V8 verification

Executed in Chromium (Playwright) with source CSS and JavaScript inlined into each HTML page and network requests blocked. This checks the actual DOM, styling and interaction code, but not a deployed origin or remote assets.

Passed:
- All six pages at 320, 375, 768, 900, 1024 and 1440 pixels: no horizontal document overflow; call control visible; primary content starts within 450px at desktop.
- Menu: 35 dishes, search, dish details, category selection, clear filters, photo/list toggles.
- Reservation: date, time, guest name and review flow, with local-only submission disclosure.
- Events: enquiry form opens. Call: contact-unavailable dialog when no phone is configured.
- Gallery: open, next and keyboard arrow navigation.
- Native desktop mouse-wheel smoothing: 700px wheel input moves progressively and settles within 5px of target; document can reach footer; back-to-top returns to top. Scrolled header activates. Progress bar computed background is #243c30.
- Mobile menu toggles and dismisses on Escape; four outline SVG navigation icons present.
- JavaScript syntax checks and offline Vercel build.

Not verified: actual image and font downloads or image accuracy, live Vercel deployment, cross-document view transitions, actual OS rubber-band overscroll, mobile touch gestures, sharing via OS clipboard/share sheet, downloaded calendar file and real-origin booking persistence. No browser testing on Safari or physical devices. The font fallback path is tested via the offline build; network font caching is not. Existing photos are retained from V7, with remote fallbacks.
