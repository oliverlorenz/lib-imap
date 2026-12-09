import { describe, it, expect } from 'vitest';
import { messageMapper } from './message.mapper.js';
import { FETCH_MESSAGE_OBJECT_MOCK, MESSAGE_DTO_MOCK } from './message.mocks.js';

describe('MessageMapper', () => {
  const mapper = messageMapper;

  describe('toMessageDto', () => {
    it('should map FetchMessageObject to MessageDto', () => {
      const result = mapper.toMessageDto(FETCH_MESSAGE_OBJECT_MOCK);

      expect(result).toEqual(MESSAGE_DTO_MOCK);
    });

    it('should convert a date string of the envelope to a Date', () => {
      const message = {
        ...FETCH_MESSAGE_OBJECT_MOCK,
        envelope: { ...FETCH_MESSAGE_OBJECT_MOCK.envelope, date: '2024-01-15T10:00:00Z' },
      };

      const result = mapper.toMessageDto(message);

      expect(result.date).toEqual(new Date('2024-01-15T10:00:00Z'));
    });

    it('should set seen to true when \\Seen flag is present', () => {
      const message = { ...FETCH_MESSAGE_OBJECT_MOCK, flags: new Set(['\\Seen']) };

      const result = mapper.toMessageDto(message);

      expect(result.seen).toBe(true);
    });

    it('should set seen to false when \\Seen flag is absent', () => {
      const message = { ...FETCH_MESSAGE_OBJECT_MOCK, flags: new Set<string>() };

      const result = mapper.toMessageDto(message);

      expect(result.seen).toBe(false);
    });

    it('should set seen to false when flags are undefined', () => {
      const { flags: _flags, ...messageWithoutFlags } = FETCH_MESSAGE_OBJECT_MOCK;

      const result = mapper.toMessageDto(messageWithoutFlags as typeof FETCH_MESSAGE_OBJECT_MOCK);

      expect(result.seen).toBe(false);
    });

    it('should return empty flags array when flags are undefined', () => {
      const { flags: _flags, ...messageWithoutFlags } = FETCH_MESSAGE_OBJECT_MOCK;

      const result = mapper.toMessageDto(messageWithoutFlags as typeof FETCH_MESSAGE_OBJECT_MOCK);

      expect(result.flags).toEqual([]);
    });

    it('should return undefined fields when envelope is missing', () => {
      const { envelope: _envelope, ...messageWithoutEnvelope } = FETCH_MESSAGE_OBJECT_MOCK;

      const result = mapper.toMessageDto(
        messageWithoutEnvelope as typeof FETCH_MESSAGE_OBJECT_MOCK,
      );

      expect(result.subject).toBeUndefined();
      expect(result.from).toBeUndefined();
      expect(result.to).toBeUndefined();
      expect(result.date).toBeUndefined();
    });
  });
});
