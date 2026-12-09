import type { ListResponse } from 'imapflow';
import type { MailboxDto } from './mailbox.types.js';

export class MailboxMapper {
  public toMailboxDto(listResponse: ListResponse): MailboxDto {
    return {
      path: listResponse.path,
      name: listResponse.name,
      delimiter: listResponse.delimiter,
      flags: Array.from(listResponse.flags),
      specialUse: listResponse.specialUse,
    };
  }
}
