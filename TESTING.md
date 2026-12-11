# V5 verification

Passed: all JavaScript files parse with Node; offline Vercel build generates six HTML pages and their assets; all static local HTML links resolve; menu contains 35 items with 35 distinct image URLs, 8 categories, and 6 featured dishes.

Not verified: actual photo downloads, photo-to-dish accuracy for every item, Vercel live deployment, browser interactions and responsive rendering (Chromium blocked navigation).

After deploying: inspect build log photo cache count; open menu and check all photos; test hero autoplay and manual controls; test category/search/diet filters and dish dialogs; create a sample booking for tomorrow, reschedule, cancel, and refresh; test event/group enquiries; test mobile nav and booking at 320/375px.
