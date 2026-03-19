import { createOpencodeClient, OpencodeClient } from '@opencode-ai/sdk';

export class OpencodeService {
  private client: OpencodeClient;

  constructor(url: string) {
    this.client = createOpencodeClient({ url });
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
      body: { content },
    });
    if (!data?.content) {
      throw new Error('Failed to get response from OpenCode');
    }
    return data.content;
  }
}
