import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { AppError } from '../utils/errors.js';
import { listMistakes } from '../services/mistake.js';

const Query = z.object({
  category: z.string().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(200).optional(),
  offset: z.coerce.number().int().min(0).optional(),
});

export async function mistakesRoutes(app: FastifyInstance): Promise<void> {
  app.get('/mistakes', async (req) => {
    const parsed = Query.safeParse(req.query);
    if (!parsed.success) {
      throw AppError.badRequest(
        `invalid query: ${parsed.error.issues.map((i) => i.message).join('; ')}`,
      );
    }
    const opts: { category?: string; limit?: number; offset?: number } = {
      limit: parsed.data.limit ?? 50,
      offset: parsed.data.offset ?? 0,
    };
    if (parsed.data.category) opts.category = parsed.data.category;
    return listMistakes(req.userId, opts);
  });
}
