/**
 * 题库预处理：data/raw/**\/*.{md,mdx} → data/processed/questions.json（统一格式）
 *
 * 两种原始格式：
 *  1. be-question/<category>/*.mdx —— 标准格式：## 题目 / ## 参考答案 / ## 致敬来源
 *  2. fe_question/<category>/*.md   —— fe-interview-issues：## 题目原文（来自 Issue #N） /
 *     ## 社区答案（N 条评论）。按用户决定：题目原文→questionText，所有社区答案原样拼成
 *     referenceAnswer（弱答案，0 评论的视为失败跳过）。
 */
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import matter from 'gray-matter';
import type { Difficulty, Question, QuestionType } from '../src/types.js';

const RAW_DIR = join(process.cwd(), 'data', 'raw');
const OUT_FILE = join(process.cwd(), 'data', 'processed', 'questions.json');

const SQL_KEYWORD_RE = /(SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP)\s/i;
const VALID_DIFFICULTY = new Set(['L1', 'L2', 'L3', 'L4', 'L5']);

interface Failure {
  file: string;
  reason: string;
}

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      out.push(...walk(full));
    } else if (name.endsWith('.md') || name.endsWith('.mdx')) {
      out.push(full);
    }
  }
  return out;
}

/**
 * 抽取某个二级标题（## xxx）下的正文，直到下一个二级标题或文件结束。
 * headingMatch 用于匹配标题行（已去掉前缀 "## " 后的剩余文本）。
 */
function extractSection(body: string, headingMatch: (h: string) => boolean): string {
  const lines = body.split('\n');
  const collected: string[] = [];
  let inside = false;
  for (const line of lines) {
    const m = /^##\s+(.*)$/.exec(line);
    if (m && !line.startsWith('###')) {
      if (inside) break; // 遇到下一个二级标题，结束
      if (headingMatch(m[1]!.trim())) {
        inside = true;
        continue;
      }
    }
    if (inside) collected.push(line);
  }
  return collected.join('\n').trim();
}

function detectQuestionType(referenceAnswer: string): QuestionType {
  if (/```\s*sql/i.test(referenceAnswer)) return 'sql';
  if (SQL_KEYWORD_RE.test(referenceAnswer)) return 'sql';
  return 'concept';
}

function categoryFromPath(rel: string): { direction: 'backend' | 'frontend'; category: string } | null {
  const parts = rel.split(sep);
  const beIdx = parts.indexOf('be-question');
  const feIdx = parts.indexOf('fe_question');
  if (beIdx >= 0 && parts[beIdx + 1]) {
    return { direction: 'backend', category: parts[beIdx + 1]! };
  }
  if (feIdx >= 0 && parts[feIdx + 1]) {
    return { direction: 'frontend', category: parts[feIdx + 1]! };
  }
  return null;
}

function parseFile(file: string): Question | { error: string } {
  const rel = relative(RAW_DIR, file);
  const loc = categoryFromPath(rel);
  if (!loc) return { error: '无法从路径识别 direction/category' };

  let fm: matter.GrayMatterFile<string>;
  try {
    fm = matter(readFileSync(file, 'utf8'));
  } catch (e) {
    return { error: `frontmatter 解析失败: ${(e as Error).message}` };
  }

  const data = fm.data as Record<string, unknown>;
  const id = data.id != null ? String(data.id).trim() : '';
  if (!id) return { error: '缺少 frontmatter id' };

  const title = data.title != null ? String(data.title).trim() : '';

  let questionText: string;
  let referenceAnswer: string;

  if (loc.direction === 'backend') {
    questionText = extractSection(fm.content, (h) => h === '题目');
    referenceAnswer = extractSection(fm.content, (h) => h === '参考答案');
  } else {
    // 前端：## 题目原文（来自 Issue #N） + ## 社区答案（N 条评论）
    questionText = extractSection(fm.content, (h) => h.startsWith('题目原文'));
    referenceAnswer = extractSection(fm.content, (h) => h.startsWith('社区答案'));
    // 0 评论会是 "（暂无评论）"，视为无参考答案
    if (/^（?暂无评论）?$/.test(referenceAnswer.trim())) referenceAnswer = '';
  }

  if (!title) return { error: 'title 为空' };
  if (!questionText) return { error: 'questionText 为空（未找到题目正文）' };
  if (!referenceAnswer) return { error: 'referenceAnswer 为空（无参考答案/社区答案）' };

  const difficulty =
    typeof data.difficulty === 'string' && VALID_DIFFICULTY.has(data.difficulty)
      ? (data.difficulty as Difficulty)
      : undefined;

  // be 用 tags，fe 用 labels
  const rawTags = (Array.isArray(data.tags) ? data.tags : Array.isArray(data.labels) ? data.labels : []) as unknown[];
  const tags = rawTags.map((t) => String(t)).filter(Boolean);

  const q: Question = {
    id,
    title,
    direction: loc.direction,
    category: loc.category,
    questionType: detectQuestionType(referenceAnswer),
    tags,
    questionText,
    referenceAnswer,
    sourceFile: rel,
  };
  if (difficulty) q.difficulty = difficulty;
  return q;
}

function main(): void {
  const files = walk(RAW_DIR);
  console.log(`扫描到 ${files.length} 个 md/mdx 文件\n`);

  const questions: Question[] = [];
  const failures: Failure[] = [];
  const seenIds = new Map<string, string>();

  for (const file of files) {
    const rel = relative(RAW_DIR, file);
    const r = parseFile(file);
    if ('error' in r) {
      failures.push({ file: rel, reason: r.error });
      continue;
    }
    const prev = seenIds.get(r.id);
    if (prev) {
      failures.push({ file: rel, reason: `id 重复（与 ${prev} 冲突）: ${r.id}` });
      continue;
    }
    seenIds.set(r.id, rel);
    questions.push(r);
  }

  writeFileSync(OUT_FILE, JSON.stringify(questions, null, 2), 'utf8');

  // 统计
  const byDirection: Record<string, number> = {};
  const byCategory: Record<string, number> = {};
  let sql = 0;
  let concept = 0;
  for (const q of questions) {
    byDirection[q.direction] = (byDirection[q.direction] ?? 0) + 1;
    byCategory[`${q.direction}/${q.category}`] = (byCategory[`${q.direction}/${q.category}`] ?? 0) + 1;
    if (q.questionType === 'sql') sql++;
    else concept++;
  }

  console.log('========== 预处理统计 ==========');
  console.log(`总题数:    ${questions.length}`);
  console.log(`按方向:    ${JSON.stringify(byDirection)}`);
  console.log(`sql 题:    ${sql}`);
  console.log(`concept题: ${concept}`);
  console.log(`失败数:    ${failures.length}`);
  console.log('\n按分类:');
  for (const k of Object.keys(byCategory).sort()) {
    console.log(`  ${k.padEnd(28)} ${byCategory[k]}`);
  }

  if (failures.length > 0) {
    console.log(`\n========== 失败文件（${failures.length}）==========`);
    const byReason: Record<string, number> = {};
    for (const f of failures) {
      const key = f.reason.replace(/[:：].*$/, '').trim();
      byReason[key] = (byReason[key] ?? 0) + 1;
    }
    console.log('失败原因分布:', JSON.stringify(byReason, null, 2));
    console.log('\n前 20 条明细:');
    for (const f of failures.slice(0, 20)) {
      console.log(`  [${f.reason}] ${f.file}`);
    }
  }

  console.log(`\n✅ 已写出 ${OUT_FILE}`);
}

main();
