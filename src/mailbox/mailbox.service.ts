import type { ImapFlow } from 'imapflow';
import { MailboxMapper } from './mailbox.mapper.js';
import type { MailboxDto } from './mailbox.types.js';

export class MailboxService {
  constructor(
    private readonly client: ImapFlow,
    private readonly mapper: MailboxMapper = new MailboxMapper(),
  ) {}

  public static create(client: ImapFlow): MailboxService {
    return new MailboxService(client);
  }

  public async listMailboxes(): Promise<MailboxDto[] | undefined> {
    const mailboxes = await this.client.list();
    if (mailboxes.length === 0) return undefined;
    return mailboxes.map((mailbox) => this.mapper.toMailboxDto(mailbox));
  }

  public async listMailboxesOrFail(): Promise<MailboxDto[]> {
    const result = await this.listMailboxes();
    if (!result) throw new Error('Failed to retrieve mailboxes: no mailboxes returned');
    return result;
  }
}
