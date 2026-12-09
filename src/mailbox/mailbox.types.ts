export interface MailboxDto {
  path: string;
  name: string;
  delimiter: string;
  flags: string[];
  specialUse?: string;
}

export interface MailboxService {
  listMailboxes(): Promise<MailboxDto[] | undefined>;
  listMailboxesOrFail(): Promise<MailboxDto[]>;
}
