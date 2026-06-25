# <REPO_NAME>

a description

## Installation

To install <REPO_NAME>, use npm:

```bash
npm install @oliverlorenz/<REPO_NAME>
```

## Usage

### MessageService

#### Fetch messages

```ts
const service = MessageService.create(client);

const messages = await service.fetchMessages('INBOX');
const messages = await service.fetchMessages('INBOX', { seen: false, since: new Date('2024-01-01') });
```

#### Mark as read / unread

```ts
await service.markMessageAsRead('INBOX', uid);
await service.markMessageAsUnread('INBOX', uid);
```

#### Add / remove a flag

Sets or removes an arbitrary IMAP flag (maps to `UID STORE … +FLAGS (flag)`). The second argument accepts a single UID, an array of UIDs, or a raw IMAP sequence range string:

```ts
// single UID
await service.addFlag('INBOX', 123, 'Loeschkandidat');
await service.removeFlag('INBOX', 123, 'Loeschkandidat');

// multiple UIDs
await service.addFlag('INBOX', [1, 2, 3], '\\Flagged');

// sequence range
await service.addFlag('INBOX', '1:100', 'Loeschkandidat');
```

#### Delete / move messages

The same `MessageSequence` type (`number | number[] | string`) applies to `deleteMessage` and `moveMessage`:

```ts
await service.deleteMessage('INBOX', 42);
await service.deleteMessage('INBOX', [1, 2, 3]);
await service.deleteMessage('INBOX', '1:50');

await service.moveMessage('INBOX', 42, 'Archive');
await service.moveMessage('INBOX', [1, 2, 3], 'Archive');
await service.moveMessage('INBOX', '1:50', 'Archive');
```
