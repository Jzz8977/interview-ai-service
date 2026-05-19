/**
 * 评判核心冒烟测试：取一道真实题 + 故意错的回答，打印完整事件流。
 * 用法：npm run test-grading -- [questionId]
 */
import Database from 'better-sqlite3';
import { config } from '../src/config.js';
import { gradeAnswer } from '../src/services/grading.js';
import { getQuestion } from '../src/services/question.js';

async function main(): Promise<void> {
  const argId = process.argv[2];
  let id = argId;
  if (!id) {
    const db = new Database(config.sqlitePath, { readonly: true });
    id = (
      db
        .prepare("SELECT id FROM questions WHERE category='database-basics' AND question_type='concept' LIMIT 1")
        .get() as { id: string }
    ).id;
    db.close();
  }

  const q = getQuestion(id);
  if (!q) {
    console.error('题目不存在:', id);
    process.exit(1);
  }

  const wrongAnswer = '不知道，可能跟缓存有关系吧。';
  console.log(`题目: ${q.title}  [${q.questionType}/${q.category}]`);
  console.log(`故意错的回答: ${wrongAnswer}\n`);

  await new Promise<void>((resolve) => {
    gradeAnswer(q, wrongAnswer, {
      onMeta: (m) => console.log('event: meta ->', JSON.stringify(m), '\n--- chunk 流 ---'),
      onChunk: (t) => process.stdout.write(t),
      onDone: (r) => {
        console.log('\n--- done ---');
        console.log('event: done ->', JSON.stringify({ isWrong: r.isWrong, relatedQuestionIds: r.relatedQuestionIds }));
        console.log(`[feedback 全文长度 ${r.feedback.length}]`);
        console.log('✅ ok');
        resolve();
      },
      onError: (e) => {
        console.error('\nevent: error ->', e.message);
        process.exit(1);
      },
    });
  });
}

main().catch((e) => {
  console.error('❌', e);
  process.exit(1);
});
