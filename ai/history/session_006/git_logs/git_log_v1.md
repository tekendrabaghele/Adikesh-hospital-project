commit f56d93617a50a3e9b9f1c7bf1ff99fb105da96c7
Author: Tekendra Baghele <btekendra46@gmail.com>
Date:   Wed Jul 8 19:39:45 2026 +0530

    Initial Next.js scaffold and Landing Page UI

 .agents/AGENTS.md                                  |   72 +
 Doc/API.md                                         |   72 +
 Doc/ARCHITECTURE.md                                |   95 +
 Doc/CHANGELOG.md                                   |   63 +
 Doc/DATABASE.md                                    |   84 +
 Doc/DECISIONS.md                                   |   49 +
 Doc/DEPLOYMENT.md                                  |   53 +
 Doc/FEATURES.md                                    |  251 +
 Doc/PROJECT_OVERVIEW.md                            |  125 +
 Doc/README.md                                      |   86 +
 Doc/REQUIREMENTS.md                                |   72 +
 Doc/SECURITY.md                                    |  353 +
 Doc/TESTING.md                                     |   53 +
 Doc/UI_UX.md                                       |  126 +
 Doc/USER_FLOWS.md                                  |  362 +
 Source/.eslintrc.json                              |    3 +
 Source/.gitignore                                  |   41 +
 Source/.prettierignore                             |    3 +
 Source/.prettierrc                                 |    6 +
 Source/AGENTS.md                                   |    5 +
 Source/CLAUDE.md                                   |    1 +
 Source/README.md                                   |   36 +
 Source/app/api/auth/login/route.ts                 |   25 +
 Source/app/api/auth/logout/route.ts                |   25 +
 Source/app/api/auth/otp/send/route.ts              |   19 +
 Source/app/api/auth/otp/verify/route.ts            |   19 +
 Source/app/api/auth/refresh/route.ts               |   26 +
 Source/app/favicon.ico                             |  Bin 0 -> 25931 bytes
 Source/app/globals.css                             |  100 +
 Source/app/layout.tsx                              |   41 +
 Source/app/page.tsx                                |  231 +
 Source/components/layout/Footer.tsx                |   60 +
 Source/components/layout/Header.tsx                |   29 +
 Source/components/layout/ThemeToggle.tsx           |   24 +
 Source/components/theme-provider.tsx               |   11 +
 Source/components/ui/button.tsx                    |   41 +
 Source/components/ui/card.tsx                      |   32 +
 Source/components/ui/input.tsx                     |   23 +
 Source/eslint.config.mjs                           |   16 +
 Source/features/auth/components/AuthProvider.tsx   |   49 +
 Source/features/auth/hooks/useAuth.ts              |   10 +
 .../features/auth/repositories/otp.repository.ts   |   49 +
 .../auth/repositories/session.repository.ts        |   47 +
 .../features/auth/repositories/user.repository.ts  |   47 +
 Source/features/auth/services/auth.service.ts      |  142 +
 Source/features/auth/validations/auth.schema.ts    |   29 +
 Source/middleware.ts                               |   74 +
 Source/next.config.ts                              |    7 +
 Source/package-lock.json                           | 7031 ++++++++++++++++++++
 Source/package.json                                |   37 +
 Source/postcss.config.mjs                          |    7 +
 Source/public/file.svg                             |    1 +
 Source/public/globe.svg                            |    1 +
 Source/public/next.svg                             |    1 +
 Source/public/vercel.svg                           |    1 +
 Source/public/window.svg                           |    1 +
 Source/tsconfig.json                               |   43 +
 Source/types/auth.ts                               |   32 +
 Source/utils/auth/cookies.ts                       |   27 +
 Source/utils/auth/hash.ts                          |   11 +
 Source/utils/auth/jwt.ts                           |   33 +
 Source/utils/auth/otp.ts                           |   19 +
 Source/utils/auth/rate-limit.ts                    |   46 +
 Source/utils/cn.ts                                 |    6 +
 ai/history/session_001/implementation_plan.md      |   75 +
 ai/history/session_001/prompt.md                   |   14 +
 66 files changed, 10573 insertions(+)
