import type { ImapFlow, SearchObject } from 'imapflow';
import { MessageMapper } from './message.mapper';
import type { FetchMessagesOptions, MessageDto } from './message.types';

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
    const range: SearchObject | string = options?.since
      ? { since: options.since }
      : (options?.range ?? '1:*');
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

  public async deleteMessage(mailbox: string, uid: number): Promise<void> {
    const lock = await this.client.getMailboxLock(mailbox);
    try {
      await this.client.messageDelete(uid.toString(), { uid: true });
    } finally {
      lock.release();
    }
  }

  public async moveMessage(
    mailbox: string,
    uid: number,
    destinationMailbox: string,
  ): Promise<void> {
    const lock = await this.client.getMailboxLock(mailbox);
    try {
      await this.client.messageMove(uid.toString(), destinationMailbox, { uid: true });
    } finally {
      lock.release();
    }
  }
}
