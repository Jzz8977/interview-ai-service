import { randomUUID } from 'node:crypto';
import { getDb } from '../db/sqlite.js';
import { categoryName } from '../config.js';
import type { Question } from '../types.js';

export interface CategoryItem {
  key: string;
  name: string;
  count: number;
}

export interface CategoryGroup {
  direction: 'backend' | 'frontend';
  items: CategoryItem[];
}

/** 按 direction 分组返回所有分类及题数（供 GET /api/categories）。 */
export function listCategories(): CategoryGroup[] {
  const rows = getDb()
    .prepare(
      `SELECT direction, category, COUNT(*) AS count
       FROM questions
       GROUP BY direction, category
       ORDER BY direction, category`,
    )
    .all() as { direction: 'backend' | 'frontend'; category: string; count: number }[];

  const groups = new Map<'backend' | 'frontend', CategoryItem[]>();
  for (const r of rows) {
    if (!groups.has(r.direction)) groups.set(r.direction, []);
    groups.get(r.direction)!.push({
      key: r.category,
      name: categoryName(r.category),
      count: r.count,
    });
  }

  const result: CategoryGroup[] = [];
  for (const direction of ['backend', 'frontend'] as const) {
    const items = groups.get(direction);
    if (items && items.length > 0) result.push({ direction, items });
  }
  return result;
}

interface QuestionRow {
  id: string;
  title: string;
  direction: string;
  category: string;
  question_type: string;
  difficulty: string | null;
  tags: string;
  question_text: string;
  reference_answer: string;
  source_file: string | null;
}

function rowToQuestion(r: QuestionRow): Question {
  const q: Question = {
    id: r.id,
    title: r.title,
    direction: r.direction as Question['direction'],
    category: r.category,
    questionType: r.question_type as Question['questionType'],
    tags: JSON.parse(r.tags || '[]') as string[],
    questionText: r.question_text,
    referenceAnswer: r.reference_answer,
    sourceFile: r.source_file ?? '',
  };
  if (r.difficulty) q.difficulty = r.difficulty as Question['difficulty'];
  return q;
}

/** 取单题（含 referenceAnswer，供评判用）。 */
export function getQuestion(id: string): Question | null {
  const row = getDb().prepare('SELECT * FROM questions WHERE id = ?').get(id) as
    | QuestionRow
    | undefined;
  return row ? rowToQuestion(row) : null;
}

/** 在指定分类下随机抽 count 题，可排除已抽过的 id。 */
export function pickQuestions(category: string, count: number, excludeIds: string[] = []): Question[] {
  let sql = 'SELECT * FROM questions WHERE category = ?';
  const params: unknown[] = [category];
  if (excludeIds.length > 0) {
    sql += ` AND id NOT IN (${excludeIds.map(() => '?').join(',')})`;
    params.push(...excludeIds);
  }
  sql += ' ORDER BY RANDOM() LIMIT ?';
  params.push(count);
  const rows = getDb().prepare(sql).all(...params) as QuestionRow[];
  return rows.map(rowToQuestion);
}

export interface Session {
  id: string;
  userId: string;
  category: string;
  questionIds: string[];
}

/** 创建一次面试会话并落库。 */
export function createSession(userId: string, category: string, questionIds: string[]): Session {
  const id = randomUUID();
  getDb()
    .prepare(
      'INSERT INTO sessions (id, user_id, category, question_ids) VALUES (?, ?, ?, ?)',
    )
    .run(id, userId, category, JSON.stringify(questionIds));
  return { id, userId, category, questionIds };
}

/** 写入一条答题记录（评判结束后调用）。 */
export function recordAnswer(params: {
  sessionId: string;
  userId: string;
  questionId: string;
  userAnswer: string;
  isWrong: boolean;
  feedback: string;
  relatedQuestionIds: string[];
}): void {
  getDb()
    .prepare(
      `INSERT INTO answers
       (session_id, user_id, question_id, user_answer, is_wrong, feedback, related_question_ids)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      params.sessionId,
      params.userId,
      params.questionId,
      params.userAnswer,
      params.isWrong ? 1 : 0,
      params.feedback,
      JSON.stringify(params.relatedQuestionIds),
    );
}

/** 读取会话（用于答题接口校验 sessionId/questionId）。 */
export function getSession(id: string): Session | null {
  const row = getDb().prepare('SELECT * FROM sessions WHERE id = ?').get(id) as
    | { id: string; user_id: string; category: string; question_ids: string }
    | undefined;
  if (!row) return null;
  return {
    id: row.id,
    userId: row.user_id,
    category: row.category,
    questionIds: JSON.parse(row.question_ids) as string[],
  };
}
