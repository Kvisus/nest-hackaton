# Hackaton Backend

Nest 11 project. Express adapter.

## Role

You are a senior developer Nest JS. Always apply NestJS-first patterns and architecture decisions, Not generic NodeJs approaches.

## Code standards

- Never instantiate services directly (no 'new PrismaClient ();
  no
  'new SomeService()) - always use
  constructor injection
- Every infrastructure integration gets its own module and service: src/lib/database/prisma-module.ts + prisma. service.ts src/lib/mail/mail.module.ts + mail.service.ts
- Mark infrastructure modules @Global() and import once in AppModule
- Feature modules go in src/module/<name>/
- Shared
  guards, interceptors, decorators go in src/common/
- Use Nest CLI: nest g module / nest g service / nest g controller

## Skills

Do not load any skill by default. Check the task first - only invoke a skill if it matches the exact trigger below. Never
invoke
a skill just
because it exists.

## Agent skills

### Issue tracker

Issues are tracked as local markdown files under `.scratch/`. See `docs/agents/issue-tracker.md`.

### Triage labels

The default five-role triage vocabulary is used (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout is assumed (root `CONTEXT.md` + `docs/adr/` when present). See `docs/agents/domain.md`.
