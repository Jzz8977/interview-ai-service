import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { AppError } from '../utils/errors.js';
import {
  createSession,
  getQuestion,
  getSession,
  pickQuestions,
  recordAnswer,
} from '../services/question.js';
import { gradeAnswer } from '../services/grading.js';
import { logger, trunc } from '../utils/logger.js';

// userId 由主后端在 body 中传入（已删除 JWT 验签，主后端负责鉴权）
const StartBody = z.object({
  userId: z.string().min(1),
  category: z.string().min(1),
  count: z.number().int().min(1).max(20).optional(),
});

const AnswerBody = z.object({
  userId: z.string().min(1),
  sessionId: z.string().min(1),
  questionId: z.string().min(1),
  userAnswer: z.string().min(1),
});

export async function interviewRoutes(app: FastifyInstance): Promise<void> {
  app.post('/interview/start', async (req) => {
    const parsed = StartBody.safeParse(req.body);
    if (!parsed.success) {
      throw AppError.badRequest(`invalid body: ${parsed.error.issues.map((i) => i.message).join('; ')}`);
    }
    const { userId, category } = parsed.data;
    const count = parsed.data.count ?? 10;

    const questions = pickQuestions(category, count);
    if (questions.length === 0) {
      throw AppError.notFound(`分类下没有题目: ${category}`);
    }

    const session = createSession(
      userId,
      category,
      questions.map((q) => q.id),
    );

    logger.info('开始面试', {
      userId,
      category,
      requestedCount: count,
      pickedCount: questions.length,
      sessionId: session.id,
    });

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

  app.post('/interview/answer/stream', async (req, reply) => {
    const parsed = AnswerBody.safeParse(req.body);
    if (!parsed.success) {
      throw AppError.badRequest(
        `invalid body: ${parsed.error.issues.map((i) => i.message).join('; ')}`,
      );
    }
    const { userId, sessionId, questionId, userAnswer } = parsed.data;

    // 校验：session 存在、属于该 userId、题目在本 session 内
    const session = getSession(sessionId);
    if (!session) throw AppError.notFound('session 不存在');
    if (session.userId !== userId) throw AppError.badRequest('session 不属于该用户');
    if (!session.questionIds.includes(questionId)) {
      throw AppError.badRequest('该题不在本次面试会话中');
    }
    const question = getQuestion(questionId);
    if (!question) throw AppError.notFound('题目不存在');

    logger.info('收到答题', {
      userId,
      sessionId,
      questionId,
      questionTitle: question.title,
      questionType: question.questionType,
      category: question.category,
      userAnswer: trunc(userAnswer, 500),
    });

    // 切到原生流，手动写 SSE
    reply.hijack();
    const res = reply.raw;
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    });

    const send = (event: string, data: unknown): void => {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    };

    await new Promise<void>((resolve) => {
      gradeAnswer(question, userAnswer, {
        onMeta: (m) => send('meta', m),
        onChunk: (text) => send('chunk', { text }),
        onDone: (result) => {
          try {
            recordAnswer({
              sessionId,
              userId,
              questionId,
              userAnswer,
              isWrong: result.isWrong,
              feedback: result.feedback,
              relatedQuestionIds: result.relatedQuestionIds,
            });
          } catch (e) {
            logger.error('写 answers 表失败', (e as Error).message);
          }
          logger.info('评判完成', {
            userId,
            questionId,
            questionTitle: question.title,
            isWrong: result.isWrong,
            relatedQuestionIds: result.relatedQuestionIds,
            feedbackLength: result.feedback.length,
          });
          send('done', {
            isWrong: result.isWrong,
            relatedQuestionIds: result.relatedQuestionIds,
          });
          res.end();
          resolve();
        },
        onError: (err) => {
          logger.error('评判失败', err.message);
          send('error', { message: err.message });
          res.end();
          resolve();
        },
      });
    });
  });
}
