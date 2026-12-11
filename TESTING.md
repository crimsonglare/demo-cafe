# V7 verification

- Node syntax checks for all scripts and offline build passed.
- Chromium inline harness with exact page CSS/JS: all six pages render without JS page errors; no horizontal overflow at 320, 375, 768, 900, 1024 and 1440px.
- At 1440×900 CSS pixels, first menu card starts at y=320, first event card y=162, first guest button y=288.
- Menu search and detail dialog, event enquiry dialog, reservation selection and review, and the unconfigured Call dialog passed.
- Phone control visible across all tested viewport widths; a verified phone number must be configured in assets/js/contact.js before real dialling is possible.
- No demo/fictional/sample labels remain in public page source or JS copy. Reservation and enquiry submission screens retain accurate local-storage-only notices.
- Existing gallery equal-sized tiles, photo references, branding colours, homepage slideshow and motion code retained. Photo downloads/loading, live deployment, actual call routing and local-storage persistence not verified in this offline harness. No new photographs or actual contact number supplied.
