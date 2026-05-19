import { getEmbedding } from './embedding.js';
import { openChunksTable } from '../db/lancedb.js';
import { logger, trunc } from '../utils/logger.js';
import type { Question } from '../types.js';

export interface RetrievedChunk {
  questionId: string;
  chunkType: string;
  text: string;
  distance: number;
}

export interface RetrievalResult {
  chunks: RetrievedChunk[];
  /** 去重后的 top-3 相关题目 id（= relatedQuestionIds） */
  relatedQuestionIds: string[];
}

const TOP_K_CHUNKS = 5;
const TOP_RELATED = 3;
// 当前题自己的 chunk 在 JS 层排除（LanceDB 对含 CJK 字符串的 != 过滤不可靠），
// 故多取一个缓冲量，排除后仍能凑满 TOP_K_CHUNKS。
const FETCH_LIMIT = 30;

function sqlEscape(s: string): string {
  return s.replace(/'/g, "''");
}

/**
 * RAG 检索（PRD 第 7 节 step 3~5）：
 *  - query = "{题目标题}\n{用户回答}" 的 embedding
 *  - 同 category、排除当前题自己的 chunk，取 top-5
 *  - 聚合去重 questionId，留 top-3 作为 relatedQuestionIds
 */
export async function retrieveRelated(
  question: Question,
  userAnswer: string,
): Promise<RetrievalResult> {
  const queryText = `${question.title}\n${userAnswer}`;
  logger.info('向量检索-查询', {
    category: question.category,
    excludeQuestionId: question.id,
    queryText: trunc(queryText),
  });

  const emb = getEmbedding();
  const [qvec] = await emb.embed([queryText], 'query');

  const table = await openChunksTable();
  const rows = await table
    .search(qvec!)
    .where(`category = '${sqlEscape(question.category)}'`)
    .limit(FETCH_LIMIT)
    .toArray();

  const chunks: RetrievedChunk[] = rows
    .filter((r) => String(r.questionId) !== question.id) // 排除当前题自己的 chunk
    .slice(0, TOP_K_CHUNKS)
    .map((r) => ({
      questionId: String(r.questionId),
      chunkType: String(r.chunkType),
      text: String(r.text),
      distance: Number(r._distance),
    }));

  logger.info('向量检索-命中', {
    category: question.category,
    hitCount: chunks.length,
    chunks: chunks.map((c) => ({
      questionId: c.questionId,
      chunkType: c.chunkType,
      distance: Number(c.distance.toFixed(4)),
      text: trunc(c.text, 80),
    })),
  });

  const related: string[] = [];
  for (const c of chunks) {
    if (!related.includes(c.questionId)) related.push(c.questionId);
    if (related.length >= TOP_RELATED) break;
  }

  return { chunks, relatedQuestionIds: related };
}
