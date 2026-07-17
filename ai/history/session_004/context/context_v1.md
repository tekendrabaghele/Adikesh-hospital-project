# Project Context (Session 004, State v1)

## Current Status
- **Phase 1 (Setup & Basic Pages)**: Completed.
- **Phase 2 (Database & OTP Auth)**: Implemented, but several bugs identified during QA (OTP Crash, Middleware Redirects, Form submission).
- **Phase 3 (Staff Auth & Portals)**: Planned. Implementation plan is drafted in `plan/implementation_plan_v1.md`.

## Immediate Handoff State
Currently pausing execution to allow the user to review the comprehensive Phase 2 Bug Report. No code has been modified to fix the bugs yet. 
Once the user approves, the immediate next action is to systematically fix the Phase 2 bugs before moving into the Phase 3 feature development.

## Technical Details
- **Stack**: Next.js 15 (App Router), Tailwind CSS, SQLite, Prisma.
- **Rules Updated**: `AGENTS.md` now enforces strict chronological chat logs, structured subagent recordings, and dedicated `artifacts/` folders for every session.
