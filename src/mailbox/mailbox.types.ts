export interface MailboxDto {
  path: string;
  name: string;
  delimiter: string;
  flags: string[];
  specialUse?: string;
}
