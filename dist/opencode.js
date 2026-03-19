import { createOpencodeClient } from '@opencode-ai/sdk';
export class OpencodeService {
    client;
    constructor(url) {
        // SDK expects baseUrl in the config
        this.client = createOpencodeClient({ baseUrl: url });
    }
    async createSession() {
        const { data } = await this.client.session.create({ body: {} });
        if (!data?.id) {
            throw new Error('Failed to create session');
        }
        return data.id;
    }
    async sendMessage(sessionId, content) {
        const { data } = await this.client.session.prompt({
            path: { id: sessionId },
            body: {
                parts: [{ type: 'text', text: content }],
            },
        });
        if (!data?.parts) {
            throw new Error('Failed to get response from OpenCode');
        }
        // Extract text from parts
        const textParts = data.parts
            .filter((part) => part.type === 'text')
            .map((part) => part.text);
        return textParts.join('');
    }
}
