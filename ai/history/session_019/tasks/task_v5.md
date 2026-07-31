# Documentation Update Checklist

We will update all 15 core documentation files to reflect the latest architectural decisions, specifically the migration from Google Gemini to the Groq AI SDK (`llama-3.3-70b-versatile`) for medical text NLP formatting, and the `api/revalidate` cache-busting implementation.

- `[x]` 1. `Doc/API.md` (Update external API dependencies from Gemini to Groq)
- `[x]` 2. `Doc/ARCHITECTURE.md` (Update system architecture diagram/description to reflect Groq SDK and Next.js Background Tasks)
- `[x]` 3. `Doc/CHANGELOG.md` (Add a new version entry for the Groq migration and rate-limit fixes)
- `[x]` 4. `Doc/DATABASE.md` (Verify if any schema notes need updating, likely none, but verify)
- `[x]` 5. `Doc/DECISIONS.md` (Record the architectural decision to switch from Gemini to Groq due to rate-limit issues and model deprecations)
- `[x]` 6. `Doc/DEPLOYMENT.md` (Add `GROQ_API_KEY` to required environment variables)
- `[x]` 7. `Doc/FEATURES.md` (Update the AI text formatting feature description)
- `[x]` 8. `Doc/PROJECT_OVERVIEW.md` (Update technology stack to include Groq)
- `[x]` 9. `Doc/PROJECT_STATUS.md` (Mark the AI integration as completed and stable)
- `[x]` 10. `Doc/README.md` (Update setup instructions for Groq `.env` variables)
- `[x]` 11. `Doc/REQUIREMENTS.md` (Update non-functional requirements regarding AI latency)
- `[x]` 12. `Doc/SECURITY.md` (Note Groq API key handling and background data sanitization)
- `[x]` 13. `Doc/TESTING.md` (Include `test_groq.js` in manual testing scripts)
- `[x]` 14. `Doc/UI_UX.md` (Update note on zero-lag saving for AI text)
- `[x]` 15. `Doc/USER_FLOWS.md` (Update admin creation flow to reflect background AI formatting)
