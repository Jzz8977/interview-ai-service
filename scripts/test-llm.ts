/**
 * DeepSeek 冒烟测试：流式 + JSON 各一次。
 * 用法：npm run test-llm
 */
import { chatStream, chatJson } from '../src/services/llm.js';

async function main(): Promise<void> {
  console.log('=== 流式 ===');
  process.stdout.write('输出: ');
  const full = await chatStream(
    [{ role: 'user', content: '用一句话介绍 MongoDB' }],
    (t) => process.stdout.write(t),
  );
  console.log(`\n[完整长度 ${full.length}]`);

  console.log('\n=== JSON ===');
  const j = await chatJson<{ isWrong: boolean; reason: string }>([
    {
      role: 'user',
      content:
        '判断："MySQL 是 NoSQL 数据库" 这句话是否有错。只输出 JSON：{"isWrong": true/false, "reason": "简短理由"}',
    },
  ]);
  console.log(JSON.stringify(j));
  console.log('✅ ok');
}

main().catch((e) => {
  console.error('❌', e);
  process.exit(1);
});
