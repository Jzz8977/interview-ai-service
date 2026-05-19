/**
 * SQLite 初始化：data/processed/questions.json → questions 表。
 * 只动 questions 表，不碰 sessions/answers。
 */
import Database from 'better-sqlite3';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { config } from '../src/config.js';
import { initSchema } from '../src/db/sqlite.js';
import type { Question } from '../src/types.js';

const QUESTIONS_JSON = join(process.cwd(), 'data', 'processed', 'questions.json');

function main(): void {
  const questions = JSON.parse(readFileSync(QUESTIONS_JSON, 'utf8')) as Question[];
  console.log(`读取 ${questions.length} 题，写入 ${config.sqlitePath}`);

  const db = new Database(config.sqlitePath);
  db.pragma('journal_mode = WAL');
  initSchema(db);

  const stmt = db.prepare(
    `INSERT OR REPLACE INTO questions
     (id, title, direction, category, question_type, difficulty, tags, question_text, reference_answer, source_file)
     VALUES (@id, @title, @direction, @category, @question_type, @difficulty, @tags, @question_text, @reference_answer, @source_file)`,
  );

  const insertMany = db.transaction((rows: Question[]) => {
    for (const q of rows) {
      stmt.run({
        id: q.id,
        title: q.title,
        direction: q.direction,
        category: q.category,
        question_type: q.questionType,
        difficulty: q.difficulty ?? null,
        tags: JSON.stringify(q.tags ?? []),
        question_text: q.questionText,
        reference_answer: q.referenceAnswer,
        source_file: q.sourceFile ?? null,
      });
    }
  });

  insertMany(questions);

  const total = (db.prepare('SELECT COUNT(*) AS c FROM questions').get() as { c: number }).c;
  const byDir = db
    .prepare('SELECT direction, COUNT(*) AS c FROM questions GROUP BY direction')
    .all() as { direction: string; c: number }[];
  const sql = (
    db.prepare("SELECT COUNT(*) AS c FROM questions WHERE question_type='sql'").get() as { c: number }
  ).c;

  console.log('========== 灌库完成 ==========');
  console.log(`questions 表总数: ${total}`);
  console.log(`按方向: ${JSON.stringify(byDir)}`);
  console.log(`sql 题: ${sql} / concept 题: ${total - sql}`);

  db.close();
  console.log('✅ done');
}

main();
