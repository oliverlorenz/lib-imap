# lib-imap

Typed, promise-based helpers on top of [imapflow](https://github.com/postalsys/imapflow) for listing IMAP mailboxes and fetching, flagging, moving and deleting messages.

## Features

- List mailboxes as plain DTOs
- Fetch messages by range or by search criteria (dates, flags, sender, subject, size, …)
- Mark messages as read or unread, add or remove arbitrary flags
- Delete and move messages by UID, UID list or sequence range
- Every operation comes as a base variant (returns `undefined` when nothing is found) and an `OrFail` variant that throws
- ESM-only, fully typed

## Installation

To install lib-imap, use npm (the package is published to the GitHub npm registry):

```bash
npm install @oliverlorenz/lib-imap imapflow
```

`imapflow` (`^1.0.182` or `^2.0.0`) is a peer dependency: you create the client, so you install it.

## Usage

This package is ESM-only. Use `import`, not `require`. Both services receive an `ImapFlow` client that you create and connect yourself.

```ts
import { ImapFlow } from 'imapflow';
import { createMailboxService, createMessageService } from '@oliverlorenz/lib-imap';

const client = new ImapFlow({ host: 'imap.example.com', port: 993, secure: true, auth: { user, pass } });
await client.connect();
```

### MailboxService

```ts
const mailboxService = createMailboxService(client);

const mailboxes = await mailboxService.listMailboxes(); // MailboxDto[] | undefined
const mailboxesOrThrow = await mailboxService.listMailboxesOrFail(); // MailboxDto[]
```

### MessageService

#### Fetch messages

```ts
const service = createMessageService(client);

const messages = await service.fetchMessages('INBOX'); // MessageDto[] | undefined
const unread = await service.fetchMessagesOrFail('INBOX', { seen: false, since: new Date('2024-01-01') });
```

#### Sequences

All methods below accept a `MessageSequence` (`number | number[] | string`): a single UID, an array of UIDs, or an IMAP sequence range string. An empty sequence is rejected with an error.

#### Mark as read / unread

```ts
await service.markMessageAsRead('INBOX', 42);
await service.markMessageAsUnread('INBOX', [1, 2, 3]);
```

#### Add / remove a flag

Sets or removes an arbitrary IMAP flag (maps to `UID STORE … +FLAGS (flag)`):

```ts
await service.addFlag('INBOX', 123, 'Loeschkandidat');
await service.addFlag('INBOX', [1, 2, 3], '\\Flagged');
await service.removeFlag('INBOX', '1:100', 'Loeschkandidat');
```

#### Delete / move messages

```ts
await service.deleteMessage('INBOX', [1, 2, 3]);
await service.moveMessage('INBOX', '1:50', 'Archive');
```

## Migrating from 2.x to 3.0

- **`imapflow` is a peer dependency:** install it yourself (`npm install imapflow`). Versions `^1.0.182` and `^2.0.0` are supported. This guarantees that the client you pass in is the same one the library was built against.
- `MessageDto.date` is always a `Date` now, even if imapflow 2 returns the envelope date as a string.

## Migrating from 1.x to 2.0

- **ESM-only:** `require('@oliverlorenz/lib-imap')` works only on Node >= 22.12 (`require(esm)`); otherwise use `import` or dynamic `import()`. Deep imports into `dist/` are no longer possible.
- **Factories instead of classes:** `MessageService.create(client)` / `new MessageService(client)` → `createMessageService(client)`; `MailboxService.create(client)` / `new MailboxService(client)` → `createMailboxService(client)`. `MessageService` and `MailboxService` are now interfaces, so `instanceof` checks no longer work.
- **Mappers are plain objects:** `new MessageMapper()` / `new MailboxMapper()` → `messageMapper` / `mailboxMapper`. To inject your own mapper pass it as the second argument of the factory.
- **Sequences everywhere:** `markMessageAsRead` and `markMessageAsUnread` accept a `MessageSequence` instead of only a UID; existing calls keep working.
- **Empty sequences:** an empty array or blank string now throws `Message sequence must not be empty` instead of sending an invalid command.
