# Codebase Audit and Refactoring Plan

I have successfully scanned the entire codebase using specialized code analysis tools (`knip` for unused/dead code, and `jscpd` for duplicated code). Here are the results of the line-by-line audit and the proposed plan to improve the codebase's reusability and performance.

## User Review Required

> [!WARNING]  
> Refactoring deeply integrated logic (such as Authentication flows and Dashboards) can introduce regressions. Please review the proposed deduplications carefully and let me know if you would prefer to skip any specific parts (e.g. keeping auth pages separate for future divergence).

## Findings

### 1. Unused / Dead Code (Found via Knip)

**Dependencies & DevDependencies:**
- `@libsql/client`, `compression`, `eslint-config-prettier`, `eslint-plugin-prettier`, `prettier` are installed but unused.

**Unused Exports:**
- `lib/ui.ts`: `section`, `sectionHero`, `cardHover`, `cardDept`, `iconBox`, `tabActive`, `tabInactive`, `imageGradient`, `heading2`, `subtext`, `oauthButton`
- `lib/firebase/config.ts`: `app`
- `lib/circuit-breaker.ts`: `CircuitBreakerError`
- `components/ui/input.tsx` & `textarea.tsx`: Unused interface exports (`InputProps`, `TextareaProps`)

**Unused Files:**
- Various scripts in the `scripts/` directory (e.g. `cleanup-firebase.ts`, `seed-admin.ts`, etc.) and `test_groq.js`.

### 2. Duplicated Code (Found via JSCPD)

**Auth Pages Clones:**
There are massive clones between the authentication pages:
- `app/login/page.tsx`
- `app/register/page.tsx`
- `app/staff/login/page.tsx`
- `app/verify/page.tsx`
- `app/reset-password/page.tsx`
These pages share identical UI scaffolding (up to 39 lines of identical clone) which should be unified into a single `<AuthLayout>` or reusable `<AuthCard>` component.

**Dashboard Components Clones:**
- `app/admin/dashboard/page.tsx` and `app/doctor/dashboard/page.tsx` share significant identical layout and data fetching logic.
- `app/admin/dashboard/AdminPatientList.tsx` and `app/doctor/dashboard/AppointmentList.tsx` share identical table/list rendering structures.
- `app/lab/dashboard/LabTestManager.tsx` has internal duplication within its own file (up to 15 lines repeated multiple times).

**Server Actions Clones:**
- Self-clones found within `admin/doctors/actions.server.ts`, `lab/dashboard/actions.ts`, and `receptionist/dashboard/actions.ts` due to repetitive database operations.

## Proposed Changes

---

### Phase 1: Remove Dead Code

#### [MODIFY] package.json
- Remove unused dependencies: `@libsql/client`, `compression`, `eslint-config-prettier`, `eslint-plugin-prettier`, `prettier`.

#### [MODIFY] lib/ui.ts
- Delete the 11 unused Tailwind layout classes to reduce bundle overhead.

#### [MODIFY] lib/firebase/config.ts, lib/circuit-breaker.ts, components/ui/input.tsx, components/ui/textarea.tsx
- Remove all unused exports.

---

### Phase 2: Deduplicate Auth Components

#### [NEW] components/layout/AuthLayout.tsx
- Extract the identical wrapping layout (backgrounds, containers, headers) from all Auth pages into a single reusable layout component.

#### [MODIFY] app/login/page.tsx, app/register/page.tsx, app/staff/login/page.tsx, app/verify/page.tsx, app/reset-password/page.tsx
- Refactor to wrap their unique forms inside the new `<AuthLayout>`, deleting hundreds of duplicated lines.

---

### Phase 3: Deduplicate Dashboards and Actions

#### [MODIFY] app/lab/dashboard/LabTestManager.tsx
- Extract repetitive table/form logic into a small reusable internal helper component or function.

#### [MODIFY] admin/doctors/actions.server.ts & lab/dashboard/actions.ts
- Centralize identical database queries into shared helper functions.

---

## Verification Plan

### Automated Tests
- Run `npm run typecheck` to ensure no TypeScript errors were introduced by the refactor.
- Run `npm run lint` to ensure code style remains valid.

### Manual Verification
- Deploy the dev server and manually visit the Login, Register, Admin Dashboard, and Lab Manager to ensure UI consistency and functionality remain intact.

---

**Do you approve this implementation plan, or would you like me to adjust the scope (e.g., skip Phase 3 or focus only on Phase 1)?**
