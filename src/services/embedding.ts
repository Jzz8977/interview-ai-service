import { config } from '../config.js';
import { logger } from '../utils/logger.js';
import { AppError } from '../utils/errors.js';

/**
 * Embedding 抽象层。MVP 只实现硅基流动；本地实现预留接口，便于上线后切换。
 * type: 'document' 入库时用，'query' 检索时用。bge-m3 是对称模型，
 * 两者请求体一致；保留该参数是为将来切换到需要指令前缀的模型时不改调用方。
 */
export interface EmbeddingProvider {
  embed(texts: string[], type: 'document' | 'query'): Promise<number[][]>;
  readonly dimension: number;
}

const SILICONFLOW_ENDPOINT = 'https://api.siliconflow.cn/v1/embeddings';
const BATCH_SIZE = 32; // 文档未明确单批上限，保守每批 32 条
const MAX_RETRIES = 3;

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

class SiliconFlowEmbedding implements EmbeddingProvider {
  // bge-m3 输出 1024 维
  readonly dimension = 1024;
  private readonly model = config.embedding.siliconflowModel;
  private readonly apiKey = config.embedding.siliconflowApiKey;

  private async embedBatch(texts: string[]): Promise<number[][]> {
    let lastErr: unknown;
    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
      try {
        const res = await fetch(SILICONFLOW_ENDPOINT, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ model: this.model, input: texts, encoding_format: 'float' }),
        });

        if (!res.ok) {
          const body = await res.text();
          throw new Error(`siliconflow ${res.status}: ${body.slice(0, 300)}`);
        }

        const json = (await res.json()) as {
          data: { embedding: number[]; index: number }[];
        };
        // 按 index 排序，保证与输入顺序一致
        const sorted = [...json.data].sort((a, b) => a.index - b.index);
        return sorted.map((d) => d.embedding);
      } catch (e) {
        lastErr = e;
        logger.warn(`embedding 批次失败（第 ${attempt}/${MAX_RETRIES} 次）`, (e as Error).message);
        if (attempt < MAX_RETRIES) await sleep(attempt * 1000);
      }
    }
    throw AppError.internal(`embedding 调用失败（重试 ${MAX_RETRIES} 次）: ${(lastErr as Error)?.message}`);
  }

  async embed(texts: string[], _type: 'document' | 'query'): Promise<number[][]> {
    if (texts.length === 0) return [];
    if (!this.apiKey) throw AppError.internal('SILICONFLOW_API_KEY 未配置');

    const out: number[][] = [];
    for (let i = 0; i < texts.length; i += BATCH_SIZE) {
      const batch = texts.slice(i, i + BATCH_SIZE);
      const vectors = await this.embedBatch(batch);
      if (vectors.length !== batch.length) {
        throw AppError.internal(`embedding 返回数量不匹配: 期望 ${batch.length} 得到 ${vectors.length}`);
      }
      out.push(...vectors);
    }
    return out;
  }
}

/** 本地 embedding 预留（MVP 不实现）。 */
class LocalEmbedding implements EmbeddingProvider {
  readonly dimension = 0;
  async embed(): Promise<number[][]> {
    throw AppError.internal('LocalEmbedding 尚未实现（MVP 仅支持 siliconflow）');
  }
}

let cached: EmbeddingProvider | null = null;

export function getEmbedding(): EmbeddingProvider {
  if (cached) return cached;
  const provider = config.embedding.provider;
  switch (provider) {
    case 'siliconflow':
      cached = new SiliconFlowEmbedding();
      break;
    case 'local':
      cached = new LocalEmbedding();
      break;
    default:
      throw new Error(`Unknown embedding provider: ${provider}`);
  }
  return cached;
}
