import 'dotenv/config';
import { DiscordBot } from './bot.js';
import { OpencodeService } from './opencode.js';
const DISCORD_TOKEN = process.env.DISCORD_TOKEN;
const OPENCODE_URL = process.env.OPENCODE_URL || 'http://127.0.0.1:56189';
if (!DISCORD_TOKEN) {
    console.error('Error: DISCORD_TOKEN is not defined in .env');
    process.exit(1);
}
const opencode = new OpencodeService(OPENCODE_URL);
const bot = new DiscordBot(opencode);
bot.start(DISCORD_TOKEN).catch((error) => {
    console.error('Failed to start bot:', error);
    process.exit(1);
});
