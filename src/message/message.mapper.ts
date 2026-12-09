import type { FetchMessageObject, MessageAddressObject } from 'imapflow';
import type { EmailAddressDto, MessageDto } from './message.types.js';

export class MessageMapper {
  public toMessageDto(fetchMessageObject: FetchMessageObject): MessageDto {
    return {
      uid: fetchMessageObject.uid,
      seq: fetchMessageObject.seq,
      subject: fetchMessageObject.envelope?.subject,
      from: fetchMessageObject.envelope?.from?.map((addr) => this.toEmailAddressDto(addr)),
      to: fetchMessageObject.envelope?.to?.map((addr) => this.toEmailAddressDto(addr)),
      date: fetchMessageObject.envelope?.date,
      flags: Array.from(fetchMessageObject.flags ?? new Set()),
      seen: fetchMessageObject.flags?.has('\\Seen') ?? false,
    };
  }

  private toEmailAddressDto(address: MessageAddressObject): EmailAddressDto {
    return {
      name: address.name,
      address: address.address,
    };
  }
}
