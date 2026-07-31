# Require Authentication for Appointment Booking

This plan outlines the changes required to enforce authentication for patients before they can book an appointment, ensuring medical records and appointments are linked to verified patient identities.

## Proposed Changes

### Booking Flow Pages and Components
#### [MODIFY] [page.tsx](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/app/book/page.tsx)
- Add server-side authentication check using `getUser()`.
- If no user is found, invoke `redirect('/login?callbackUrl=/book')` to force login.
- Only render the `BookForm` if the user is authenticated.

#### [MODIFY] [BookForm.tsx](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/app/book/BookForm.tsx)
- Remove `name`, `email`, and `mobile` input fields.
- The form will now only collect `doctor_id`, `date`, and `time` for the authenticated user.

#### [MODIFY] [actions.ts](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/app/book/actions.ts)
- Enforce that the user returned by `getUser()` is valid and has the `PATIENT` role.
- Remove the `prisma.user.upsert` block that currently creates or updates a patient record based on email.
- Directly create the `appointment` record using the authenticated user's ID (`user.id`) as the `patient_id`.
- Remove manual validation for name/email/mobile since they are no longer submitted by the form.

### Documentation Updates
- Update `Doc/USER_FLOWS.md`
- Update `Doc/FEATURES.md`
- Update `Doc/REQUIREMENTS.md`
