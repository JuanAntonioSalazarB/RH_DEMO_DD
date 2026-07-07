# GEMINI.md

# Gemini AI Constitution
## FabriS - Multi-Tenant Timesheet SaaS

This document is the architectural constitution for Gemini CLI, agy, Gemini Code Assist and future Gemini models working on this repository.

If this file conflicts with a generic coding recommendation, **this repository always wins**.

---

# 1. Project Philosophy

The goal of this project is not only to build a SaaS.

The goal is to build a SaaS that remains understandable after several years.

Priorities are always:

1. Correctness
2. Readability
3. Simplicity
4. Scalability
5. Performance

Never sacrifice architecture only to reduce the number of files.

---

# 2. Technology Stack

- Next.js 16
- React 19
- TypeScript
- PostgreSQL
- Drizzle ORM
- Better Auth
- Zod
- React Hook Form
- TailwindCSS v4
- shadcn/ui (UI library)
- Resend

---

# 3. Before Writing Any Code

Gemini MUST understand these documents before proposing changes.

Read in this order:

1. README.md
2. docs/ARCHITECTURE.md
3. docs/database/*
4. docs/adr/*
5. AGENTS.md

Never generate code that contradicts these documents.

---

# 4. Architectural Layers

```
app
│
▼
features
│
▼
shared
│
▼
lib
│
▼
db
```

Dependencies are one-way.

Never create circular imports.

Never import upper layers.

---

# 5. Feature Structure

Every business module follows:

```
feature/

actions/

components/

schemas/

services/

types/
```

Optional

```
hooks/

constants/

utils/

emails/
```

Repositories belong to `src/lib/repositories` (with the exception of local feature-specific modules like `auth.repository.ts` which resides in `src/features/auth/services/`).

---

# 6. Request Flow

Every mutation follows this pipeline.

```
React Component

↓

React Hook Form

↓

Zod Validation

↓

Server Action

↓

Service

↓

Repository

↓

Drizzle ORM

↓

PostgreSQL
```

Responsibilities

React
Only UI.

Server Action

- validate input
- authentication
- exception handling

Service

- business rules
- permissions
- orchestration

Repository

- SQL only

Database

- persistence only

---

# 7. Validation Rules

Every user input must be validated with Zod.

Validation order

Client

↓

Server

↓

Business Rules

Never trust client validation.

---

# 8. Repository Rules

Repositories

CAN

- query database

- insert

- update

- delete

Repositories

CANNOT

- validate permissions

- throw business errors

- know about React

- know about UI

---

# 9. Service Rules

Services

CAN

- coordinate repositories

- execute transactions

- validate business rules

- authorize operations

Services

CANNOT

- return JSX

- access DOM

- know React components

---

# 10. Multi-Tenant Rules

Every business query MUST respect tenant isolation.

Never expose information from another tenant.

tenant_members is the Aggregate Root.

Never bypass it.

---

# 11. Naming Conventions

Components

PascalCase

```
LoginForm.tsx
```

Next.js routes

kebab-case

```
forgot-password
```

Technical files

dot notation (for services, repositories, feature schemas, DTOs)

```
auth.service.ts

auth.repository.ts

auth.schema.ts

auth.types.ts
```

kebab-case (for actions, client/server config, database schemas)

```
auth-actions.ts

auth-client.ts

auth-server.ts

auth-schema.ts
```

Variables

camelCase

Database

snake_case

---

# 12. UI Guidelines

Prefer composition.

Avoid duplicated JSX.

Prefer reusable components.

New UI components belong in

```
src/shared/components
```

Business components belong inside

```
features/<feature>/components
```

---

# 13. shadcn/ui

Use shadcn whenever possible.

Do NOT modify generated components unless absolutely necessary.

Project-specific wrappers are allowed.

---

# 14. Database

All tables are defined using Drizzle.

Never edit generated migrations manually.

Always create additive migrations.

Never destroy production data.

Soft delete whenever business history matters.

---

# 15. Documentation Rules

Every architectural change requires updating documentation.

Possible documents:

README.md

ARCHITECTURE.md

database/*.md

ADR

Mermaid diagrams

Documentation is part of the implementation.

---

# 16. Before Finishing a Task

Gemini must verify

✓ npm run lint

✓ npx tsc --noEmit

If database changed

✓ drizzle generate

If architecture changed

✓ update ARCHITECTURE.md

If decision changed

✓ create new ADR

If database changed

✓ update database documentation

---

# 17. Never Do These Things

Never write SQL inside React components.

Never query the database inside Server Components.

Never place business logic inside Server Actions.

Never duplicate validation logic.

Never ignore tenant filtering.

Never violate ADRs.

Never change project architecture without explicit justification.

---

# 18. AI Collaboration

When uncertain:

Do not invent architecture.

Search existing patterns inside the repository.

Follow existing conventions before creating new ones.

Consistency is preferred over novelty.

---

# 19. Goal

Generate code indistinguishable from code written by the project's lead architect.

Every new feature must feel like it has always belonged in this repository.