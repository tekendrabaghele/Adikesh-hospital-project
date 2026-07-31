# Step-by-Step UI Porting

- [x] **Step 1: Port Global Header**
  - [x] Extract UI from `adikesh_new/apps/web/shared/components/Header.tsx`.
  - [x] Port into `Source/components/layout/Header.tsx`.
  - [x] Replace `setActiveTab` with Next.js `<Link>`.

- [x] **Step 2: Port Global Footer**
  - [x] Extract UI from `adikesh_new/apps/web/shared/components/Footer.tsx`.
  - [x] Port into `Source/components/layout/Footer.tsx`.
  - [x] Replace SPA navigation with Next.js `<Link>`.

- [x] **Step 3: Port Landing Page (HomeView)**
  - [x] Copy required images from `adikesh_new` to `Source/public`.
  - [x] Extract UI from `adikesh_new/apps/web/shared/components/HomeView.tsx`.
  - [x] Port into `Source/app/page.tsx`, retaining `unstable_cache` and Prisma fetches.
  - [x] Map Prisma data to the new UI structure instead of hardcoded data.
