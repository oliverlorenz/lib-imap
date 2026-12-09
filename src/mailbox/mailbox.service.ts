import type { ImapFlow } from 'imapflow';
import { mailboxMapper } from './mailbox.mapper.js';
import type { MailboxMapper } from './mailbox.mapper.js';
import type { MailboxDto, MailboxService } from './mailbox.types.js';

export function createMailboxService(
  client: ImapFlow,
  mapper: MailboxMapper = mailboxMapper,
): MailboxService {
  async function listMailboxes(): Promise<MailboxDto[] | undefined> {
    const mailboxes = await client.list();
    if (mailboxes.length === 0) return undefined;
    return mailboxes.map((mailbox) => mapper.toMailboxDto(mailbox));
  }

  async function listMailboxesOrFail(): Promise<MailboxDto[]> {
    const result = await listMailboxes();
    if (!result) throw new Error('Failed to retrieve mailboxes: no mailboxes returned');
    return result;
  }

  return { listMailboxes, listMailboxesOrFail };
}
