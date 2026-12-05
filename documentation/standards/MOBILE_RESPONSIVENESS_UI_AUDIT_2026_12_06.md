# Mobile responsiveness — 2026-12-06

The requested scope is phone/tablet presentation while retaining the existing desktop design, branding and workflows.

- Homepage mobile header uses a dedicated row for search and keeps navigation, theme and cart controls reachable. The menu dismisses on Escape or an outside pointer action; signed-in users can reach Dashboard through the mobile menu.
- Below 701px, the hero stacks readable copy, actions and artwork instead of squeezing copy into a partial-width column with 10px body text. Services use two columns; category labels, promotional copy and footer actions have larger text and touch areas.
- Product grids below 640px use a 150px minimum card width and 12px gaps, allowing two cards on common phones and one on very narrow screens. Variant triggers have 44px minimum height; cart labels wrap.
- Small-screen cart panels use tighter padding, smaller thumbnails, and wrapping option/total rows. Shared cards reclaim horizontal space below 400px. Product details stack through tablet widths and retain the original two-column arrangement from 1024px.
- CSS additions are restricted to small-screen media queries. No routes, authorization, validation, request payloads or checkout calculations changed.

## Validation

Targeted ESLint, TypeScript, Prettier and production build passed. HomepageProductsTest passed: 9 tests, 103 assertions. Vite retains existing runtime artwork URL warnings.

Disposable Chrome checks use synthetic SQLite records, fake notifications and fake address lookups. Homepage, shop, product details, login and registration passed page-overflow checks in light/dark themes at 320, 375, 390, 640, 768, 1024 and 1440px. Mobile menu Escape/dismissal and readable hero text were checked. Buyer, seller, rider, logistics and admin dashboards/settings passed overflow checks at 320, 768 and 1440px; buyer cart/orders were also included.

The final grid and populated cart were checked separately at seven widths in light/dark themes. A synthetic approved buyer added a product using its real cart action before checking the populated cart. The 375px shop grid fits two cards. Visual review caught a compressed voucher label at 320px; its text now retains a preferred width and moves the action to another line when necessary.

Browser evidence and reusable development scripts are kept under `.tools/development-artifacts/`: `mobile-responsive-results/`, `mobile-workspace-results/`, and `mobile-final-results/`. Homepage mobile, buyer dashboard, shop grid and populated cart screenshots were visually reviewed.

## Limits

These checks cover representative public and role screens, not every application state or route. Role overflow checks used the default light theme. Physical phones/tablets, Safari, screen readers and actual 200%/400% browser zoom were not tested. Error/loading states and every modal were not exhaustively exercised. Desktop widths were checked for reflow; a pixel comparison against the prior build was not performed. No deployment was performed. These checks do not certify WCAG conformance.

## Follow-up: shared mobile navigation drawer

Replaced the public floating dropdown with the installed Radix Sheet drawer. Public pages share a left drawer through 1100px, with logo, icon navigation rows, current-page indication and an account action at the bottom. It uses the theme tokens, dimmed backdrop, safe-area padding and a scrollable navigation region. The existing desktop navbar remains visible above 1100px. Crossing that breakpoint closes an open drawer.

All five signed-in roles reuse their existing authorized navigation. Their mobile header now has an explicit hamburger opener, while the drawer retains the brand logo. Drawer width is capped to leave outside space on a 320px screen, navigation scrolls independently of the footer, and closing restores focus to the control that opened it. Existing logistics bottom navigation is retained. Shared sheets now honor reduced-motion preferences.

Targeted ESLint, TypeScript, formatting, production build and the nine homepage feature tests passed. The drawer browser script and evidence are in `.tools/development-artifacts/mobile-drawer-check.cjs` and `mobile-drawer-results/`. Public home/shop/product checks exercise 320, 390, 768, 1024 and 1440px, light/dark drawer fit, keyboard focus, Escape, outside dismissal and navigation. Landscape footer visibility at 844x390, dismissal on resizing to desktop, and disabled animation with reduced motion also passed. All five role drawers are checked at 320, 390 and 767px. Public light/dark and admin drawer screenshots were visually reviewed. The physical-device, Safari, screen-reader and zoom limitations above still apply.
