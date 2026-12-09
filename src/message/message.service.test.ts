import { describe, it, expect, beforeEach } from 'vitest';
import { mock } from 'vitest-mock-extended';
import type { ImapFlow, MailboxLockObject } from 'imapflow';
import type { MessageMapper } from './message.mapper.js';
import { createMessageService } from './message.service.js';
import type { MessageService } from './message.types.js';
import { FETCH_MESSAGE_OBJECT_MOCK, MESSAGE_DTO_MOCK } from './message.mocks.js';

describe('MessageService', () => {
  let mockClient: ReturnType<typeof mock<ImapFlow>>;
  let mockMapper: ReturnType<typeof mock<MessageMapper>>;
  let mockLock: ReturnType<typeof mock<MailboxLockObject>>;
  let service: MessageService;

  beforeEach(() => {
    mockClient = mock<ImapFlow>();
    mockMapper = mock<MessageMapper>();
    mockLock = mock<MailboxLockObject>();
    mockClient.getMailboxLock.mockResolvedValue(mockLock);
    service = createMessageService(mockClient, mockMapper);
  });

  describe('createMessageService', () => {
    it('should map messages with the default mapper when none is injected', async () => {
      mockClient.fetchAll.mockResolvedValue([FETCH_MESSAGE_OBJECT_MOCK]);
      const serviceWithDefaultMapper = createMessageService(mockClient);

      const result = await serviceWithDefaultMapper.fetchMessages('INBOX');

      expect(result).toEqual([MESSAGE_DTO_MOCK]);
    });
  });

  describe('fetchMessages', () => {
    it('should return mapped messages when messages are found', async () => {
      mockClient.fetchAll.mockResolvedValue([FETCH_MESSAGE_OBJECT_MOCK]);
      mockMapper.toMessageDto.mockReturnValue(MESSAGE_DTO_MOCK);

      const result = await service.fetchMessages('INBOX');

      expect(result).toEqual([MESSAGE_DTO_MOCK]);
      expect(mockLock.release).toHaveBeenCalled();
    });

    it('should return undefined when no messages are found', async () => {
      mockClient.fetchAll.mockResolvedValue([]);

      const result = await service.fetchMessages('INBOX');

      expect(result).toBeUndefined();
      expect(mockLock.release).toHaveBeenCalled();
    });

    it('should use default range 1:* when no options provided', async () => {
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX');

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        '1:*',
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should use custom range when provided', async () => {
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { range: '1:50' });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        '1:50',
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should use SearchObject with since when provided', async () => {
      const since = new Date('2024-01-14T10:00:00Z');
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { since });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { since },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should use SearchObject with before when provided', async () => {
      const before = new Date('2024-01-14T10:00:00Z');
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { before });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { before },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should use SearchObject with on when provided', async () => {
      const on = new Date('2024-01-14T10:00:00Z');
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { on });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { on },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should use SearchObject with sentSince when provided', async () => {
      const sentSince = new Date('2024-01-14T10:00:00Z');
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { sentSince });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { sentSince },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should use SearchObject with sentBefore when provided', async () => {
      const sentBefore = new Date('2024-01-14T10:00:00Z');
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { sentBefore });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { sentBefore },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should use SearchObject with sentOn when provided', async () => {
      const sentOn = new Date('2024-01-14T10:00:00Z');
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { sentOn });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { sentOn },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should use SearchObject with seen: false when provided', async () => {
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { seen: false });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { seen: false },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should use SearchObject with flagged when provided', async () => {
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { flagged: true });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { flagged: true },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should use SearchObject with answered when provided', async () => {
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { answered: true });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { answered: true },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should use SearchObject with from when provided', async () => {
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { from: 'sender@example.com' });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { from: 'sender@example.com' },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should use SearchObject with to when provided', async () => {
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { to: 'receiver@example.com' });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { to: 'receiver@example.com' },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should use SearchObject with cc when provided', async () => {
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { cc: 'copy@example.com' });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { cc: 'copy@example.com' },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should use SearchObject with subject when provided', async () => {
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { subject: 'Invoice' });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { subject: 'Invoice' },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should use SearchObject with text when provided', async () => {
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { text: 'payment due' });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { text: 'payment due' },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should use SearchObject with body when provided', async () => {
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { body: 'hello world' });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { body: 'hello world' },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should use SearchObject with larger when provided', async () => {
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { larger: 10000 });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { larger: 10000 },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should use SearchObject with smaller when provided', async () => {
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { smaller: 5000 });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { smaller: 5000 },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should combine multiple search filters into a single SearchObject', async () => {
      const since = new Date('2024-01-14T10:00:00Z');
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { since, from: 'boss@example.com', seen: false });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { since, from: 'boss@example.com', seen: false },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should ignore range when search filters are provided', async () => {
      const since = new Date('2024-01-14T10:00:00Z');
      mockClient.fetchAll.mockResolvedValue([]);

      await service.fetchMessages('INBOX', { since, range: '1:10' });

      expect(mockClient.fetchAll).toHaveBeenCalledWith(
        { since },
        expect.any(Object),
        expect.any(Object),
      );
    });

    it('should release lock even when fetchAll throws', async () => {
      mockClient.fetchAll.mockRejectedValue(new Error('Connection error'));

      await expect(service.fetchMessages('INBOX')).rejects.toThrow('Connection error');
      expect(mockLock.release).toHaveBeenCalled();
    });
  });

  describe('fetchMessagesOrFail', () => {
    it('should return messages when found', async () => {
      mockClient.fetchAll.mockResolvedValue([FETCH_MESSAGE_OBJECT_MOCK]);
      mockMapper.toMessageDto.mockReturnValue(MESSAGE_DTO_MOCK);

      const result = await service.fetchMessagesOrFail('INBOX');

      expect(result).toEqual([MESSAGE_DTO_MOCK]);
    });

    it('should throw error when no messages are found', async () => {
      mockClient.fetchAll.mockResolvedValue([]);

      await expect(service.fetchMessagesOrFail('INBOX')).rejects.toThrow(
        'Failed to fetch messages from mailbox "INBOX"',
      );
    });
  });

  describe('markMessageAsRead', () => {
    it('should add \\Seen flag using UID', async () => {
      mockClient.messageFlagsAdd.mockResolvedValue(true);

      await service.markMessageAsRead('INBOX', 42);

      expect(mockClient.messageFlagsAdd).toHaveBeenCalledWith('42', ['\\Seen'], { uid: true });
      expect(mockLock.release).toHaveBeenCalled();
    });

    it('should release lock even when operation throws', async () => {
      mockClient.messageFlagsAdd.mockRejectedValue(new Error('Server error'));

      await expect(service.markMessageAsRead('INBOX', 42)).rejects.toThrow('Server error');
      expect(mockLock.release).toHaveBeenCalled();
    });
  });

  describe('markMessageAsUnread', () => {
    it('should remove \\Seen flag using UID', async () => {
      mockClient.messageFlagsRemove.mockResolvedValue(true);

      await service.markMessageAsUnread('INBOX', 42);

      expect(mockClient.messageFlagsRemove).toHaveBeenCalledWith('42', ['\\Seen'], { uid: true });
      expect(mockLock.release).toHaveBeenCalled();
    });

    it('should release lock even when operation throws', async () => {
      mockClient.messageFlagsRemove.mockRejectedValue(new Error('Server error'));

      await expect(service.markMessageAsUnread('INBOX', 42)).rejects.toThrow('Server error');
      expect(mockLock.release).toHaveBeenCalled();
    });
  });

  describe('addFlag', () => {
    it('should add the given flag for a single UID', async () => {
      mockClient.messageFlagsAdd.mockResolvedValue(true);

      await service.addFlag('INBOX', 123, 'Loeschkandidat');

      expect(mockClient.messageFlagsAdd).toHaveBeenCalledWith('123', ['Loeschkandidat'], {
        uid: true,
      });
      expect(mockLock.release).toHaveBeenCalled();
    });

    it('should add the given flag for multiple UIDs', async () => {
      mockClient.messageFlagsAdd.mockResolvedValue(true);

      await service.addFlag('INBOX', [1, 2, 3], 'Loeschkandidat');

      expect(mockClient.messageFlagsAdd).toHaveBeenCalledWith('1,2,3', ['Loeschkandidat'], {
        uid: true,
      });
    });

    it('should add the given flag for a sequence range string', async () => {
      mockClient.messageFlagsAdd.mockResolvedValue(true);

      await service.addFlag('INBOX', '1:100', 'Loeschkandidat');

      expect(mockClient.messageFlagsAdd).toHaveBeenCalledWith('1:100', ['Loeschkandidat'], {
        uid: true,
      });
    });

    it('should release lock even when operation throws', async () => {
      mockClient.messageFlagsAdd.mockRejectedValue(new Error('Server error'));

      await expect(service.addFlag('INBOX', 123, 'Loeschkandidat')).rejects.toThrow('Server error');
      expect(mockLock.release).toHaveBeenCalled();
    });

    it('should reject an empty sequence array and release the lock', async () => {
      await expect(service.addFlag('INBOX', [], 'Loeschkandidat')).rejects.toThrow(
        'Message sequence must not be empty',
      );

      expect(mockClient.messageFlagsAdd).not.toHaveBeenCalled();
      expect(mockLock.release).toHaveBeenCalled();
    });

    it('should reject an empty sequence string', async () => {
      await expect(service.deleteMessage('INBOX', '  ')).rejects.toThrow(
        'Message sequence must not be empty',
      );

      expect(mockClient.messageDelete).not.toHaveBeenCalled();
    });
  });

  describe('removeFlag', () => {
    it('should remove the given flag for a single UID', async () => {
      mockClient.messageFlagsRemove.mockResolvedValue(true);

      await service.removeFlag('INBOX', 123, 'Loeschkandidat');

      expect(mockClient.messageFlagsRemove).toHaveBeenCalledWith('123', ['Loeschkandidat'], {
        uid: true,
      });
      expect(mockLock.release).toHaveBeenCalled();
    });

    it('should remove the given flag for multiple UIDs', async () => {
      mockClient.messageFlagsRemove.mockResolvedValue(true);

      await service.removeFlag('INBOX', [1, 2, 3], 'Loeschkandidat');

      expect(mockClient.messageFlagsRemove).toHaveBeenCalledWith('1,2,3', ['Loeschkandidat'], {
        uid: true,
      });
    });

    it('should remove the given flag for a sequence range string', async () => {
      mockClient.messageFlagsRemove.mockResolvedValue(true);

      await service.removeFlag('INBOX', '1:100', 'Loeschkandidat');

      expect(mockClient.messageFlagsRemove).toHaveBeenCalledWith('1:100', ['Loeschkandidat'], {
        uid: true,
      });
    });

    it('should release lock even when operation throws', async () => {
      mockClient.messageFlagsRemove.mockRejectedValue(new Error('Server error'));

      await expect(service.removeFlag('INBOX', 123, 'Loeschkandidat')).rejects.toThrow(
        'Server error',
      );
      expect(mockLock.release).toHaveBeenCalled();
    });
  });

  describe('deleteMessage', () => {
    it('should delete a single message by UID', async () => {
      mockClient.messageDelete.mockResolvedValue(true);

      await service.deleteMessage('INBOX', 42);

      expect(mockClient.messageDelete).toHaveBeenCalledWith('42', { uid: true });
      expect(mockLock.release).toHaveBeenCalled();
    });

    it('should delete multiple messages by UID array', async () => {
      mockClient.messageDelete.mockResolvedValue(true);

      await service.deleteMessage('INBOX', [1, 2, 3]);

      expect(mockClient.messageDelete).toHaveBeenCalledWith('1,2,3', { uid: true });
    });

    it('should delete messages by sequence range string', async () => {
      mockClient.messageDelete.mockResolvedValue(true);

      await service.deleteMessage('INBOX', '1:50');

      expect(mockClient.messageDelete).toHaveBeenCalledWith('1:50', { uid: true });
    });

    it('should release lock even when delete throws', async () => {
      mockClient.messageDelete.mockRejectedValue(new Error('Delete error'));

      await expect(service.deleteMessage('INBOX', 42)).rejects.toThrow('Delete error');
      expect(mockLock.release).toHaveBeenCalled();
    });
  });

  describe('moveMessage', () => {
    it('should move a single message to destination mailbox by UID', async () => {
      mockClient.messageMove.mockResolvedValue({ path: 'INBOX', destination: 'Archive' });

      await service.moveMessage('INBOX', 42, 'Archive');

      expect(mockClient.messageMove).toHaveBeenCalledWith('42', 'Archive', { uid: true });
      expect(mockLock.release).toHaveBeenCalled();
    });

    it('should move multiple messages by UID array', async () => {
      mockClient.messageMove.mockResolvedValue({ path: 'INBOX', destination: 'Archive' });

      await service.moveMessage('INBOX', [1, 2, 3], 'Archive');

      expect(mockClient.messageMove).toHaveBeenCalledWith('1,2,3', 'Archive', { uid: true });
    });

    it('should move messages by sequence range string', async () => {
      mockClient.messageMove.mockResolvedValue({ path: 'INBOX', destination: 'Archive' });

      await service.moveMessage('INBOX', '1:50', 'Archive');

      expect(mockClient.messageMove).toHaveBeenCalledWith('1:50', 'Archive', { uid: true });
    });

    it('should release lock even when move throws', async () => {
      mockClient.messageMove.mockRejectedValue(new Error('Move error'));

      await expect(service.moveMessage('INBOX', 42, 'Archive')).rejects.toThrow('Move error');
      expect(mockLock.release).toHaveBeenCalled();
    });
  });

  describe('markMessageAsRead with sequences', () => {
    it('should add the \\Seen flag for an array of UIDs', async () => {
      await service.markMessageAsRead('INBOX', [1, 2, 3]);

      expect(mockClient.messageFlagsAdd).toHaveBeenCalledWith('1,2,3', ['\\Seen'], { uid: true });
    });

    it('should add the \\Seen flag for a UID range', async () => {
      await service.markMessageAsRead('INBOX', '1:5');

      expect(mockClient.messageFlagsAdd).toHaveBeenCalledWith('1:5', ['\\Seen'], { uid: true });
    });
  });

  describe('markMessageAsUnread with sequences', () => {
    it('should remove the \\Seen flag for an array of UIDs', async () => {
      await service.markMessageAsUnread('INBOX', [4, 5]);

      expect(mockClient.messageFlagsRemove).toHaveBeenCalledWith('4,5', ['\\Seen'], {
        uid: true,
      });
    });
  });
});
