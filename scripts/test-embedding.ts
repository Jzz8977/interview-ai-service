/**
 * Embedding 冒烟测试：输入一段文字，输出向量维度和前 5 个值。
 * 用法：npm run test-embedding -- "可选的自定义文本"
 */
import { getEmbedding } from '../src/services/embedding.js';

async function main(): Promise<void> {
  const text = process.argv[2] ?? 'MongoDB 是一个面向文档的 NoSQL 数据库';
  const emb = getEmbedding();
  console.log(`provider 维度声明: ${emb.dimension}`);
  console.log(`输入文本: ${text}`);

  const t0 = Date.now();
  const [vec] = await emb.embed([text], 'query');
  const ms = Date.now() - t0;

  if (!vec) {
    console.error('❌ 未返回向量');
    process.exit(1);
  }
  console.log(`耗时: ${ms}ms`);
  console.log(`实际维度: ${vec.length}`);
  console.log(`前 5 个值: ${vec.slice(0, 5).map((v) => v.toFixed(6)).join(', ')}`);
  console.log('✅ ok');
}

main().catch((e) => {
  console.error('❌', e);
  process.exit(1);
});
