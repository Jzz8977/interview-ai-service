/**
 * 检索质量人工核对脚本（任务 6 = 质量分水岭）。
 *
 * 用法：
 *   npm run test-retrieval -- "查询文本" <category> [topK]
 * 例：
 *   npm run test-retrieval -- "MongoDB 是什么" database-basics
 *   npm run test-retrieval -- "闭包的原理" ECMAScript 8
 *
 * 输出 top-K：questionId / chunkType / distance / text 摘要
 */
import * as lancedb from '@lancedb/lancedb';
import { config } from '../src/config.js';
import { getEmbedding } from '../src/services/embedding.js';
import { CHUNKS_TABLE } from '../src/db/lancedb.js';

async function main(): Promise<void> {
  const query = process.argv[2];
  const category = process.argv[3];
  const topK = Number(process.argv[4] ?? 5);

  if (!query || !category) {
    console.error('用法: npm run test-retrieval -- "查询文本" <category> [topK]');
    process.exit(1);
  }

  const emb = getEmbedding();
  const [qvec] = await emb.embed([query], 'query');

  const conn = await lancedb.connect(config.lancedbPath);
  const table = await conn.openTable(CHUNKS_TABLE);

  const results = await table
    .search(qvec!)
    .where(`category = '${category.replace(/'/g, "''")}'`)
    .limit(topK)
    .toArray();

  console.log(`查询: "${query}"  分类: ${category}  topK: ${topK}`);
  console.log(`命中 ${results.length} 条:\n`);
  results.forEach((r, i) => {
    const text = String(r.text).replace(/\s+/g, ' ').slice(0, 120);
    console.log(`#${i + 1}  dist=${Number(r._distance).toFixed(4)}  [${r.chunkType}]  ${r.questionId}`);
    console.log(`     ${text}${String(r.text).length > 120 ? '…' : ''}\n`);
  });
}

main().catch((e) => {
  console.error('❌', e);
  process.exit(1);
});
