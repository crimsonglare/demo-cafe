# V6 verification
Passed: Node syntax checks, offline build, static local references, ZIP integrity. Inline Chromium harness with bundled CSS and JavaScript (no external images): hero autoplay/manual selection; equal gallery photo sizes (within one pixel of browser rounding), lightbox next control; menu search and detail modal; booking steps through review; no horizontal overflow on about, menu, events and reservations at 320, 375, 768 and 1440px. No page script errors in that harness.

Not verified: real photo downloads and photo-to-dish accuracy, live Vercel deployment, full browser navigation or persisted bookings, final visual checks with actual photography. Direct Chromium navigation returned ERR_BLOCKED_BY_ADMINISTRATOR; the inline harness cannot validate deployment or browser storage.

After deployment: verify photo cache log, review gallery and hero in Chrome/Safari, test pause/play and reduced motion, confirm/reschedule/cancel a demo reservation, test mobile navigation and inspect photos. No ordering or checkout exists.
