# Agent Instructions

**Follow these rules when generating code:**

## General Principles

* Follow **Clean Code** standards. Prefer **descriptive, long function names** over abbreviations.
* Use CamelCase for code and Object properties.
* Use kebab-case for filenames.
* Use Snake_case for constants, environment variables and http payloads.
* Use **Single Responsibility**: each function/class/module does one thing well.
* Organize domain logic in **Services** (business rules), **Repositories** (local data access), **Mappers** (between Services, API (remote data access) and Repositories).
* Services work with DTOs (Data Transfer Objects) to encapsulate data and reduce coupling.
* Services use Mappers to convert between DTOs and domain entities in Repositories and APIs.
* Repositories handle data persistence and retrieval.
* Keep **Services** and **Repositories stateless**. Pass all needed data as parameters; avoid hidden state.
* We working in OOP/FP hybrid style using **plain objects and functions**. Avoid classes unless modeling domain entities.
* **Never return `undefined`** from the "strict" API. For each operation, provide **two variants**:

  * A base function that **may return `undefined`**.
  * A strict wrapper with the suffix **`OrFail`** that **throws an error** if the base function returns `undefined`.
* Follow **Domain-Driven Design (DDD)** principles:

  * This library models ONE specific business domain.
  * Organize code by **domain concepts** (not by technical layers).
  * Core business logic lives in the **domain layer**, isolated from frameworks.
  * Application services orchestrate domain behavior; repositories provide persistence for aggregates.
* Organize domain logic in **Services** (business/application rules), **Repositories** (local data access) and Api (for remote data access).

## Naming & Structure

* Functions should be **verb-heavy and explicit** about inputs/outputs, e.g. `findUserByIdFromPrimaryStore`.
* Strict wrappers must be named `...OrFail`.
* Repository method names must describe the exact query or persistence intent, e.g. `findUserById`, `saveNewUserRecord`, `deleteUserById`.
* Service method names should reflect business use cases, e.g. `registerUserWithEmailVerification`, `deactivateUserAndRevokeSessions`.

## Error & Result Handling

* Base variant: return a concrete type **or** `undefined` (never `null`).
* Strict variant: call the base method and **throw** a descriptive `Error` (or domain-specific error) if result is `undefined`.
* Do **not** mix return-based and exception-based flows in one function.

## Statelessness

* No shared mutable state, no caches inside services/repositories/api (unless explicitly injected as dependencies).
* All configuration and collaborators are **passed in** (constructor or parameters).

## Domain-Driven Design (DDD) Structure

* **Entities:** Represent unique domain objects with identity and lifecycle (e.g., `User`, `Order`, `Invoice`).
* **Value Objects:** Immutable, equality-based types that describe domain data (e.g., `EmailAddress`, `Money`).
* **Aggregates:** Clusters of entities and value objects that form a consistency boundary. Access them through an **aggregate root** only.
* **Domain Services:** Contain business logic that doesn't naturally belong to a specific entity or value object.
* **Application Services:** Coordinate domain operations and orchestrate workflows.
* **Repositories:** Abstract persistence and retrieval of aggregates.
* **Domain Events:** Represent significant occurrences in the domain (e.g., `UserRegistered`, `OrderCancelled`).

## Repository Layer (Data Access)

* Purpose: isolate persistence details (DB, HTTP, file system).
* Methods are **thin**: translate between domain types and storage schemas.
* No business logic here.

## Service Layer (Business Logic)

* Purpose: orchestrate repositories and enforce business rules.
* Compose repository calls; keep side effects explicit via parameters and return values.

## API Layer

* Purpose: communication layer for remote systems.
* Take over their types if possible

## Testing Principles

