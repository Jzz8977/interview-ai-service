import Fastify from 'fastify';
import { config } from './config.js';
import { logger } from './utils/logger.js';
import { AppError } from './utils/errors.js';
import { healthRoutes } from './routes/health.js';
import { authHook } from './middleware/auth.js';
import { categoriesRoutes } from './routes/categories.js';
import { interviewRoutes } from './routes/interview.js';
import { mistakesRoutes } from './routes/mistakes.js';

export async function buildServer() {
  const app = Fastify({ logger: false });

  app.setErrorHandler((err, _req, reply) => {
    if (err instanceof AppError) {
      return reply.status(err.statusCode).send({ error: err.code, message: err.message });
    }
    logger.error('unhandled error', err);
    return reply.status(500).send({ error: 'internal_error', message: 'internal server error' });
  });

  await app.register(healthRoutes);

  // 所有 /api/* 走 JWT 验签
  await app.register(
    async (api) => {
      api.addHook('onRequest', authHook);
      await api.register(categoriesRoutes);
      await api.register(interviewRoutes);
      await api.register(mistakesRoutes);
    },
    { prefix: '/api' },
  );

  return app;
}

async function main() {
  const app = await buildServer();
  try {
    await app.listen({ port: config.port, host: '0.0.0.0' });
    logger.info(`题库 AI 服务已启动 :${config.port} (env=${config.nodeEnv})`);
  } catch (err) {
    logger.error('启动失败', err);
    process.exit(1);
  }
}

main();
