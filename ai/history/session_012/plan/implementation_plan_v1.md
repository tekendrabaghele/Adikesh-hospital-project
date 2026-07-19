# Yashoda Hospitals Header Implementation

This plan outlines the steps to recreate the complex, premium header from Yashoda Hospitals while seamlessly integrating our existing role-based authentication logic.

## Goal Description

Replace the current minimal Shadcn-based header with a full-width, multi-layered enterprise hospital header mimicking Yashoda Hospitals. This includes a Top Utility Bar (for emergency contacts) and a Main Navigation Bar with robust dropdown menus.

## User Review Required

> [!IMPORTANT]
> **Authentication Placement**: Yashoda's header doesn't naturally have "Login/Logout" buttons prominently displayed, as it's a public informational site. I plan to add the **"Login" / "Dashboard"** buttons to the far right of the Main Navigation Bar (where Yashoda typically places their search icon) to ensure our app's functionality remains accessible. 

> [!WARNING]
> **Mega-Menus vs Standard Dropdowns**: Yashoda has massive mega-menus for "Specialities" and "International Patient". Since we don't have hundreds of pages yet, I will build standard, elegant dropdown menus for now that *look* like Yashoda's style, but they won't span the entire width of the screen unless we add more content later.

## Open Questions

> [!IMPORTANT]
> 1. What phone numbers would you like displayed in the top utility bar? (I will use placeholder numbers for now).
> 2. Do you have a specific logo you want to use, or should I continue using the text-based "Adikesh" logo with the activity icon?
> 3. Should the top utility bar be hidden on mobile to save space, or kept visible?

## Proposed Changes

### Components Layer

#### [MODIFY] [Header.tsx](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/components/layout/Header.tsx)
- Re-architect the entire component into a two-tier structure.
- **Top Tier (Utility Bar)**: Dark background, containing emergency contact numbers and smaller utility links (e.g., language placeholder).
- **Bottom Tier (Main Header)**: White background, containing the Logo, Navigation Menus, and Auth/Book CTA buttons.
- Implement hover-based dropdown menus for navigation items to match the Yashoda aesthetic.
- Ensure the header remains sticky on scroll.
- Integrate the existing `getServerUser()` logic to dynamically swap out public navigation items with Dashboard links based on the user's role.

### Styles Layer

#### [MODIFY] [globals.css](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/app/globals.css)
- Add specific custom utility classes if required for the exact hover interactions and shadow treatments found on Yashoda's header (though Tailwind covers 99% of this).

## Verification Plan

### Automated Tests
- `npm run lint` and `npm run typecheck` to ensure no React hooks or TypeScript errors are introduced in the complex new header component.

### Manual Verification
- Verify the header renders correctly on Desktop (two tiers, dropdown menus functional).
- Verify the header collapses cleanly into a hamburger menu on Mobile.
- Verify that logging in successfully updates the navigation items and displays the correct Role Dashboard button.
- Toggle between Light and Dark mode to ensure text contrast remains legible in the new header design.
