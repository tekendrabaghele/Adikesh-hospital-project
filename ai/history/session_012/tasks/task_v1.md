# Yashoda Hospitals Header Tasks

- `[x]` Install `lucide-react` icons (if not already) for search/phone icons.
- `[x]` Update `Source/components/layout/Header.tsx` to implement a two-tier Yashoda-style header:
  - `[x]` **Top Utility Bar**: Dark background (`bg-[#3b2b56]` or similar Yashoda purple/dark color) with 24/7 Helpline (+91 40 4567 4567) and International (+91 80659 06200).
  - `[x]` **Main Navigation Bar**: White background containing Logo and Mega-menu style Navigation items.
- `[x]` Implement standard CSS hover-dropdown menus for navigation items to match Yashoda aesthetic (About, Specialities, Patient Info, etc.).
- `[x]` **Approach A (Hidden Portal) Logic**:
  - `[x]` For anonymous users: display exactly zero login/portal buttons.
  - `[x]` For authenticated users: replace the utility bar (or add to it) a "Dashboard" link and a "Logout" button.
- `[x]` Verify responsiveness (hamburger menu for mobile).
- `[x]` Verify contrast and aesthetics (matching Yashoda's clean, premium look).
