import type { FetchMessageObject } from 'imapflow';
import type { MessageDto } from './message.types.js';

export const FETCH_MESSAGE_OBJECT_MOCK: FetchMessageObject = {
  uid: 1,
  seq: 1,
  flags: new Set(['\\Seen']),
  envelope: {
    subject: 'Test Subject',
    from: [{ name: 'Sender Name', address: 'sender@example.com' }],
    to: [{ name: 'Receiver Name', address: 'receiver@example.com' }],
    date: new Date('2024-01-15T10:00:00Z'),
  },
};

export const MESSAGE_DTO_MOCK: MessageDto = {
  uid: 1,
  seq: 1,
  subject: 'Test Subject',
  from: [{ name: 'Sender Name', address: 'sender@example.com' }],
  to: [{ name: 'Receiver Name', address: 'receiver@example.com' }],
  date: new Date('2024-01-15T10:00:00Z'),
  flags: ['\\Seen'],
  seen: true,
};
