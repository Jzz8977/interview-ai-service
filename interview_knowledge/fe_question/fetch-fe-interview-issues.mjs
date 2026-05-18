#!/usr/bin/env node
/**
 * 抓取 haizlin/fe-interview 仓库的 GitHub Issues + Comments
 *
 * 用法：
 *   node fetch-fe-interview-issues.mjs [category] [limit]
 *
 * 示例：
 *   node fetch-fe-interview-issues.mjs js 20         # 只抓 js 分类前 20 题（样本测试）
 *   node fetch-fe-interview-issues.mjs all 200       # 抓"全部"分类前 200 题
 *   node fetch-fe-interview-issues.mjs css           # 抓 css 全部（约 684 题）
 *   GITHUB_TOKEN=xxx node fetch-fe-interview-issues.mjs js 0    # 带 token 全量抓（0 表示无限制）
 *
 * 没有 GITHUB_TOKEN 时一小时只能抓 60 次（建议申请 token：https://github.com/settings/tokens）
 * 有 token 时一小时可抓 5000 次。
 */

import fs from "node:fs/promises";
import path from "node:path";

const REPO = "haizlin/fe-interview";
const CATEGORY_DIR = path.join(import.meta.dirname, "fe-interview", "category");
const OUTPUT_DIR = path.join(import.meta.dirname, "fe-interview-issues");
const TOKEN = process.env.GITHUB_TOKEN;

const category = process.argv[2] || "js";
const limit = parseInt(process.argv[3] ?? "20", 10);

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "interview-bank-builder",
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

async function ghFetch(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const resp = await fetch(url, { headers });
    if (resp.status === 403) {
      const reset = resp.headers.get("x-ratelimit-reset");
      const waitSec = reset ? Math.max(1, parseInt(reset, 10) - Math.floor(Date.now() / 1000)) : 60;
      console.error(`Rate limited, waiting ${waitSec}s...`);
      await new Promise((r) => setTimeout(r, waitSec * 1000));
      continue;
    }
    if (!resp.ok) throw new Error(`HTTP ${resp.status} for ${url}`);
    return resp.json();
  }
  throw new Error(`Failed after retries: ${url}`);
}

async function fetchIssue(num) {
  const issue = await ghFetch(`https://api.github.com/repos/${REPO}/issues/${num}`);
  const comments = await ghFetch(`https://api.github.com/repos/${REPO}/issues/${num}/comments?per_page=100`);
  return { issue, comments };
}

function extractTitlesAndIds(mdContent) {
  const items = [];
  const re = /\[([^\]]+)\]\(https:\/\/github\.com\/[^\/]+\/[^\/]+\/issues\/(\d+)\)/g;
  let m;
  while ((m = re.exec(mdContent)) !== null) {
    items.push({ title: m[1].trim(), number: parseInt(m[2], 10) });
  }
  // 去重（保持顺序）
  const seen = new Set();
  return items.filter((x) => (seen.has(x.number) ? false : seen.add(x.number)));
}

function toFrontmatter(meta) {
  const yaml = Object.entries(meta)
    .map(([k, v]) => {
      if (Array.isArray(v)) return `${k}: [${v.map((x) => JSON.stringify(x)).join(", ")}]`;
      return `${k}: ${typeof v === "string" ? JSON.stringify(v) : v}`;
    })
    .join("\n");
  return `---\n${yaml}\n---\n\n`;
}

function buildMarkdown(item, issue, comments) {
  const fm = toFrontmatter({
    id: `fe-${issue.number}`,
    title: item.title,
    issue_number: issue.number,
    issue_url: issue.html_url,
    labels: (issue.labels || []).map((l) => (typeof l === "string" ? l : l.name)),
    created_at: issue.created_at,
    direction: "frontend",
    category: category,
  });

  const body = `# ${item.title}\n\n## 题目原文（来自 Issue #${issue.number}）\n\n${issue.body || "（无）"}\n\n## 社区答案（${comments.length} 条评论）\n\n`;

  const top = [...comments]
    .sort((a, b) => (b.reactions?.total_count ?? 0) - (a.reactions?.total_count ?? 0))
    .slice(0, 10); // 只取赞数最多的前 10 条评论

  const commentBlocks = top
    .map((c, i) => {
      const reactions = c.reactions?.total_count ?? 0;
      const author = c.user?.login ?? "anonymous";
      return `### 答案 ${i + 1}（@${author}，${reactions} 👍）\n\n${c.body}\n\n---`;
    })
    .join("\n\n");

  return fm + body + (commentBlocks || "（暂无评论）") + "\n";
}

async function main() {
  const catFile = path.join(CATEGORY_DIR, `${category}.md`);
  console.log(`Reading: ${catFile}`);

  let mdContent;
  try {
    mdContent = await fs.readFile(catFile, "utf-8");
  } catch {
    console.error(`分类文件不存在：${catFile}`);
    console.error(`可用分类：js, css, html, nodejs, ECMAScript, skill, all, week, history`);
    process.exit(1);
  }

  const items = extractTitlesAndIds(mdContent);
  const total = items.length;
  const targets = limit > 0 ? items.slice(0, limit) : items;
  console.log(`分类 [${category}] 共 ${total} 题，本次抓取 ${targets.length} 题`);

  if (!TOKEN) {
    console.warn("⚠️  未设置 GITHUB_TOKEN，每小时只能抓 60 次。");
    console.warn("   申请 token：https://github.com/settings/tokens（不需要任何权限）");
    console.warn("   使用：GITHUB_TOKEN=xxx node fetch-fe-interview-issues.mjs ...");
  }

  const outDir = path.join(OUTPUT_DIR, category);
  await fs.mkdir(outDir, { recursive: true });

  let success = 0, fail = 0;
  for (let i = 0; i < targets.length; i++) {
    const item = targets[i];
    const filename = `${String(item.number).padStart(5, "0")}-${item.title.replace(/[\/\\:*?"<>|]/g, "_").slice(0, 40)}.md`;
    const outPath = path.join(outDir, filename);

    try {
      await fs.access(outPath);
      console.log(`[${i + 1}/${targets.length}] 已存在，跳过 #${item.number}`);
      success++;
      continue;
    } catch {}

    try {
      const { issue, comments } = await fetchIssue(item.number);
      const md = buildMarkdown(item, issue, comments);
      await fs.writeFile(outPath, md, "utf-8");
      console.log(`[${i + 1}/${targets.length}] ✅ #${item.number} ${item.title.slice(0, 30)} (${comments.length} 评论)`);
      success++;
      // 节流：无 token 每 1.2 秒一次（防 60/h 超限），有 token 每 0.1 秒
      await new Promise((r) => setTimeout(r, TOKEN ? 100 : 1200));
    } catch (e) {
      console.error(`[${i + 1}/${targets.length}] ❌ #${item.number}: ${e.message}`);
      fail++;
    }
  }

  console.log(`\n完成：成功 ${success}，失败 ${fail}`);
  console.log(`输出目录：${outDir}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
