import type { FastifyInstance } from 'fastify';
import { listCategories } from '../services/question.js';

export async function categoriesRoutes(app: FastifyInstance): Promise<void> {
  app.get('/categories', async () => {
    return { categories: listCategories() };
  });
}
