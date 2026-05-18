import type { FastifyInstance } from 'fastify';
import { VERSION } from '../config.js';

export async function healthRoutes(app: FastifyInstance): Promise<void> {
  app.get('/health', async () => {
    return { status: 'ok', version: VERSION };
  });
}
