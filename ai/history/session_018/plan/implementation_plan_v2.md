# Global Header Search Implementation (Yashoda Hospitals Inspired)

## Goal
Activate the global search icon in the header so it opens a modern, full-screen search modal. The modal will allow users to search across Doctors, Departments (Specialities), and Services in real-time as they type, similar to the experience on Yashoda Hospitals' website.

## Proposed Changes

1. **Global Search API (`/api/search/route.ts`)**:
   - Create a new API route that accepts a `q` search parameter.
   - It will perform three parallel Prisma queries (with `contains: query`):
     - `User` (where role is DOCTOR) to search by name.
     - `Department` to search by name or description.
     - `Service` to search by name or description.
   - It returns a combined JSON payload of the results.

2. **GlobalSearch Client Component (`Source/components/layout/GlobalSearch.tsx`)**:
   - Create a new client-side modal component.
   - It will contain a large, auto-focused text input field.
   - Below the input, it will display results categorized into three distinct columns: **Doctors**, **Specialities**, and **Services**.
   - Will include keyboard shortcuts (e.g., `Escape` to close) and handle debouncing the user's keystrokes to minimize database hits.
   - Clicking a result will instantly route the user to the appropriate page (e.g., `/book?doctor=id`, `/departments`, or `/services`).

3. **Header Integration (`Source/components/layout/Header.tsx`)**:
   - Note: Since `Header.tsx` is currently a Server Component to support fast static rendering (SSG), we cannot directly add `useState` to it. We will either:
     - Make `GlobalSearch` a standalone Client Component that exports its own search icon trigger and mount *that* in `Header.tsx`.
     - Replace the current `<button>` with `<GlobalSearchTrigger />`.

## User Review Required
> [!IMPORTANT]
> The search will query the Turso database dynamically as the user types (with a slight 300ms debounce to prevent spam). We will group results exactly like top-tier enterprise sites. Does this architecture match your expectations for the global search?

## Verification Plan
- Click the Search icon in the header.
- Verify the modal smoothly drops down or fades in.
- Type a query (e.g., "Cardio") and verify that Cardiologists, the Cardiology Department, and Cardiology Services appear instantly in their respective columns.
- Click a result and verify it navigates to the correct page.
