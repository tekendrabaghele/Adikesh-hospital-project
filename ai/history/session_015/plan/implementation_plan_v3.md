# Implement Circuit Breaker for External Dependencies

The application relies on two core external dependencies whose slowness could cascade into Vercel Edge/Serverless function timeouts, exhausting connection pools and concurrency limits:
1. **Turso LibSQL Cloud (via Prisma)**
2. **Firebase Auth Admin API**

We will implement a lightweight, zero-dependency Circuit Breaker that enforces timeouts, limits concurrency, and fast-fails requests when dependencies are degraded.

## User Review Required
> [!IMPORTANT]
> Since Vercel Serverless Functions are stateless across invocations (except when isolates are reused during warm starts), this in-memory Circuit Breaker will operate strictly on a **per-isolate basis**. It will successfully prevent a single container from hanging or exhausting its internal connections, but it won't share its "Tripped" state globally across all Vercel regions. 
> 
> Is an in-memory per-isolate Circuit Breaker sufficient for your needs, or do we need to introduce a distributed cache (like Redis) for global state sharing? (I highly recommend sticking to in-memory to follow the YAGNI / Ponytail rules and avoid new dependencies).

## Proposed Changes

---

### Core Utility

#### [NEW] [circuit-breaker.ts](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/lib/circuit-breaker.ts)
- Create a lightweight `CircuitBreaker` class.
- Features: 
  - `failureThreshold` (trips after N consecutive errors).
  - `resetTimeoutMs` (time before entering HALF-OPEN state).
  - `requestTimeoutMs` (hard timeout via `Promise.race`).
  - `maxConcurrent` (rejects requests if too many are already in-flight).

---

### Database Layer (Turso / Prisma)

#### [MODIFY] [db.ts](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/utils/db.ts)
- Instantiate a `dbBreaker` instance.
- Wrap the singleton Prisma client using `prisma.$extends`.
- Intercept all queries (`$allModels.$allOperations` and `$queryRaw`) and execute them through `dbBreaker.execute()`.

---

### Authentication Layer (Firebase)

#### [MODIFY] [admin.ts](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/lib/firebase/admin.ts)
- Instantiate a `firebaseBreaker` instance.
- Export a wrapped version of `authAdmin` (e.g., `safeAuthAdmin`) that proxies critical network calls like `verifySessionCookie` and `verifyIdToken` through the circuit breaker.

#### [MODIFY] [server-user.ts](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/lib/auth/server-user.ts)
- Update to use `safeAuthAdmin` instead of raw `authAdmin`.

---

## Verification Plan

### Automated Tests
- N/A

### Manual Verification
- We will temporarily mock a slow response in the Prisma interceptor to verify that `maxConcurrent` throws an immediate "CircuitBreaker: Too many concurrent requests" error.
- We will simulate a hard timeout to verify that the circuit state switches to `OPEN`, immediately rejecting subsequent requests without hanging the thread.
- We will wait `resetTimeoutMs` to verify it transitions to `HALF_OPEN` and recovers successfully.
