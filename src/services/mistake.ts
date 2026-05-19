import { getDb } from '../db/sqlite.js';

export interface MistakeItem {
  questionId: string;
  title: string;
  category: string;
  userAnswer: string;
  feedback: string;
  answeredAt: number;
}

export interface MistakeList {
  total: number;
  items: MistakeItem[];
}

/**
 * 查询用户错题（answers.is_wrong=1），join questions 取 title/category。
 * 错题本不单独建表（见 PRD 5.2 说明）。
 */
export function listMistakes(
  userId: string,
  opts: { category?: string; limit?: number; offset?: number },
): MistakeList {
  const limit = opts.limit ?? 50;
  const offset = opts.offset ?? 0;
  const db = getDb();

  const where: string[] = ['a.user_id = ?', 'a.is_wrong = 1'];
  const params: unknown[] = [userId];
  if (opts.category) {
    where.push('q.category = ?');
    params.push(opts.category);
  }
  const whereSql = where.join(' AND ');

  const total = (
    db
      .prepare(
        `SELECT COUNT(*) AS c
         FROM answers a JOIN questions q ON q.id = a.question_id
         WHERE ${whereSql}`,
      )
      .get(...params) as { c: number }
  ).c;

  const rows = db
    .prepare(
      `SELECT a.question_id AS questionId, q.title AS title, q.category AS category,
              a.user_answer AS userAnswer, a.feedback AS feedback, a.answered_at AS answeredAt
       FROM answers a JOIN questions q ON q.id = a.question_id
       WHERE ${whereSql}
       ORDER BY a.answered_at DESC
       LIMIT ? OFFSET ?`,
    )
    .all(...params, limit, offset) as MistakeItem[];

  return { total, items: rows };
}
