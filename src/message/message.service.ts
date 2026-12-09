import type { ImapFlow, MailboxLockObject, SearchObject } from 'imapflow';
import { messageMapper } from './message.mapper.js';
import type { MessageMapper } from './message.mapper.js';
import type {
  FetchMessagesOptions,
  MessageDto,
  MessageSequence,
  MessageService,
} from './message.types.js';

function toSequenceString(sequence: MessageSequence): string {
  const sequenceString = Array.isArray(sequence) ? sequence.join(',') : sequence.toString();
  if (sequenceString.trim() === '') {
    throw new Error('Message sequence must not be empty');
  }
  return sequenceString;
}

function buildFetchRange(options?: FetchMessagesOptions): SearchObject | string {
  const searchFilters: SearchObject = {};

  if (options?.since !== undefined) searchFilters.since = options.since;
  if (options?.before !== undefined) searchFilters.before = options.before;
  if (options?.on !== undefined) searchFilters.on = options.on;
  if (options?.sentSince !== undefined) searchFilters.sentSince = options.sentSince;
  if (options?.sentBefore !== undefined) searchFilters.sentBefore = options.sentBefore;
  if (options?.sentOn !== undefined) searchFilters.sentOn = options.sentOn;
  if (options?.seen !== undefined) searchFilters.seen = options.seen;
  if (options?.flagged !== undefined) searchFilters.flagged = options.flagged;
  if (options?.answered !== undefined) searchFilters.answered = options.answered;
  if (options?.from !== undefined) searchFilters.from = options.from;
  if (options?.to !== undefined) searchFilters.to = options.to;
  if (options?.cc !== undefined) searchFilters.cc = options.cc;
  if (options?.subject !== undefined) searchFilters.subject = options.subject;
  if (options?.text !== undefined) searchFilters.text = options.text;
  if (options?.body !== undefined) searchFilters.body = options.body;
  if (options?.larger !== undefined) searchFilters.larger = options.larger;
  if (options?.smaller !== undefined) searchFilters.smaller = options.smaller;

  if (Object.keys(searchFilters).length > 0) {
    return searchFilters;
  }

  return options?.range ?? '1:*';
}

async function withMailboxLock<Result>(
  client: ImapFlow,
  mailbox: string,
  operation: (lock: MailboxLockObject) => Promise<Result>,
): Promise<Result> {
  const lock = await client.getMailboxLock(mailbox);
  try {
    return await operation(lock);
  } finally {
    lock.release();
  }
}

export function createMessageService(
  client: ImapFlow,
  mapper: MessageMapper = messageMapper,
): MessageService {
  async function fetchMessages(
    mailbox: string,
    options?: FetchMessagesOptions,
  ): Promise<MessageDto[] | undefined> {
    const range = buildFetchRange(options);
    return withMailboxLock(client, mailbox, async () => {
      const messages = await client.fetchAll(
        range,
        { uid: true, flags: true, envelope: true },
        { uid: options?.byUid },
      );
      if (messages.length === 0) return undefined;
      return messages.map((message) => mapper.toMessageDto(message));
    });
  }

  async function fetchMessagesOrFail(
    mailbox: string,
    options?: FetchMessagesOptions,
  ): Promise<MessageDto[]> {
    const result = await fetchMessages(mailbox, options);
    if (!result)
      throw new Error(`Failed to fetch messages from mailbox "${mailbox}": no messages returned`);
    return result;
  }

  async function addFlag(mailbox: string, sequence: MessageSequence, flag: string): Promise<void> {
    await withMailboxLock(client, mailbox, () =>
      client.messageFlagsAdd(toSequenceString(sequence), [flag], { uid: true }),
    );
  }

  async function removeFlag(
    mailbox: string,
    sequence: MessageSequence,
    flag: string,
  ): Promise<void> {
    await withMailboxLock(client, mailbox, () =>
      client.messageFlagsRemove(toSequenceString(sequence), [flag], { uid: true }),
    );
  }

  async function deleteMessage(mailbox: string, sequence: MessageSequence): Promise<void> {
    await withMailboxLock(client, mailbox, () =>
      client.messageDelete(toSequenceString(sequence), { uid: true }),
    );
  }

  async function moveMessage(
    mailbox: string,
    sequence: MessageSequence,
    destinationMailbox: string,
  ): Promise<void> {
    await withMailboxLock(client, mailbox, () =>
      client.messageMove(toSequenceString(sequence), destinationMailbox, { uid: true }),
    );
  }

  return {
    fetchMessages,
    fetchMessagesOrFail,
    markMessageAsRead: (mailbox, sequence) => addFlag(mailbox, sequence, '\\Seen'),
    markMessageAsUnread: (mailbox, sequence) => removeFlag(mailbox, sequence, '\\Seen'),
    addFlag,
    removeFlag,
    deleteMessage,
    moveMessage,
  };
}
