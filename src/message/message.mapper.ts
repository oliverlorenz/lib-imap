import type { FetchMessageObject, MessageAddressObject } from 'imapflow';
import type { EmailAddressDto, MessageDto } from './message.types.js';

export interface MessageMapper {
  toMessageDto(fetchMessageObject: FetchMessageObject): MessageDto;
}

function toOptionalDate(value: Date | string | undefined): Date | undefined {
  if (value === undefined) return undefined;
  return value instanceof Date ? value : new Date(value);
}

function toEmailAddressDto(address: MessageAddressObject): EmailAddressDto {
  return {
    name: address.name,
    address: address.address,
  };
}

export const messageMapper: MessageMapper = {
  toMessageDto: (fetchMessageObject) => ({
    uid: fetchMessageObject.uid,
    seq: fetchMessageObject.seq,
    subject: fetchMessageObject.envelope?.subject,
    from: fetchMessageObject.envelope?.from?.map(toEmailAddressDto),
    to: fetchMessageObject.envelope?.to?.map(toEmailAddressDto),
    date: toOptionalDate(fetchMessageObject.envelope?.date),
    flags: Array.from(fetchMessageObject.flags ?? new Set()),
    seen: fetchMessageObject.flags?.has('\\Seen') ?? false,
  }),
};
