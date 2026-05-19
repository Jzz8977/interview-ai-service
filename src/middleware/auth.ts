import type { FastifyReply, FastifyRequest } from 'fastify';
import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { AppError } from '../utils/errors.js';

declare module 'fastify' {
  interface FastifyRequest {
    userId: string;
  }
}

interface JwtPayload {
  userId: string;
  exp?: number;
}

/**
 * Fastify onRequest hook：从 Authorization: Bearer <jwt> 验签（HS256）。
 * 缺失 / 格式错 / 验签失败 / 过期 一律 401。成功则把 userId 挂到 request。
 */
export async function authHook(req: FastifyRequest, _reply: FastifyReply): Promise<void> {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    throw AppError.unauthorized('missing or malformed Authorization header');
  }
  const token = header.slice('Bearer '.length).trim();
  if (!token) throw AppError.unauthorized('empty token');

  let payload: JwtPayload;
  try {
    payload = jwt.verify(token, config.jwtSecret, { algorithms: ['HS256'] }) as JwtPayload;
  } catch {
    // jsonwebtoken 对过期 / 签名错 / 格式错都抛异常，统一按 401 处理
    throw AppError.unauthorized('invalid or expired token');
  }

  if (!payload || typeof payload.userId !== 'string' || payload.userId === '') {
    throw AppError.unauthorized('token missing userId');
  }
  req.userId = payload.userId;
}
