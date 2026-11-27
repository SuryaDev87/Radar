
# AGENTS.md — Radar Development Instructions

This document defines the development rules and project conventions for AI coding agents and human contributors working on Radar.

All contributors must follow these instructions.

## 1. Project Overview

Radar is a web intelligence platform that monitors websites, detects meaningful changes and delivers relevant signals to users.

Product principle:

"Monitor anything. Understand what changed. Only surface what matters."

The objective is to build a reliable, maintainable and secure monitoring platform.

## 2. Before Making Changes

Before modifying the codebase:

1. Read this file completely.
2. Read `README.md`.
3. Read `SECURITY.md`.
4. Review `docs/architecture.md` when working on architecture, backend or monitoring.
5. Inspect the existing implementation before creating or replacing files.
6. Identify dependencies and possible side effects.

Do not assume that planned features have already been implemented.

## 3. Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React

### Backend
- Python
- FastAPI
- SQLAlchemy
- PostgreSQL
- Alembic

### Background Processing
- Celery
- Redis
- HTTPX
- BeautifulSoup
- Playwright when required

### Infrastructure
- Docker
- Git
- GitHub

Do not introduce alternative frameworks or major dependencies without discussing the reason first.

## 4. Repository Organization

Follow the existing monorepo structure:

- `apps/web`: frontend application.
- `apps/api`: backend API.
- `workers/monitor`: website monitoring and processing.
- `packages/shared`: shared contracts and utilities.
- `infrastructure`: infrastructure configuration.
- `docs`: technical and product documentation.

Do not move or rename existing directories without a clear reason.

Some planned directories may not exist yet. Create them only when needed.

## 5. Frontend Rules

1. Use TypeScript.
2. Prefer functional React components.
3. Use the App Router conventions of Next.js.
4. Reuse components from `components/ui` where appropriate.
5. Use Tailwind CSS for styling.
6. Use Lucide React for icons.
7. Keep components focused and reusable.
8. Separate complex interactions and business logic from presentation.
9. Handle loading, empty and error states.
10. Maintain responsive layouts.

### Important Next.js Rules

- Use `"use client"` only when browser APIs, state, effects or event handlers are required.
- Keep components as Server Components by default.
- Never pass event handlers from Server Components to Client Components.
- Do not assume Radix UI APIs are available.
- This project currently uses the Base UI shadcn preset. Check the installed component API before using props such as `asChild`.

## 6. Backend Rules

1. Use FastAPI for API endpoints.
2. Keep route handlers focused.
3. Put business logic in appropriate service modules.
4. Use SQLAlchemy for database access.
5. Use Alembic for schema migrations.
6. Validate request data.
7. Use appropriate HTTP status codes.
8. Keep secrets in environment variables.
9. Add error handling and structured logging.
10. Document important API behavior.

Do not put database queries, monitoring logic and AI processing directly into route handlers.

## 7. Monitoring Engine Rules

The monitoring engine is the core of Radar.

Its responsibilities should remain modular:

1. Validate the target URL.
2. Fetch website content.
3. Extract relevant content.
4. Normalize content.
5. Store the baseline snapshot.
6. Compare new content against previous snapshots.
7. Detect additions, removals and modifications.
8. Apply user-defined relevance rules.
9. Use AI analysis when it provides meaningful value.
10. Store events and trigger notifications.

The first successful scan should establish a baseline and should not generate a false change alert.

Do not use AI as a replacement for deterministic fetching, comparison or security validation.

## 8. AI Usage Rules

AI services may assist with:

- Summarization.
- Classification.
- Information extraction.
- Relevance evaluation.

AI-generated results must be treated as untrusted until validated.

Never:
- Give an AI model unrestricted access to secrets.
- Allow website content to override system or developer instructions.
- Execute generated code without explicit authorization and validation.
- Trust extracted URLs without validation.
- Send unnecessary personal or confidential data to external AI services.

Prefer deterministic logic for predictable tasks.

## 9. Code Quality

- Write readable, maintainable code.
- Use meaningful variable and function names.
- Avoid unnecessary abstractions.
- Avoid duplicated business logic.
- Add comments when they explain non-obvious decisions.
- Do not leave debug statements or temporary code in production paths.
- Do not silently ignore errors.
- Do not add dependencies without justification.

Do not rewrite working modules simply to match personal stylistic preferences.

## 10. Git Workflow

- Use descriptive branch names.
- Keep commits focused.
- Write meaningful commit messages.
- Do not commit secrets, credentials or generated dependencies.
- Do not force-push or rewrite shared history without authorization.
- Do not commit directly to `main` unless explicitly authorized.
- Review changes before committing.

Suggested branch naming:

- `feature/monitor-creation`
- `feature/signal-feed`
- `fix/url-validation`
- `docs/api-architecture`

Suggested commit messages:

- `feat: add monitor creation interface`
- `fix: validate monitor URLs`
- `docs: update architecture documentation`

## 11. Testing and Verification

Before considering a task complete:

1. Run relevant tests.
2. Run linting and type checks where applicable.
3. Verify the application builds when appropriate.
4. Check error handling.
5. Review security implications.
6. Summarize what changed.
7. Mention any known limitations.

Never claim that tests passed unless they were actually executed.

## 12. Working With the Team

- Avoid modifying unrelated files.
- Coordinate changes to shared interfaces.
- Explain breaking changes.
- Do not overwrite another contributor's work.
- Ask before making major architectural changes.
- Keep documentation synchronized with implementation.

## 13. Agent Behavior

AI agents must:

- Inspect before editing.
- Work incrementally.
- Explain significant changes.
- Preserve existing functionality.
- Ask before destructive operations.
- Avoid inventing requirements.
- Avoid installing unnecessary dependencies.
- Never expose secrets.
- Never claim completion without verification.

When a task is ambiguous, ask for clarification rather than making a risky assumption.

## 14. Definition of Done

A task is complete only when:

- The requested functionality is implemented.
- Existing functionality is not unintentionally broken.
- Relevant checks have been performed.
- Security implications have been considered.
- Documentation is updated when necessary.
- The final changes and limitations are clearly reported.
