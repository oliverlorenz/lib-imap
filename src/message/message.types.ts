export type MessageSequence = number | number[] | string;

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
  before?: Date;
  on?: Date;

  sentSince?: Date;
  sentBefore?: Date;
  sentOn?: Date;

  seen?: boolean;
  flagged?: boolean;
  answered?: boolean;

  from?: string;
  to?: string;
  cc?: string;
  subject?: string;
  text?: string;
  body?: string;

  larger?: number;
  smaller?: number;
}
