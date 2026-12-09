import { describe, it, expect, beforeEach } from 'vitest';
import { MailboxMapper } from './mailbox.mapper.js';
import { LIST_RESPONSE_INBOX_MOCK, MAILBOX_DTO_INBOX_MOCK } from './mailbox.mocks.js';

describe('MailboxMapper', () => {
  let mapper: MailboxMapper;

  beforeEach(() => {
    mapper = new MailboxMapper();
  });

  describe('toMailboxDto', () => {
    it('should map ListResponse to MailboxDto', () => {
      const result = mapper.toMailboxDto(LIST_RESPONSE_INBOX_MOCK);

      expect(result).toEqual(MAILBOX_DTO_INBOX_MOCK);
    });

    it('should convert flags Set to string array', () => {
      const listResponse = {
        ...LIST_RESPONSE_INBOX_MOCK,
        flags: new Set(['\\Noselect', '\\HasChildren']),
      };

      const result = mapper.toMailboxDto(listResponse);

      expect(result.flags).toContain('\\Noselect');
      expect(result.flags).toContain('\\HasChildren');
    });

    it('should map specialUse as undefined when not present', () => {
      const { specialUse: _specialUse, ...listResponseWithoutSpecialUse } =
        LIST_RESPONSE_INBOX_MOCK;

      const result = mapper.toMailboxDto(
        listResponseWithoutSpecialUse as typeof LIST_RESPONSE_INBOX_MOCK,
      );

      expect(result.specialUse).toBeUndefined();
    });
  });
});
