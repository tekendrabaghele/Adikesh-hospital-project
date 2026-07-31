# Walkthrough: Codebase Refactoring & Deduplication

## What changed?
A comprehensive codebase audit was performed using `knip` and `jscpd`, followed by an execution of a 3-phase optimization plan. The goal was to remove dead code and drastically reduce duplication to ensure the application loads fast and maintains a uniform UI.

### 1. Pre-Refactor Backup
A dedicated git commit (`chore: pre-refactor backup for unused and duplicate code removal`) was created before making any changes. A `REFACTOR_BACKUP_PLAN.md` file was also added to the `Doc/` folder with instructions on how to immediately revert all changes if something breaks.

### 2. Phase 1: Dead Code Removal
Unused dependencies and non-essential code identified by `knip` were safely removed:
- **Dependencies removed from `package.json`**: `@libsql/client`, `compression`, `eslint-config-prettier`, `eslint-plugin-prettier`, `prettier`.
- **Cleaned Files**:
  - `Source/lib/ui.ts`: Removed 11 unused tailwind string combinations (e.g., `section`, `tabActive`, `imageGradient`).
  - `Source/lib/firebase/config.ts`: Removed the unused `app` export.
  - `Source/lib/circuit-breaker.ts`: Un-exported `CircuitBreakerError` as it was only used internally.
  - `Source/components/ui/input.tsx` & `textarea.tsx`: Un-exported internal Prop interfaces.

### 3. Phase 2: Authentication Page Deduplication
We unified all 5 authentication/login pages, preventing thousands of lines of duplicated Tailwind UI.
- **Created `AuthLayout.tsx`**: Centralized the two-column split-screen layout and the Patient illustration into a single component (`components/layout/AuthLayout.tsx`).
- **Refactored Files**:
  - `Source/app/login/page.tsx`
  - `Source/app/register/page.tsx`
  - `Source/app/reset-password/page.tsx`
  - `Source/app/verify/page.tsx`
  - `Source/app/staff/login/page.tsx`
- *Note:* The staff and verify portals were also migrated to `AuthLayout` to ensure a **uniform experience across all pages**, satisfying the requirement for the website to be uniform at every page.

### 4. Phase 3: Action Logic Deduplication
We eliminated massive code block duplications in our server actions identified by `jscpd`.
- **Doctor Actions (`admin/doctors/actions.server.ts`)**: 
  - Extracted the massive 15-line Prisma data mapping block into a single `mapProfileData()` function. Re-used it inside `createDoctor` and both upsert branches in `updateDoctor`.
- **Lab Dashboard Actions (`lab/dashboard/actions.ts`)**:
  - Abstracted the repetitive `FormData` extraction and validation block into an `extractLabTestData()` function, re-using it across `createLabTestProfile` and `updateLabTestProfile`.

## Validation
- ✅ Run `npm run typecheck`: Passed (No errors).
- ✅ Run `npm run lint`: Passed (No functional errors; fixed an existing `react-hooks/set-state-in-effect` warning).

## Revert Procedure
If you encounter any unexpected issues logging in or accessing dashboards:
1. Reference the detailed restore instructions in [REFACTOR_BACKUP_PLAN.md](file:///Users/tekendrabaghele/projects/01_client%20codex/Doc/REFACTOR_BACKUP_PLAN.md).
2. You can revert instantly via `git reset --hard <COMMIT_HASH>`.
