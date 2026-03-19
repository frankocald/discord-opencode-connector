import { describe, it, expect, vi, beforeEach } from 'vitest';
import { DiscordBot } from '../src/bot.js';
import { OpencodeService } from '../src/opencode.js';

vi.mock('../src/opencode.js');

describe('DiscordBot', () => {
  let bot: DiscordBot;
  let mockOpencodeService: any;

  beforeEach(() => {
    mockOpencodeService = new OpencodeService('http://localhost:56189');
    bot = new DiscordBot(mockOpencodeService);
  });

  it('should process a message and reply with OpenCode response', async () => {
    mockOpencodeService.createSession.mockResolvedValue('session-123');
    mockOpencodeService.sendMessage.mockResolvedValue('General Kenobi!');

    const mockMessage: any = {
      content: 'Hello there',
      author: { bot: false },
      channel: { id: 'channel-456' },
      reply: vi.fn(),
    };

    await bot.handleMessage(mockMessage);

    expect(mockOpencodeService.createSession).toHaveBeenCalled();
    expect(mockOpencodeService.sendMessage).toHaveBeenCalledWith('session-123', 'Hello there');
    expect(mockMessage.reply).toHaveBeenCalledWith('General Kenobi!');
  });
});
