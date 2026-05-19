import { config } from '../config.js';
import { logger } from '../utils/logger.js';
import { AppError } from '../utils/errors.js';

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

const STREAM_TIMEOUT_MS = 60_000;
const JSON_TIMEOUT_MS = 30_000;

function endpoint(): string {
  return `${config.deepseek.baseUrl.replace(/\/$/, '')}/chat/completions`;
}

function authHeaders(): Record<string, string> {
  if (!config.deepseek.apiKey) throw AppError.internal('DEEPSEEK_API_KEY 未配置');
  return {
    Authorization: `Bearer ${config.deepseek.apiKey}`,
    'Content-Type': 'application/json',
  };
}

/**
 * 流式对话。每收到一段增量文本调用 onChunk。失败重试 1 次。
 * 返回拼接后的完整文本。
 */
export async function chatStream(
  messages: ChatMessage[],
  onChunk: (text: string) => void,
): Promise<string> {
  let lastErr: unknown;
  for (let attempt = 1; attempt <= 2; attempt++) {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), STREAM_TIMEOUT_MS);
    try {
      const res = await fetch(endpoint(), {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({
          model: config.deepseek.model,
          messages,
          stream: true,
        }),
        signal: ac.signal,
      });
      if (!res.ok || !res.body) {
        throw new Error(`deepseek ${res.status}: ${(await res.text()).slice(0, 300)}`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let full = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        // 按行解析 SSE：data: {...}\n
        let nl: number;
        while ((nl = buffer.indexOf('\n')) >= 0) {
          const line = buffer.slice(0, nl).trim();
          buffer = buffer.slice(nl + 1);
          if (!line.startsWith('data:')) continue;
          const data = line.slice(5).trim();
          if (data === '[DONE]') continue;
          try {
            const json = JSON.parse(data) as {
              choices?: { delta?: { content?: string } }[];
            };
            const piece = json.choices?.[0]?.delta?.content;
            if (piece) {
              full += piece;
              onChunk(piece);
            }
          } catch {
            // 半包/心跳行，忽略
          }
        }
      }
      clearTimeout(timer);
      return full;
    } catch (e) {
      clearTimeout(timer);
      lastErr = e;
      logger.warn(`chatStream 失败（第 ${attempt}/2 次）`, (e as Error).message);
    }
  }
  throw AppError.internal(`DeepSeek 流式调用失败: ${(lastErr as Error)?.message}`);
}

/**
 * 非流式对话，要求模型返回 JSON。失败重试 1 次。
 * 返回解析后的对象（解析失败抛错，由调用方决定降级）。
 */
export async function chatJson<T = unknown>(messages: ChatMessage[]): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 1; attempt <= 2; attempt++) {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), JSON_TIMEOUT_MS);
    try {
      const res = await fetch(endpoint(), {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({
          model: config.deepseek.model,
          messages,
          stream: false,
          response_format: { type: 'json_object' },
        }),
        signal: ac.signal,
      });
      clearTimeout(timer);
      if (!res.ok) {
        throw new Error(`deepseek ${res.status}: ${(await res.text()).slice(0, 300)}`);
      }
      const json = (await res.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const content = json.choices?.[0]?.message?.content ?? '';
      return JSON.parse(content) as T;
    } catch (e) {
      clearTimeout(timer);
      lastErr = e;
      logger.warn(`chatJson 失败（第 ${attempt}/2 次）`, (e as Error).message);
    }
  }
  throw AppError.internal(`DeepSeek JSON 调用失败: ${(lastErr as Error)?.message}`);
}
