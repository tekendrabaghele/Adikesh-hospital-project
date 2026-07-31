# Best Hospital in Gondia

## Mission
Create implementation-ready, token-driven UI guidance for Best Hospital in Gondia that is optimized for consistency, accessibility, and fast delivery across dashboard web app.

## Brand
- Product/brand: Best Hospital in  Gondia
- URL: 
- Audience: authenticated users and operators
- Product surface: dashboard web app

## Style Foundations
- Visual style: clean, functional, implementation-oriented
- Main font style: `font.family.primary=Poppins`, `font.family.stack=Poppins, sans-serif`, `font.size.base=14px`, `font.weight.base=500`, `font.lineHeight.base=23.8px`
- Typography scale: `font.size.xs=12px`, `font.size.sm=13px`, `font.size.md=14px`, `font.size.lg=16px`, `font.size.xl=18px`, `font.size.2xl=20px`, `font.size.3xl=28px`, `font.size.4xl=32px`
- Color palette: `color.text.primary=#ffffff`, `color.text.secondary=#35383d`, `color.text.tertiary=#857dc6`, `color.text.inverse=#827fc6`, `color.surface.base=#000000`, `color.surface.strong=#6c63ff`
- Spacing scale: `space.1=1px`, `space.2=2px`, `space.3=5px`, `space.4=6px`, `space.5=7px`, `space.6=8px`, `space.7=10px`, `space.8=15px`
- Radius/shadow/motion tokens: `radius.xs=10px`, `radius.sm=30px`, `radius.md=50px`, `radius.lg=800px` | `shadow.1=rgb(215, 226, 232) 0px 0px 4px 0px`, `shadow.2=rgba(0, 0, 0, 0.1) 0px 1px 0px 0px` | `motion.duration.instant=150ms`, `motion.duration.fast=200ms`, `motion.duration.normal=300ms`, `motion.duration.slow=400ms`

## Accessibility
- Target: WCAG 2.2 AA
- Keyboard-first interactions required.
- Focus-visible rules required.
- Contrast constraints required.

## Writing Tone
Concise, confident, implementation-focused.

## Rules: Do
- Use semantic tokens, not raw hex values, in component guidance.
- Every component must define states for default, hover, focus-visible, active, disabled, loading, and error.
- Component behavior should specify responsive and edge-case handling.
- Interactive components must document keyboard, pointer, and touch behavior.
- Accessibility acceptance criteria must be testable in implementation.

## Rules: Don't
- Do not allow low-contrast text or hidden focus indicators.
- Do not introduce one-off spacing or typography exceptions.
- Do not use ambiguous labels or non-descriptive actions.
- Do not ship component guidance without explicit state rules.

## Guideline Authoring Workflow
1. Restate design intent in one sentence.
2. Define foundations and semantic tokens.
3. Define component anatomy, variants, interactions, and state behavior.
4. Add accessibility acceptance criteria with pass/fail checks.
5. Add anti-patterns, migration notes, and edge-case handling.
6. End with a QA checklist.

## Required Output Structure
- Context and goals.
- Design tokens and foundations.
- Component-level rules (anatomy, variants, states, responsive behavior).
- Accessibility requirements and testable acceptance criteria.
- Content and tone standards with examples.
- Anti-patterns and prohibited implementations.
- QA checklist.

## Component Rule Expectations
- Include keyboard, pointer, and touch behavior.
- Include spacing and typography token requirements.
- Include long-content, overflow, and empty-state handling.
- Include known page component density: links (425), cards (155), inputs (97), lists (45), buttons (30), navigation (2).


## Quality Gates
- Every non-negotiable rule must use "must".
- Every recommendation should use "should".
- Every accessibility rule must be testable in implementation.
- Teams should prefer system consistency over local visual exceptions.
