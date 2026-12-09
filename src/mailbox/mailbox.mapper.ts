import type { ListResponse } from 'imapflow';
import type { MailboxDto } from './mailbox.types.js';

export interface MailboxMapper {
  toMailboxDto(listResponse: ListResponse): MailboxDto;
}

export const mailboxMapper: MailboxMapper = {
  toMailboxDto: (listResponse) => ({
    path: listResponse.path,
    name: listResponse.name,
    delimiter: listResponse.delimiter,
    flags: Array.from(listResponse.flags),
    specialUse: listResponse.specialUse,
  }),
};
