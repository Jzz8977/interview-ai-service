import { getDb } from '../db/sqlite.js';
import { categoryName } from '../config.js';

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
