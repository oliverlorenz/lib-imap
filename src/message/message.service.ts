import type { ImapFlow, SearchObject } from 'imapflow';
import { MessageMapper } from './message.mapper.js';
import type { FetchMessagesOptions, MessageDto, MessageSequence } from './message.types.js';

export class MessageService {
  constructor(
    private readonly client: ImapFlow,
    private readonly mapper: MessageMapper = new MessageMapper(),
  ) {}

  public static create(client: ImapFlow): MessageService {
    return new MessageService(client);
  }

  public async fetchMessages(
    mailbox: string,
    options?: FetchMessagesOptions,
  ): Promise<MessageDto[] | undefined> {
    const range = this.buildFetchRange(options);
    const lock = await this.client.getMailboxLock(mailbox);
    try {
      const messages = await this.client.fetchAll(
        range,
        { uid: true, flags: true, envelope: true },
        { uid: options?.byUid },
      );
      if (messages.length === 0) return undefined;
      return messages.map((msg) => this.mapper.toMessageDto(msg));
    } finally {
      lock.release();
    }
  }

  public async fetchMessagesOrFail(
    mailbox: string,
    options?: FetchMessagesOptions,
  ): Promise<MessageDto[]> {
    const result = await this.fetchMessages(mailbox, options);
    if (!result)
      throw new Error(`Failed to fetch messages from mailbox "${mailbox}": no messages returned`);
    return result;
  }

  public async markMessageAsRead(mailbox: string, uid: number): Promise<void> {
    const lock = await this.client.getMailboxLock(mailbox);
    try {
      await this.client.messageFlagsAdd(uid.toString(), ['\\Seen'], { uid: true });
    } finally {
      lock.release();
    }
  }

  public async markMessageAsUnread(mailbox: string, uid: number): Promise<void> {
    const lock = await this.client.getMailboxLock(mailbox);
    try {
      await this.client.messageFlagsRemove(uid.toString(), ['\\Seen'], { uid: true });
    } finally {
      lock.release();
    }
  }

  public async addFlag(mailbox: string, sequence: MessageSequence, flag: string): Promise<void> {
    const lock = await this.client.getMailboxLock(mailbox);
    try {
      await this.client.messageFlagsAdd(this.toSequenceString(sequence), [flag], { uid: true });
    } finally {
      lock.release();
    }
  }

  public async removeFlag(mailbox: string, sequence: MessageSequence, flag: string): Promise<void> {
    const lock = await this.client.getMailboxLock(mailbox);
    try {
      await this.client.messageFlagsRemove(this.toSequenceString(sequence), [flag], { uid: true });
    } finally {
      lock.release();
    }
  }

  public async deleteMessage(mailbox: string, sequence: MessageSequence): Promise<void> {
    const lock = await this.client.getMailboxLock(mailbox);
    try {
      await this.client.messageDelete(this.toSequenceString(sequence), { uid: true });
    } finally {
      lock.release();
    }
  }

  public async moveMessage(
    mailbox: string,
    sequence: MessageSequence,
    destinationMailbox: string,
  ): Promise<void> {
    const lock = await this.client.getMailboxLock(mailbox);
    try {
      await this.client.messageMove(this.toSequenceString(sequence), destinationMailbox, {
        uid: true,
      });
    } finally {
      lock.release();
    }
  }

  private toSequenceString(sequence: MessageSequence): string {
    const sequenceString = Array.isArray(sequence) ? sequence.join(',') : sequence.toString();
    if (sequenceString.trim() === '') {
      throw new Error('Message sequence must not be empty');
    }
    return sequenceString;
  }

  private buildFetchRange(options?: FetchMessagesOptions): SearchObject | string {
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
}
