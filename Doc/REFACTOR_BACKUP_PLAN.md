# Refactor & Deduplication Backup Plan

**Date:** July 31, 2026
**Purpose:** Massive codebase scan for dead code, unused dependencies, and duplicated components to improve website load speeds and reusability.

## Revert Instructions
If any part of this refactor breaks the application (especially authentication flows or dashboards), you can instantly revert all changes to the exact state before this refactor started.

A dedicated Git commit has been created as a restore point:
**Commit Message:** `chore: pre-refactor backup for unused and duplicate code removal`

### How to Revert:
1. Open your terminal.
2. Run `git log --oneline` to find the commit hash for the "chore: pre-refactor backup..." commit.
3. Run `git reset --hard <COMMIT_HASH>` to instantly revert all files to the backup state.

## Detailed Changes Being Made
The following changes are being executed in this refactor:

### Phase 1: Dead Code Removal
- **Dependencies removed:** `@libsql/client`, `compression`, `eslint-config-prettier`, `eslint-plugin-prettier`, `prettier`.
- **Files modified:**
  - `Source/package.json`
  - `Source/lib/ui.ts` (removed unused tailwind strings)
  - `Source/lib/firebase/config.ts` (removed unused `app` export)
  - `Source/lib/circuit-breaker.ts` (removed unused `CircuitBreakerError`)
  - `Source/components/ui/input.tsx` (removed unused `InputProps`)
  - `Source/components/ui/textarea.tsx` (removed unused `TextareaProps`)

### Phase 2: Auth Layout Deduplication
- **New File:** `Source/components/layout/AuthLayout.tsx` (A unified layout component for all auth pages).
- **Files modified:** 
  - `Source/app/login/page.tsx`
  - `Source/app/register/page.tsx`
  - `Source/app/staff/login/page.tsx`
  - `Source/app/verify/page.tsx`
  - `Source/app/reset-password/page.tsx`
  - *All auth pages are being refactored to use `<AuthLayout>` instead of their own identical container divs.*

### Phase 3: Dashboard & Actions Deduplication
- **Files modified:**
  - `Source/app/lab/dashboard/LabTestManager.tsx` (Internal logic deduplication)
  - `Source/admin/doctors/actions.server.ts` (Query deduplication)
  - `Source/lab/dashboard/actions.ts` (Query deduplication)

**Note:** If any specific page crashes (e.g. login page), you can selectively checkout that file from the backup commit instead of reverting the whole project:
`git checkout <COMMIT_HASH> -- Source/app/login/page.tsx`