* The codebase should strive for **close to 100% test coverage**.
* Use **Vitest** as the testing framework (`import { describe, it, expect, vi } from 'vitest'`, no globals).
* To mock dependencies, use mock<T>() from 'vitest-mock-extended'.
* Tests should be **deterministic** and **isolated**. No reliance on external systems or state.
* Follow the **Arrange-Act-Assert (AAA)** pattern in tests for clarity.
* Each test should focus on **one behavior** or **one aspect** of the functionality.
* Use **descriptive test names** that explain the scenario and expected outcome.
* Do not write tests for *.types.ts files.
* Create Mocks in *.mocks.ts files instead of inline.
* A good architecture is one that enables **excellent testability**:

  * Stateless functions and dependency injection make unit testing simple.
  * Avoid static dependencies or hidden state that makes tests brittle.
  * Each service and repository function must be easily mockable or testable in isolation.
  * Business rules should be covered with **clear, deterministic unit tests**.
* Tests should cover both:

  * The **base variant** (returning `undefined` when not found).
  * The **strict variant** (throwing an error when not found).

## Documentation instructions

* All documentation is in README.md. It contains:
  * Summary description of the library
  * Raw Listing of features
  * Installation
  * Some basic usage examples
  * Refer to API in /docs/api

## Project Structure

### Root Directory

* [README.md](README.md) - Project documentation and usage instructions
* [/src](src) - Source code directory
* [/src/mailbox/](src/mailbox/) - Mailbox domain (list IMAP folders)
* [/src/message/](src/message/) - Message domain (fetch, flag, delete, move messages)

### Domain Module Layout

Each domain folder follows this pattern:

```text
src/<domain>/
├── <domain>.types.ts        # DTOs and option interfaces
├── <domain>.mapper.ts       # Plain-object mapper: imapflow raw types → DTOs
├── <domain>.mapper.test.ts  # Mapper unit tests
├── <domain>.mocks.ts        # Shared mock data for tests
├── <domain>.service.ts      # create<Domain>Service factory (base + OrFail variants)
├── <domain>.service.test.ts # Service unit tests
└── index.ts                 # Barrel export
```

### Dependency: imapflow

Services are plain objects created by a factory: `createMessageService(client: ImapFlow, mapper?)` and `createMailboxService(client: ImapFlow, mapper?)`. The `ImapFlow` client and the mapper are injected, never created inside. Service interfaces (`MessageService`, `MailboxService`) live in the `*.types.ts` files. Always acquire a mailbox lock via `client.getMailboxLock()` before message operations and release it in a `finally` block (the internal `withMailboxLock` helper does this).

`imapflow` is a `peerDependency` (plus devDependency): consumers create and pass in the client, so there must be exactly one copy. Never rely on `instanceof` for imapflow classes, and keep imapflow out of the Dependabot auto-merge (`ci.yml`): every bump needs a manual compatibility check of the peer range.

### Deliberate deviations from the template

* The template's `CLAUDE.md` still describes services as classes with `static createInstance`; this library follows the "plain objects and functions, avoid classes" principle instead (factories, see above).
* Release tags keep the semantic-release default `v` prefix (`v1.3.2`); the template does not set `tagFormat` either.

## Commands

```bash
npm test              # build + vitest with coverage (also runs on pre-push)
npm run build         # tsc compile → dist/
npm run lint          # eslint, prettier, types, knip, markdown, readme, publint
npm run lint:attw     # are-the-types-wrong (needs dist/)
npm run lint:audit    # audit-ci — high-severity vulnerabilities in runtime dependencies
npm run check:all     # run all git hooks locally
```

Git hooks: pre-commit runs `lint:eslint && lint:prettier`; pre-push runs lint and the full test suite.

## ESM

The package is ESM-only (`"type": "module"`, `exports` map). Relative imports need the `.js` suffix, directory imports need `/index.js`.

## Release & versioning

Releases are fully automated via `semantic-release` after every successful CI run on `main`. All PRs are squash-merged, so **the PR title is the release signal**: `feat:` → minor, `fix:`/`perf:`/`revert:` → patch, `feat!:` or `BREAKING CHANGE:` → major; `refactor`, `docs`, `chore`, `ci`, `test`, `build` do not release. For breaking changes fill in the "Breaking changes" section of the PR template with migration instructions.

Do not change `version` in `package.json` (it stays `0.0.0-semantically-released`) and do not create a `CHANGELOG.md`: release notes live in GitHub Releases.
