import { Client, Events, GatewayIntentBits, Message } from 'discord.js';
import { OpencodeService } from './opencode.js';

export class DiscordBot {
  private client: Client;
  private opencode: OpencodeService;
  private sessions: Map<string, string> = new Map();

  constructor(opencodeService: OpencodeService) {
    this.opencode = opencodeService;
    this.client = new Client({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
      ],
    });
  }

  async handleMessage(message: Message) {
    if (message.author.bot) return;

    const channelId = message.channel.id;
    let sessionId = this.sessions.get(channelId);

    try {
      if (!sessionId) {
        sessionId = await this.opencode.createSession();
        this.sessions.set(channelId, sessionId);
      }

      const response = await this.opencode.sendMessage(sessionId, message.content);
      await message.reply(response);
    } catch (error) {
      console.error('Error handling message:', error);
      await message.reply('Sorry, I encountered an error communicating with OpenCode.');
    }
  }

  async start(token: string) {
    this.client.once(Events.ClientReady, (readyClient) => {
      console.log(`Ready! Logged in as ${readyClient.user.tag}`);
    });

    this.client.on(Events.MessageCreate, (message) => this.handleMessage(message));

    await this.client.login(token);
  }
}
