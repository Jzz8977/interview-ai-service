/**
 * 建向量索引：SQLite questions → 分块 → embedding → LanceDB(chunks 表)。
 *
 * 分块策略（严格按 PRD 5.3）：
 *  - title:    题目标题，1 条
 *  - question: 题目正文，1 条；若正文长度 ≤ 标题长度则跳过（避免重复）
 *  - answer:   参考答案；总长 ≤ 500 字整段 1 条；> 500 字按双换行分段，每段 1 条
 *
 * MVP 不做增量：chunks 表存在则整表重建（overwrite）。
 */
import Database from 'better-sqlite3';
import * as lancedb from '@lancedb/lancedb';
import { config } from '../src/config.js';
import { getEmbedding } from '../src/services/embedding.js';
import { CHUNKS_TABLE } from '../src/db/lancedb.js';

interface Row {
  id: string;
  title: string;
  direction: string;
  category: string;
  question_text: string;
  reference_answer: string;
}

interface ChunkRecord {
  id: string;
  questionId: string;
  chunkType: 'title' | 'question' | 'answer';
  text: string;
  category: string;
  direction: string;
}

const ANSWER_SINGLE_CHUNK_LIMIT = 500;
const EMBED_GROUP = 256; // 每组送进 embedding（其内部再自动分 32 一批）

function buildChunks(q: Row): ChunkRecord[] {
  const chunks: ChunkRecord[] = [];
  const base = { questionId: q.id, category: q.category, direction: q.direction };

  const title = q.title.trim();
  chunks.push({ id: `${q.id}#title#0`, chunkType: 'title', text: title, ...base });

  const question = q.question_text.trim();
  if (question.length > title.length) {
    chunks.push({ id: `${q.id}#question#0`, chunkType: 'question', text: question, ...base });
  }

  const answer = q.reference_answer.trim();
  if (answer.length > 0) {
    if (answer.length <= ANSWER_SINGLE_CHUNK_LIMIT) {
      chunks.push({ id: `${q.id}#answer#0`, chunkType: 'answer', text: answer, ...base });
    } else {
      const paras = answer
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter((p) => p.length > 0);
      paras.forEach((p, i) => {
        chunks.push({ id: `${q.id}#answer#${i}`, chunkType: 'answer', text: p, ...base });
      });
    }
  }
  return chunks;
}

async function main(): Promise<void> {
  const t0 = Date.now();
  const db = new Database(config.sqlitePath, { readonly: true });
  const rows = db
    .prepare('SELECT id, title, direction, category, question_text, reference_answer FROM questions')
    .all() as Row[];
  db.close();
  console.log(`读取 ${rows.length} 题`);

  const allChunks: ChunkRecord[] = [];
  for (const r of rows) allChunks.push(...buildChunks(r));
  console.log(`生成 ${allChunks.length} 个 chunk，开始 embedding...`);

  const emb = getEmbedding();
  const conn = await lancedb.connect(config.lancedbPath);

  // 已存在则先删，整表重建
  if ((await conn.tableNames()).includes(CHUNKS_TABLE)) {
    await conn.dropTable(CHUNKS_TABLE);
    console.log(`已删除旧表 ${CHUNKS_TABLE}`);
  }

  let table: lancedb.Table | null = null;
  let done = 0;
  for (let i = 0; i < allChunks.length; i += EMBED_GROUP) {
    const group = allChunks.slice(i, i + EMBED_GROUP);
    const vectors = await emb.embed(
      group.map((c) => c.text),
      'document',
    );
    const records = group.map((c, j) => ({
      id: c.id,
      questionId: c.questionId,
      chunkType: c.chunkType,
      text: c.text,
      category: c.category,
      direction: c.direction,
      vector: vectors[j]!,
    }));

    if (!table) {
      table = await conn.createTable(CHUNKS_TABLE, records);
    } else {
      await table.add(records);
    }

    done += group.length;
    const pct = ((done / allChunks.length) * 100).toFixed(1);
    const elapsed = ((Date.now() - t0) / 1000).toFixed(0);
    process.stdout.write(`\r进度 ${done}/${allChunks.length} (${pct}%)  用时 ${elapsed}s   `);
  }

  const total = await table!.countRows();
  console.log(`\n========== 完成 ==========`);
  console.log(`chunk 总数: ${total}`);
  console.log(`总耗时: ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  console.log('✅ done');
}

main().catch((e) => {
  console.error('\n❌', e);
  process.exit(1);
});
