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

Sets or removes an arbitrary IMAP flag on a message (maps to `UID STORE uid +FLAGS (flag)`):

```ts
await service.addFlag('INBOX', 123, 'Loeschkandidat');
await service.removeFlag('INBOX', 123, 'Loeschkandidat');

// Standard IMAP system flags work too
await service.addFlag('INBOX', 123, '\\Flagged');
await service.removeFlag('INBOX', 123, '\\Flagged');
```

#### Delete / move a message

```ts
await service.deleteMessage('INBOX', uid);
await service.moveMessage('INBOX', uid, 'Archive');
```
