import type { ListResponse } from 'imapflow';
import type { MailboxDto } from './mailbox.types.js';

export const LIST_RESPONSE_INBOX_MOCK: ListResponse = {
  path: 'INBOX',
  pathAsListed: 'INBOX',
  name: 'INBOX',
  delimiter: '/',
  parent: [],
  parentPath: '',
  flags: new Set<string>(),
  specialUse: '\\Inbox',
  listed: true,
  subscribed: true,
};

export const MAILBOX_DTO_INBOX_MOCK: MailboxDto = {
  path: 'INBOX',
  name: 'INBOX',
  delimiter: '/',
  flags: [],
  specialUse: '\\Inbox',
};
