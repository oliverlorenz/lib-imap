export interface EmailAddressDto {
  name?: string;
  address?: string;
}

export interface MessageDto {
  uid: number;
  seq: number;
  subject?: string;
  from?: EmailAddressDto[];
  to?: EmailAddressDto[];
  date?: Date;
  flags: string[];
  seen: boolean;
}

export interface FetchMessagesOptions {
  range?: string;
  byUid?: boolean;
  since?: Date;
}
