import { createOpencodeClient, OpencodeClient } from '@opencode-ai/sdk';

export class OpencodeService {
  private client: OpencodeClient;

  constructor(url: string) {
    // SDK expects baseUrl in the config
    this.client = createOpencodeClient({ baseUrl: url } as any);
  }

  async createSession(): Promise<string> {
    const { data } = await this.client.session.create({ body: {} });
    if (!data?.id) {
      throw new Error('Failed to create session');
    }
    return data.id;
  }

  async sendMessage(sessionId: string, content: string): Promise<string> {
    const { data } = await this.client.session.prompt({
      path: { id: sessionId },
      body: {
        parts: [{ type: 'text', text: content }],
      } as any,
    });

    if (!data?.parts) {
      throw new Error('Failed to get response from OpenCode');
    }

    // Extract text from parts
    const textParts = data.parts
      .filter((part: any) => part.type === 'text')
      .map((part: any) => part.text);

    return textParts.join('');
  }
}
