import { describe, it, expect, beforeEach } from 'vitest';
import { mock } from 'vitest-mock-extended';
import type { ImapFlow } from 'imapflow';
import { MailboxMapper } from './mailbox.mapper.js';
import { MailboxService } from './mailbox.service.js';
import { LIST_RESPONSE_INBOX_MOCK, MAILBOX_DTO_INBOX_MOCK } from './mailbox.mocks.js';

describe('MailboxService', () => {
  let mockClient: ReturnType<typeof mock<ImapFlow>>;
  let mockMapper: ReturnType<typeof mock<MailboxMapper>>;
  let service: MailboxService;

  beforeEach(() => {
    mockClient = mock<ImapFlow>();
    mockMapper = mock<MailboxMapper>();
    service = new MailboxService(mockClient, mockMapper);
  });

  describe('create', () => {
    it('should create a MailboxService instance with the given client', () => {
      const createdService = MailboxService.create(mockClient);

      expect(createdService).toBeInstanceOf(MailboxService);
    });
  });

  describe('listMailboxes', () => {
    it('should return mapped mailboxes when client returns results', async () => {
      mockClient.list.mockResolvedValue([LIST_RESPONSE_INBOX_MOCK]);
      mockMapper.toMailboxDto.mockReturnValue(MAILBOX_DTO_INBOX_MOCK);

      const result = await service.listMailboxes();

      expect(result).toEqual([MAILBOX_DTO_INBOX_MOCK]);
    });

    it('should return undefined when no mailboxes are returned', async () => {
      mockClient.list.mockResolvedValue([]);

      const result = await service.listMailboxes();

      expect(result).toBeUndefined();
    });

    it('should call mapper for each returned mailbox', async () => {
      mockClient.list.mockResolvedValue([LIST_RESPONSE_INBOX_MOCK, LIST_RESPONSE_INBOX_MOCK]);
      mockMapper.toMailboxDto.mockReturnValue(MAILBOX_DTO_INBOX_MOCK);

      await service.listMailboxes();

      expect(mockMapper.toMailboxDto).toHaveBeenCalledTimes(2);
    });
  });

  describe('listMailboxesOrFail', () => {
    it('should return mailboxes when found', async () => {
      mockClient.list.mockResolvedValue([LIST_RESPONSE_INBOX_MOCK]);
      mockMapper.toMailboxDto.mockReturnValue(MAILBOX_DTO_INBOX_MOCK);

      const result = await service.listMailboxesOrFail();

      expect(result).toEqual([MAILBOX_DTO_INBOX_MOCK]);
    });

    it('should throw error when no mailboxes are returned', async () => {
      mockClient.list.mockResolvedValue([]);

      await expect(service.listMailboxesOrFail()).rejects.toThrow('Failed to retrieve mailboxes');
    });
  });
});
