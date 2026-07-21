# Global Search Implementation

## What changed
We replaced the static, inactive search button in the navigation header with a fully interactive, premium Global Search experience similar to top hospital networks like Yashoda Hospitals.

## How it works
1. **The API (`/api/search`)**: When a user types a query, this unified endpoint performs parallel database queries to find matching **Doctors**, **Specialities** (Departments), and **Services** (Procedures).
2. **The Modal (`GlobalSearch.tsx`)**: Clicking the search icon dims the background and drops down a full-screen search interface. 
3. **Real-time UX**: As you type, requests are debounced by 300ms to prevent spamming the database. The results stream in instantly and are grouped logically into clean columns.
4. **Quick Routing**: Clicking any doctor, department, or service in the results instantly routes the user to the correct booking page or details page.

## Verification
- Run `npm start` and visit `http://localhost:3000`.
- Click the search icon in the top right.
- Type "Cardio" or "Neuro" and watch the specialities, procedures, and relevant doctors populate.

## Next Steps
This powerful discovery feature significantly enhances patient UX, making it effortless to navigate the hospital's offerings. Future improvements could include caching popular searches or logging queries for analytics!
