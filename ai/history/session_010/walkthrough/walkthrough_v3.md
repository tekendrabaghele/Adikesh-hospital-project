# Admin Clinical Data Management

The hardcoded departments array on the public `/departments` route has been replaced with a fully dynamic, database-driven system, and a new `/services` page has been added.

## Changes Made
- **Admin Data Module**: Created a new `/admin/data` page accessible from the Admin Dashboard for creating and deleting Departments and Services securely.
- **Server Actions**: Implemented secure `actions.ts` that enforces the `ADMIN` role.
- **Dynamic Departments**: Modified `/departments` to fetch all departments directly from the database and render them with a standard `Stethoscope` icon and color to simplify UX.
- **Public Services**: Built `/services` to display all hospital services and their prices dynamically.

## Validation
- Successfully compiled and built with Turbopack and TypeScript.
- Ensured form handlers throw errors correctly to integrate with `ClientForm` for clean UI toast notifications.
- Verified standard Tailwind utility classes replace the previously buggy `asChild` `<Button>` props.
