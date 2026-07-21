# SSG Caching & Client-Side Hydration Implementation

## What changed
We completely removed dynamic layout rendering from the public-facing pages, allowing Next.js to fully compile them as Static HTML (Full Route Cache) at build time. 

Previously, the global `<Header />` read a session cookie using `cookies()`. By moving this single authentication check into a dedicated Client Component (`<AuthNav />`), the server is no longer forced to dynamically render the entire application shell on every request.

## How it works
1. **Static Shell**: When a user visits `/`, `/doctors`, `/departments`, `/services`, or `/announcements`, the Vercel edge network serves the pre-built HTML instantly.
2. **Client-Side Hydration**: A fraction of a second later, the `<AuthNav />` client component fires a request to `/api/auth/me`. If the user has a valid Firebase session, the Dashboard and Logout buttons gracefully populate in the header.
3. **Data Caching**: The expensive Prisma queries driving these pages are wrapped in `unstable_cache` with a 1-hour revalidation window (`export const revalidate = 3600`), ensuring the pages remain static but naturally update their content over time.

## Verification
- Verified by running `npm run build`. 
- Next.js successfully marked `/`, `/doctors`, `/announcements`, `/departments`, and `/services` as `○ (Static)`. 

## Next Steps
This vastly decreases server rendering costs, drops the Time-To-First-Byte (TTFB) to near zero, and ensures the site can withstand massive traffic spikes without hammering the Turso database.
