# Smart Medical Formatter via Groq AI

We will integrate Groq, a blazing fast and generous free AI provider, to handle the smart semantic formatting of medical text. This will convert shorthand like "cardic splst" into "Cardiology Specialist" and format "mbbs ms ent" into "MBBS MS (ENT)" without failing due to strict rate limits.

## User Review Required

> [!IMPORTANT]
> **API Key Required**: You will need to obtain a free API key from [Groq Console](https://console.groq.com) and add it to your `.env` file as `GROQ_API_KEY=gsk_...` for this to work.

## Open Questions

None at this time.

## Proposed Changes

### Background Formatting Logic
#### [NEW] `Source/utils/ai-formatter.ts`
- Create a new background formatter using the `groq-sdk` package.
- It will use the `llama-3.3-70b-versatile` or `mixtral-8x7b-32768` model to rapidly parse and fix the data.
- The formatter will accept all profile fields as a single JSON object (to save API limits) and return the corrected JSON object.

### Doctor Form Actions
#### [MODIFY] `Source/app/admin/doctors/actions.server.ts`
- Reinstate the `processDoctorProfileInBackground` function.
- It will send the raw data to the Groq API in the background.
- Upon completion, it will update the database and trigger `revalidatePath` via our API route to seamlessly refresh the UI for the user on their next navigation.

### Revalidation Route
#### [NEW] `Source/app/api/revalidate/route.ts`
- Recreate the endpoint that safely flushes the Next.js cache from the background worker.

## Verification Plan

### Manual Verification
- Provide a `test_groq.js` script to verify your `GROQ_API_KEY`.
- Test saving a doctor profile with "cardic splst" and "mbbs ms ent" to confirm the background task correctly replaces it with the smart, expanded text within a few seconds without stalling the UI.
