import { describe, it, expect, vi, beforeEach } from 'vitest';
import { OpencodeService } from '../src/opencode.js';

vi.mock('@opencode-ai/sdk', () => ({
  createOpencodeClient: vi.fn(() => ({
    session: {
      create: vi.fn().mockResolvedValue({ data: { id: 'test-session-id' } }),
      prompt: vi.fn().mockResolvedValue({
        data: {
          info: { id: 'test-message-id' },
          parts: [{ type: 'text', text: 'Hello' }],
        },
      }),
    },
  })),
}));

describe('OpencodeService', () => {
  let service: OpencodeService;

  beforeEach(() => {
    service = new OpencodeService('http://localhost:56189');
  });

  it('should create a session', async () => {
    const sessionId = await service.createSession();
    expect(sessionId).toBe('test-session-id');
  });

  it('should send a message and return response', async () => {
    const response = await service.sendMessage('test-session-id', 'Hi');
    expect(response).toBe('Hello'); // Mock returns 'Hello'
  });
});
