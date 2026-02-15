# Specification

## Summary
**Goal:** Build “KidsPlay Desenhos” as a kid-safe web cartoons app with Internet Identity login, premium gating, favorites, ad placeholders for free users, and an admin panel to manage cartoons—using a consistent kid-friendly theme.

**Planned changes:**
- Create and apply a cohesive kid-friendly UI theme (blue/yellow/red palette, large rounded buttons, illustrated icons, subtle animations with reduced-motion support).
- Add Splash Screen with animated logo + app name and auto-redirect to Home.
- Implement bottom tab navigation with exactly: Home, Favorites, Profile (accessible, always visible on main pages).
- Build Home screen: backend-driven cartoon cards (thumbnail, title, Watch), category filter (incl. All), and Premium labels; show a banner ad placeholder for free users only.
- Build Player screen: embedded video player with title/description, Back, Favorite toggle; enforce Premium gating (route free users to Premium screen for premium-only cartoons); show interstitial ad placeholder before playback for free users only.
- Build Premium screen: benefits list, Monthly/Yearly plan UI, and simulated upgrade flow that toggles a backend premium flag for demo/testing.
- Build Profile screen: show Free/Premium status from backend, Manage Subscription (opens Premium), and Sign out.
- Implement Internet Identity authentication; create/load a user record on login and persist favorites + premium status in the backend.
- Implement backend Motoko stable data models/APIs for cartoons and users (list/get cartoons, list categories, get current user, update favorites, update premium status, admin CRUD for cartoons).
- Add Favorites tab listing favorited cartoons with the same card/watch behavior and Premium gating.
- Add admin-only panel/routes to create/update/delete cartoons with basic validation and access control by admin principals.
- Add Privacy Policy page (English, child-safe wording) accessible from Profile; ensure no comments/chat UI exists.
- Generate and include static assets (logo, splash illustration, and bottom-nav icons) under `frontend/public/assets/generated` and wire them into Splash and navigation.

**User-visible outcome:** Users can sign in with Internet Identity, browse and filter cartoons, watch free content (with ad placeholders), favorite cartoons, see favorites, and upgrade (simulated) to unlock premium-only content and remove ads; admins can manage the cartoon catalog; a Privacy Policy page is available.
