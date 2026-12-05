# Isabella Easter egg — 2026-12-06

Click or tap the homepage marketplace illustration five times, with no gap longer than four seconds, to discover Isabella. The existing dog cutout from the user's birthday gift project is used with permission. No personal birthday letters or other gift content is included.

The shared dialog says “You found an Easter egg!” and “Isabella is dancing just for you!” It includes a gentle CSS dance, floating hearts, pause/resume, a close action and Back to shopping. Keyboard activation uses a native button, focus returns to the artwork after closing, and reduced-motion users see a still image. The image loads only when the dialog opens. The trigger is omitted from decorative homepage backdrops used by authentication pages.

Targeted ESLint, TypeScript, formatting and production build passed. HomepageProductsTest, MarketplaceFlowTest and MarketplaceExtensionsTest passed: 53 tests, 865 assertions. The disposable Chrome check verified four clicks remain hidden, five clicks reveal the dialog, image loading, pause/resume, Escape, focus restoration and viewport fit at 320, 390, 768 and 1440px. Reduced-motion behavior passed. Mobile screenshot visually reviewed. Evidence: `.tools/development-artifacts/isabella-results/` and `isabella-check.cjs`.

Physical phone, Safari and screen-reader testing remain unverified. No server workflow or database schema changes are required.
