import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { AppError } from '../utils/errors.js';
import { createSession, pickQuestions } from '../services/question.js';

const StartBody = z.object({
  category: z.string().min(1),
  count: z.number().int().min(1).max(20).optional(),
});

export async function interviewRoutes(app: FastifyInstance): Promise<void> {
  app.post('/interview/start', async (req) => {
    const parsed = StartBody.safeParse(req.body);
    if (!parsed.success) {
      throw AppError.badRequest(`invalid body: ${parsed.error.issues.map((i) => i.message).join('; ')}`);
    }
    const { category } = parsed.data;
    const count = parsed.data.count ?? 10;

    const questions = pickQuestions(category, count);
    if (questions.length === 0) {
      throw AppError.notFound(`分类下没有题目: ${category}`);
    }

    const session = createSession(
      req.userId,
      category,
      questions.map((q) => q.id),
    );

    // 注意：绝不返回 referenceAnswer，前端用户能看到就泄题
    return {
      sessionId: session.id,
      questions: questions.map((q) => ({
        id: q.id,
        title: q.title,
        questionType: q.questionType,
        questionText: q.questionText,
      })),
    };
  });
}
