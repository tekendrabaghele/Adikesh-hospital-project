# Task List: Require Authentication for Booking

- `[/]` 1. Modify `Source/app/book/page.tsx`
  - Add authentication check `getUser()`.
  - Redirect unauthenticated users to `/login?callbackUrl=/book`.
  - Pass the authenticated user's `name`, `email`, and `mobile_number` to `BookForm`.
- `[ ]` 2. Modify `Source/app/book/BookForm.tsx`
  - Keep `name`, `email`, and `mobile` fields.
  - Pre-fill fields using the authenticated user's data.
  - Allow editing of name and mobile (keep email disabled to prevent login issues).
- `[ ]` 3. Modify `Source/app/book/actions.ts`
  - Enforce authentication check (role PATIENT).
  - Update the user's `name` and `mobile_number` if changed.
  - Create the `appointment` linked to `user.id`.
- `[ ]` 4. Update Documentation
  - Update `Doc/USER_FLOWS.md`
  - Update `Doc/FEATURES.md`
  - Update `Doc/REQUIREMENTS.md`
