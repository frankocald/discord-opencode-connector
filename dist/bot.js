import { Client, Events, GatewayIntentBits } from 'discord.js';
export class DiscordBot {
    client;
    opencode;
    sessions = new Map();
    constructor(opencodeService) {
        this.opencode = opencodeService;
        this.client = new Client({
            intents: [
                GatewayIntentBits.Guilds,
                GatewayIntentBits.GuildMessages,
                GatewayIntentBits.MessageContent,
            ],
        });
    }
    async handleMessage(message) {
        if (message.author.bot)
            return;
        const channelId = message.channel.id;
        let sessionId = this.sessions.get(channelId);
        try {
            if (!sessionId) {
                sessionId = await this.opencode.createSession();
                this.sessions.set(channelId, sessionId);
            }
            const response = await this.opencode.sendMessage(sessionId, message.content);
            await message.reply(response);
        }
        catch (error) {
            console.error('Error handling message:', error);
            await message.reply('Sorry, I encountered an error communicating with OpenCode.');
        }
    }
    async start(token) {
        this.client.once(Events.ClientReady, (readyClient) => {
            console.log(`Ready! Logged in as ${readyClient.user.tag}`);
        });
        this.client.on(Events.MessageCreate, (message) => this.handleMessage(message));
        await this.client.login(token);
    }
}
