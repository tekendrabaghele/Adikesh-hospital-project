# Static Rendering & Caching for Public Pages

The goal is to serve public pages (Home, Doctors, Departments, Services, Announcements) instantly by utilizing Next.js's Full Route Cache (Static Site Generation / ISR), while keeping the personalized Header region dynamic.

## Current Problem
Currently, the `RootLayout` includes the `<Header />` component, which calls `getUser()` (a function that reads `cookies()`). In Next.js, reading `cookies()` during server rendering opts the *entire route* into dynamic rendering. This means every public page is re-rendered on every single visitor request, placing unnecessary load on the server and database.

## Proposed Changes

1. **Client-Side Hydration (The "Hole")**:
   - Create a new Client Component `AuthNav.tsx` in `Source/components/layout/`.
   - Remove the `cookies()` read from the server-side `<Header />` component.
   - The `<Header />` will mount `<AuthNav />`, which will use client-side hydration (a lightweight fetch to a new `/api/auth/me` endpoint) to determine if the user is logged in. 
   - This single change allows Next.js to statically compile all public pages at build time.

2. **API Endpoint**:
   - Create `/api/auth/me/route.ts` which safely reads the session cookie and returns the user's basic role and status.

3. **Incremental Static Regeneration (ISR)**:
   - Add `export const revalidate = 3600;` (1 hour) to all major public pages:
     - `app/page.tsx`
     - `app/doctors/page.tsx`
     - `app/announcements/page.tsx`
     - (Departments and Services already have `revalidate = 60`, we will standardize them).
   - This ensures the static HTML is cached and served directly from the edge, regenerating in the background if content changes.

4. **Data Caching (Cache Keys)**:
   - For database calls that power these static pages, wrap them in Next.js `unstable_cache`. We will explicitly pass cache keys (e.g., `['doctors-list', 'en']`) to account for future locale variations, adhering directly to the prompt's requirements.

## User Review Required
> [!IMPORTANT]
> The personalized "Dashboard/Logout" buttons in the Header will now load a few milliseconds after the page renders on the client side (Client-Side Hydration). The rest of the page will load instantly. Does this approach align with your expectations for the "hole" strategy?

## Verification Plan
- Build the app (`npm run build`).
- Verify that Next.js outputs `○  (Static)` or `●  (SSG)` next to the public routes (`/`, `/doctors`, etc.) instead of `ƒ  (Dynamic)`.
- Test the login flow to ensure the `AuthNav` correctly hydrates the dashboard link.
