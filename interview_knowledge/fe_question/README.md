# 题库素材包

下载日期：2026-05-18

## 一、目录说明

```
题库素材/
├── JavaGuide/                       ✅ 已下载完整（341 个 md 文件，11MB）
│   ├── docs/
│   │   ├── java/                   Java 基础/集合/并发/IO/JVM
│   │   ├── database/               MySQL/Redis
│   │   ├── distributed-system/     分布式
│   │   ├── high-availability/      高可用
│   │   ├── high-performance/       高性能
│   │   ├── system-design/          系统设计
│   │   ├── cs-basics/              计算机基础（网络/OS）
│   │   ├── interview-preparation/  面试准备
│   │   └── ...
│   └── README.md
│
├── fe-interview/                    ⚠️ 仅题目清单（答案在 GitHub Issue 评论里）
│   └── category/
│       ├── js.md           677 道 JS 题（含 Issue 链接）
│       ├── css.md          684 道 CSS 题
│       ├── html.md         682 道 HTML 题
│       ├── nodejs.md       84 道 Node 题
│       ├── ECMAScript.md   20 道 ES 题
│       ├── skill.md        669 道综合技能题
│       ├── week.md         28 道周题
│       ├── all.md          1795 道汇总
│       └── history.md      5370 道历史题
│
├── fetch-fe-interview-issues.mjs    📜 抓取 Issue 答案的 Node 脚本
└── README.md                        本文件
```

## 二、fe-interview 答案抓取使用说明

由于 fe-interview 答案在 GitHub Issue 评论里，需要在**你自己的电脑上**运行脚本抓取。

### 步骤 1：申请 GitHub Token（强烈推荐）

不带 Token 每小时只能抓 60 次（抓 30 题就用完），带 Token 一小时能抓 5000 次。

1. 打开 https://github.com/settings/tokens
2. 点 **Generate new token (classic)**
3. 名字随便填，**不勾选任何权限**（公开仓库的 Issue 不需要权限）
4. 复制生成的 token（形如 `ghp_xxxxxxxxxxxxx`）

### 步骤 2：把素材文件夹拷到本地，确保已装 Node.js

```bash
# 验证 Node.js
node --version   # 需要 >= 18
```

### 步骤 3：跑脚本

```bash
cd 题库素材

# 不带 token，先小试 5 题
node fetch-fe-interview-issues.mjs js 5

# 带 token，抓 js 分类前 100 题
GITHUB_TOKEN=ghp_你的token node fetch-fe-interview-issues.mjs js 100

# 抓 css 全部（约 684 题，预计 5-10 分钟）
GITHUB_TOKEN=ghp_你的token node fetch-fe-interview-issues.mjs css 0

# 抓所有分类的所有题（约 5477 题，预计 1-2 小时）
for cat in js css html nodejs ECMAScript skill all; do
  GITHUB_TOKEN=ghp_你的token node fetch-fe-interview-issues.mjs $cat 0
done
```

### 步骤 4：查看输出

抓取结果保存在 `fe-interview-issues/<category>/` 下，文件名格式：
```
fe-interview-issues/
├── js/
│   ├── 03619-infinity代表什么数据.md
│   ├── 03615-请解释下面题目输出的结果.md
│   └── ...
```

每个 md 文件结构：
```markdown
---
id: fe-3619
title: infinity代表什么数据？
issue_number: 3619
issue_url: https://github.com/haizlin/fe-interview/issues/3619
labels: [js]
created_at: 2021-02-27T...
direction: frontend
category: js
---

# infinity代表什么数据？

## 题目原文（来自 Issue #3619）
<题目正文>

## 社区答案（XX 条评论）

### 答案 1（@用户名，10 👍）
<答案内容>

---

### 答案 2（@用户名，8 👍）
<答案内容>
```

脚本会自动按"👍 数"排序，**只保留前 10 条最高赞答案**，方便后续 AI 加工。

## 三、版权与使用提醒

| 仓库 | LICENSE | 使用注意 |
| --- | --- | --- |
| **JavaGuide** | Apache 2.0 | 仅作为**参考资料**和**事实校验**用。题目和答案要重新撰写，不能复制 |
| **fe-interview** | MIT | Issue 评论是社区贡献，单条答案可能有 PR 风险。同上：参考，不复制 |

**正确用法**：
- ✅ 用这些内容**了解面试题方向**和**知识点覆盖范围**
- ✅ 把内容喂给 AI 让它**重新撰写**新题目（生成的内容算 AI 创作）
- ✅ 在你的产品里**注明致敬**（例：参考 JavaGuide 等开源题库）
- ❌ 直接复制粘贴到你的题库
- ❌ 把这些内容当成你产品的核心内容上线

## 四、下一步建议

1. **题目大纲生成**：把 JavaGuide 的目录结构整理为"知识点清单"，作为 AI 出题的输入
2. **样本抓取**：先抓 js + css 各 100 题（约 200 道，1 小时内完成）
3. **AI 流水线**：把抓到的内容喂给 Claude/GPT，重新生成"题面 + 答案 + 评分参考点"
4. **入库**：转成统一的 MDX 格式 + 元数据
