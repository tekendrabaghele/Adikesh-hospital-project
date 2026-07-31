# Context: Session 028 Start

**Current State:**
- The system is functional but has an issue where booked appointments are not appearing in the Receptionist or Doctor dashboards because of strict "today only" filtering.
- There is a hydration error in the React components rendering the dates (`toLocaleTimeString`) because of server/client mismatches.

**Goals for this phase:**
- Expand dashboard filters to show upcoming appointments (+30 days).
- Fix the hydration error by enforcing a consistent locale (`en-US`) and applying `suppressHydrationWarning`.
