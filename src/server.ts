import Fastify from 'fastify';
import { config } from './config.js';
import { logger } from './utils/logger.js';
import { AppError } from './utils/errors.js';
import { healthRoutes } from './routes/health.js';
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

  // /api/* 不再做 JWT 验签；userId 由主后端在请求中传递（POST 走 body，
  // GET /mistakes 走 query）。本服务仅供主后端内网调用。
  await app.register(
    async (api) => {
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
