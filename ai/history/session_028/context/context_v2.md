# Context: Post Dashboard & Hydration Fixes

**Current State:**
- Dashboard filters now correctly show future appointments (+30 days).
- Hydration mismatch fixed with locale locking.
- A new issue was reported: The Walk-In Registration Flow in the Receptionist Portal only collects Name and Mobile, leading to incomplete profiles.

**Goals for this phase:**
- Build a new Walk-In Registration Flow that supports searching existing patients by Name/Email/Phone.
- Ensure new Walk-In patients have complete profiles containing Name, Mobile, Email, Gender, and Age before the appointment is booked.
