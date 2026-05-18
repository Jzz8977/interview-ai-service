# 题库 AI 服务 - 产品与技术需求文档（PRD）

> 给 Claude Code / Cursor 的实现指令：本文档是这个服务的**唯一真实来源**。请严格按"任务拆分"章节的顺序逐项实现，每完成一项请暂停并向用户确认后再继续下一项。不要自由发挥本文档以外的功能。遇到本文档未明确的细节，先问用户而不是自己假设。

---

## 1. 项目背景

用户已有一个面向程序员的面试练习产品，前端 + 主后端均已自研完成。现在需要新增一个**独立的题库 AI 服务**，提供两个核心能力：

1. **按分类抽题**：用户选定知识分类后，从题库随机抽取 10 道题返回给前端。
2. **AI 评判答案**：用户每答完一道题，调用 LLM 给出"错在哪 + 知识点讲解 + 推荐相似题"的反馈，**通过 SSE 流式返回**。

题库原始数据已由用户整理好，位于 `data/raw/` 目录，分为后端题（`be-question/`）和前端题（`fe_question/`），按分类组织成子目录，每道题一个 `.md` 或 `.mdx` 文件。

---

## 2. 设计约束（必读）

这些是用户已经拍板的决定，不要改：

| 项 | 决定 |
|---|---|
| 服务定位 | **独立服务**，HTTP 给主后端调用，**不直接面向前端** |
| 语言 | **Node.js + TypeScript**（用户主后端是 Node） |
| 运行环境 | **2 核 2G 服务器**（轻量级，资源敏感） |
| LLM | **DeepSeek-Chat**（评判用） |
| Embedding | **云端 API**（开发期），代码层做抽象以便上线后切换本地模型 |
| 向量库 | **LanceDB**（纯 JS、嵌入式、零运维） |
| 关系库 | **SQLite + better-sqlite3** |
| 题库存储 | **跟代码一起 git 管理**，放 `data/raw/` |
| 认证 | **JWT（HS256 对称密钥）**，题库服务只验签 |
| 题型 | 概念题 + SQL 题，**SQL 题让 LLM 看代码判断**，不跑 SQL |
| key_points | **不生成**，AI 评判直接拿参考答案做对比 |
| 抽题策略 | **专项模式**：用户必须先选分类，系统在该分类下随机抽 10 题 |
| 错题存储 | **纯存储**，提供查询接口给前端自取 |
| 评判输出 | **不显示分数**。LLM 内部判断对错，给用户的输出只含"错在哪 + 讲解 + 推荐题" |
| 评判体验 | **SSE 流式输出**，评判内容像 ChatGPT 一个字一个字蹦出来 |

---

## 3. 系统架构

```
┌──────────┐      ┌─────────────┐       ┌────────────────────┐
│  前端    │ ───▶ │  主后端     │ ────▶ │  题库 AI 服务      │
└──────────┘      │ (Node, 已有)│       │  (本项目)          │
                  └─────────────┘       └────────────────────┘
                                              │
                                              ├─▶ DeepSeek API（评判）
                                              ├─▶ 硅基流动 Embedding API
                                              ├─▶ SQLite（题目元数据 + 错题本 + Session）
                                              └─▶ LanceDB（向量索引）
```

- 题库 AI 服务**不暴露给公网**，只供主后端调用。
- 主后端在请求中带 JWT，题库服务用约定 secret 验签，从 token 拿 `userId`。
- 流式接口（SSE）由主后端透传给前端。

---

## 4. 项目目录结构

```
interview-ai-service/
├── package.json
├── tsconfig.json
├── .env.example
├── .gitignore
├── README.md
│
├── data/
│   ├── raw/                          # 原始题库（git 管理）
│   │   ├── be-question/              # 后端题，按分类子目录
│   │   │   ├── database-basics/
│   │   │   ├── jvm/
│   │   │   └── ...
│   │   └── fe_question/              # 前端题
│   │       └── ...
│   ├── processed/                    # 预处理产物（git 管理）
│   │   └── questions.json            # 统一格式的题库
│   ├── questions.db                  # SQLite 文件（.gitignore，启动时从 processed 重建）
│   └── vectors/                      # LanceDB 数据目录（.gitignore）
│
├── scripts/
│   ├── 01-preprocess.ts              # 题库预处理：原始 mdx → 统一 JSON
│   ├── 02-init-db.ts                 # 从 JSON 灌进 SQLite
│   └── 03-build-vectors.ts           # 建向量索引
│
├── src/
│   ├── server.ts                     # Fastify 入口
│   ├── config.ts                     # 环境变量、常量
│   ├── types.ts                      # 全局类型
│   │
│   ├── middleware/
│   │   └── auth.ts                   # JWT 验签
│   │
│   ├── routes/
│   │   ├── health.ts                 # GET /health
│   │   ├── categories.ts             # GET /api/categories
│   │   ├── interview.ts              # 抽题、提交答案（含 SSE 评判）
│   │   └── mistakes.ts               # 错题本接口
│   │
│   ├── services/
│   │   ├── embedding.ts              # Embedding 抽象（云端 / 本地可切换）
│   │   ├── llm.ts                    # DeepSeek 调用封装
│   │   ├── retrieval.ts              # RAG 检索
│   │   ├── grading.ts                # 核心评判逻辑（含 SSE 流式）
│   │   ├── question.ts               # 抽题逻辑
│   │   └── mistake.ts                # 错题增删查
│   │
│   ├── db/
│   │   ├── sqlite.ts                 # better-sqlite3 封装
│   │   ├── lancedb.ts                # LanceDB 封装
│   │   └── schema.sql                # SQLite 建表语句
│   │
│   └── utils/
│       ├── logger.ts
│       └── errors.ts
│
└── tests/
    └── ...
```

---

## 5. 数据模型

### 5.1 题库统一格式（`data/processed/questions.json`）

预处理脚本把 `data/raw/` 下所有 md/mdx 文件转成这个统一格式：

```typescript
interface Question {
  id: string;                  // 用 mdx frontmatter 的 id，例如 "jg-database-basics-mongodb-是什么-431"
  title: string;               // 题目标题
  direction: 'frontend' | 'backend';  // 来自目录：be-question → backend, fe_question → frontend
  category: string;            // 子目录名，例如 "database-basics", "jvm", "ECMAScript"
  questionType: 'concept' | 'sql';  // 自动识别：含 "```sql" 代码块或参考答案中含 SELECT/INSERT/UPDATE/DELETE/CREATE 关键字 → sql；否则 concept
  difficulty?: 'L1' | 'L2' | 'L3' | 'L4' | 'L5';  // 来自 frontmatter（部分有，部分没有）
  tags: string[];              // 来自 frontmatter
  questionText: string;        // "## 题目" 部分的正文
  referenceAnswer: string;     // "## 参考答案" 部分的全文（包括 SQL 题里的 SQL 代码块）
  sourceFile: string;          // 原始文件相对路径，便于回溯
}
```

### 5.2 SQLite 表（`src/db/schema.sql`）

```sql
-- 题目表
CREATE TABLE IF NOT EXISTS questions (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  direction TEXT NOT NULL,
  category TEXT NOT NULL,
  question_type TEXT NOT NULL,
  difficulty TEXT,
  tags TEXT,                   -- JSON 数组字符串
  question_text TEXT NOT NULL,
  reference_answer TEXT NOT NULL,
  source_file TEXT,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE INDEX idx_questions_category ON questions(category);
CREATE INDEX idx_questions_direction ON questions(direction);

-- 面试会话表（用户开始一次抽题就建一条）
CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,         -- uuid
  user_id TEXT NOT NULL,
  category TEXT NOT NULL,
  question_ids TEXT NOT NULL,  -- JSON 数组：抽出来的 10 个题目 id
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE INDEX idx_sessions_user ON sessions(user_id);

-- 答题记录表（每答一题写一条）
CREATE TABLE IF NOT EXISTS answers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  question_id TEXT NOT NULL,
  user_answer TEXT NOT NULL,
  is_wrong INTEGER NOT NULL,   -- 0/1，LLM 判断的"是否答错"
  feedback TEXT,               -- LLM 输出的完整反馈文本（错在哪+讲解）
  related_question_ids TEXT,   -- JSON 数组：推荐的相关题目 id
  answered_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE INDEX idx_answers_user_wrong ON answers(user_id, is_wrong);
CREATE INDEX idx_answers_session ON answers(session_id);
```

**说明**：错题本不单独建表。查询用户错题就是 `SELECT * FROM answers WHERE user_id=? AND is_wrong=1`。

### 5.3 LanceDB schema（向量索引）

每个 chunk 一行：

```typescript
interface VectorChunk {
  id: string;                  // chunk 唯一 id，格式：{questionId}#{chunkType}#{index}
  questionId: string;
  chunkType: 'title' | 'question' | 'answer';
  text: string;                // chunk 原文（用于检索后回填到 prompt）
  category: string;
  direction: string;
  vector: number[];            // embedding，1024 维或模型对应维度
}
```

**分块策略（必须严格按这个做）**：

每道题拆成以下 chunks：

| chunkType | 内容 | 备注 |
|---|---|---|
| `title` | 题目标题 | 1 条 |
| `question` | "## 题目" 正文 | 1 条；如果正文 ≤ 题目标题就跳过避免重复 |
| `answer` | "## 参考答案" 正文 | 如果总长 ≤ 500 字，整段做 1 条；> 500 字按段落（双换行）切，每段 1 条 |

**不要**按固定字数滑窗切，会破坏语义。

---

## 6. API 接口规范

所有接口除 `/health` 外都要求 JWT 认证。前缀统一 `/api`。

### 6.1 `GET /health`

健康检查，不需认证。

**响应**：
```json
{ "status": "ok", "version": "0.1.0" }
```

### 6.2 `GET /api/categories`

返回所有可选分类（供前端做"专项练习"选择界面用）。

**响应**：
```json
{
  "categories": [
    {
      "direction": "backend",
      "items": [
        { "key": "database-basics", "name": "数据库基础", "count": 87 },
        { "key": "jvm", "name": "JVM", "count": 42 }
      ]
    },
    {
      "direction": "frontend",
      "items": [
        { "key": "ECMAScript", "name": "ECMAScript", "count": 156 }
      ]
    }
  ]
}
```

`name` 字段做个简单映射表（在 `src/config.ts` 写死），key 来自目录名（横线分隔），name 是中文名。

### 6.3 `POST /api/interview/start`

开始一次面试，抽 10 题。

**请求体**：
```json
{
  "category": "database-basics",
  "count": 10
}
```

**响应**：
```json
{
  "sessionId": "uuid-xxx",
  "questions": [
    {
      "id": "jg-database-basics-mongodb-是什么-431",
      "title": "MongoDB 是什么？",
      "questionType": "concept",
      "questionText": "..."
    }
  ]
}
```

**注意**：
- **不要**把 `referenceAnswer` 返回给前端（前端用户能看到就泄题了）
- 同一 session 内不重复抽题
- `count` 不传默认 10，最大 20

### 6.4 `POST /api/interview/answer/stream`

提交单题答案，**SSE 流式返回评判**。

**请求体**：
```json
{
  "sessionId": "uuid-xxx",
  "questionId": "jg-database-basics-mongodb-是什么-431",
  "userAnswer": "MongoDB 是一个 NoSQL 数据库..."
}
```

**响应**：`Content-Type: text/event-stream`

SSE 事件序列：

```
event: meta
data: {"questionId":"...","retrievedCount":5}

event: chunk
data: {"text":"你的回答抓住了"}

event: chunk
data: {"text": "MongoDB 是 NoSQL 这个核心概念"}

...（更多 chunk 事件，组成完整的反馈文本）

event: done
data: {"isWrong":true,"relatedQuestionIds":["jg-database-basics-mongodb-有什么特点-433","jg-database-basics-mongodb-适合什么应用场景-434"]}
```

**事件类型**：

- `meta`：评判开始前先发一次，告知前端"检索到了 N 条相关知识"
- `chunk`：DeepSeek 流式返回的文本片段，原样转发
- `done`：评判结束，附带结构化判定结果（是否答错、推荐题目 id）
- `error`：出错时发送，data 含错误信息

**错误处理**：
- 即使 LLM 调用失败，也发 `error` 事件后关闭连接，不要让前端干等
- DeepSeek 流中断要重试一次，再失败就报 error

### 6.5 `GET /api/mistakes`

查询当前用户的错题列表。

**Query 参数**：
- `category` (可选)：筛选分类
- `limit` (可选，默认 50)
- `offset` (可选，默认 0)

**响应**：
```json
{
  "total": 23,
  "items": [
    {
      "questionId": "jg-database-basics-mongodb-是什么-431",
      "title": "MongoDB 是什么？",
      "category": "database-basics",
      "userAnswer": "...",
      "feedback": "...",
      "answeredAt": 1716100000
    }
  ]
}
```

### 6.6 认证细节

所有 `/api/*` 接口要求 header：

```
Authorization: Bearer <jwt>
```

JWT payload 至少包含：
```json
{ "userId": "u_123", "exp": 1716100000 }
```

验签密钥：环境变量 `JWT_SECRET`，HS256 算法。

验签失败返回 `401`，过期返回 `401`，缺失返回 `401`。

---

## 7. RAG 检索流程（评判时用）

评判一道题的完整逻辑：

```
1. 收到用户答案
   ↓
2. 取出当前题的 referenceAnswer（从 SQLite）
   ↓
3. 把 "{题目标题}\n{用户回答}" 做 embedding
   ↓
4. 在 LanceDB 检索 top-5 相关 chunks
   过滤条件：
     - 排除当前题自己的 chunks (questionId != currentQuestionId)
     - 同 category 内检索（category = currentCategory）
   ↓
5. 检索结果里聚合：去掉重复的 questionId，留 top-3 相关题
   → 这就是 "relatedQuestionIds"
   ↓
6. 构造评判 prompt（见下一节模板）
   ↓
7. 调用 DeepSeek 流式接口
   ↓
8. SSE 转发 chunk 事件给主后端
   ↓
9. 流结束后，再单独调用 DeepSeek 一次（非流式）做"是否答错"的二分类
   → 这是为了写入 SQLite 的 is_wrong 字段
   → 用 JSON 结构化输出，问 "{ "isWrong": boolean, "reason": "..." }"
   ↓
10. 写入 answers 表：is_wrong, feedback (拼接的全部 chunk), related_question_ids
   ↓
11. 发送 done 事件，关闭 SSE
```

**注意第 9 步**：理论上可以让流式输出的最后一段就包含 JSON 判定，但流式输出文本和结构化输出混在一起很难解析。**分两次调用**虽然多花一点钱，但简单可靠。MVP 阶段就这么做。

---

## 8. 评判 Prompt 模板

放在 `src/services/grading.ts` 里。

### 8.1 流式评判 prompt（给用户看的反馈）

```
你是一位资深的{direction}面试官，正在面试一位程序员候选人。请对候选人的回答给出友好、专业的反馈。

【题目】
{questionTitle}

【题目正文】
{questionText}

【参考答案】
{referenceAnswer}

【相关知识背景】（题库中相关题目的内容，仅供你判断时参考，不要直接复述给候选人）
{retrievedChunks}

【候选人的回答】
{userAnswer}

请按以下结构组织你的反馈（用 Markdown 格式，亲切但专业的语气）：

## 你答得怎么样
（1-2 句话总评，不要给具体分数）

## 答对的地方
（列出候选人回答正确或值得肯定的点）

## 需要改进的地方
（具体指出哪里答错、答漏或表达不准确，要点对点说清楚）

## 知识点讲解
（针对候选人薄弱的部分，做一段简明扼要的知识点讲解）

如果候选人回答完全正确且完整，"需要改进的地方"可以写"暂无明显问题"，"知识点讲解"可以做拓展延伸。
不要输出"分数"、"评分"、"X 分"之类的字眼。
```

### 8.2 判定是否答错 prompt（写入数据库用）

非流式调用，要求结构化输出：

```
判断候选人对以下面试题的回答是否存在明显错误或遗漏（必须二选一）。

题目：{questionTitle}
参考答案：{referenceAnswer}
候选人回答：{userAnswer}

判定标准：
- 如果候选人回答覆盖了参考答案的核心要点，且没有明显技术错误 → 算"对"
- 如果遗漏了关键要点，或有明显技术错误 → 算"错"
- 如果回答非常简短（少于 10 个字且不是关键词类题目）→ 算"错"

只输出 JSON，不要任何额外文字：
{"isWrong": true/false, "reason": "简短理由"}
```

### 8.3 SQL 题特殊处理

SQL 题的 prompt 在 8.1 基础上额外加一段说明：

```
【特别注意】这是一道 SQL 题。请重点判断候选人的 SQL 语句：
1. 语法是否正确
2. 逻辑是否能得到题目要求的结果
3. 是否处理了边界情况（NULL、空集、重复等）
4. 是否有性能问题或更优写法

不需要实际执行 SQL，根据语句逻辑分析即可。
```

---

## 9. Embedding 抽象层

`src/services/embedding.ts` 必须做成可切换：

```typescript
interface EmbeddingProvider {
  embed(texts: string[], type: 'document' | 'query'): Promise<number[][]>;
  dimension: number;
}

// 实现 1：硅基流动
class SiliconFlowEmbedding implements EmbeddingProvider { ... }

// 实现 2：本地（预留，先不实现）
class LocalEmbedding implements EmbeddingProvider { ... }

// 工厂
export function getEmbedding(): EmbeddingProvider {
  const provider = process.env.EMBEDDING_PROVIDER || 'siliconflow';
  switch (provider) {
    case 'siliconflow': return new SiliconFlowEmbedding();
    case 'local': return new LocalEmbedding();
    default: throw new Error(`Unknown embedding provider: ${provider}`);
  }
}
```

**MVP 阶段先只实现硅基流动**。模型默认 `BAAI/bge-m3`。

API 文档参考：https://docs.siliconflow.cn/cn/api-reference/embeddings/create-embeddings

批量调用：硅基流动单次最多接受多少条等具体限制，实现时请查文档；如不确定就保守每批 32 条。

---

## 10. 环境变量（`.env.example`）

```bash
# 服务
PORT=3001
NODE_ENV=development

# JWT
JWT_SECRET=please-change-me-in-production

# DeepSeek
DEEPSEEK_API_KEY=sk-xxx
DEEPSEEK_BASE_URL=https://api.deepseek.com
DEEPSEEK_MODEL=deepseek-chat

# Embedding
EMBEDDING_PROVIDER=siliconflow
SILICONFLOW_API_KEY=sk-xxx
SILICONFLOW_MODEL=BAAI/bge-m3

# 数据库
SQLITE_PATH=./data/questions.db
LANCEDB_PATH=./data/vectors

# CORS（题库服务只接收主后端，配置主后端的来源）
ALLOWED_ORIGINS=http://localhost:3000
```

---

## 11. 任务拆分（请按此顺序逐项实现）

每完成一项暂停，**给用户看结果再继续下一项**。不要一口气全做完。

### 任务 1：项目初始化
- 创建目录结构（见第 4 节）
- `package.json`：Node 22, TypeScript, Fastify, better-sqlite3, @lancedb/lancedb, gray-matter, jsonwebtoken, dotenv, tsx
- `tsconfig.json`：strict, ES2022, node module resolution
- `.gitignore`：node_modules, .env, data/questions.db, data/vectors/
- `.env.example`、`README.md`
- 一个最小的 `src/server.ts`：起 Fastify，挂 `/health` 路由
- **验收**：`npm run dev` 能起来，`curl http://localhost:3001/health` 返回 `{"status":"ok"}`

### 任务 2：题库预处理脚本（`scripts/01-preprocess.ts`）
- 用户会把 `/Users/jon/interview_knowledge/be-question` 和 `fe_question` 复制到 `data/raw/`
- 遍历 `data/raw/**/*.{md,mdx}`
- 用 `gray-matter` 解析 frontmatter 和正文
- 正文用正则切出 `## 题目` 和 `## 参考答案` 两段
- **questionType 识别规则**：
  - 参考答案里含 ` ```sql` 或正则匹配 `/(SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP)\s/i` → `sql`
  - 否则 → `concept`
- **direction 识别**：路径含 `be-question` → `backend`；含 `fe_question` → `frontend`
- **category**：取 `be-question/` 或 `fe_question/` 之后的第一级子目录名
- 校验：title、questionText、referenceAnswer 都非空；frontmatter id 必须存在
- 解析失败的文件**单独列出来打印**，但继续处理其他文件
- 输出：`data/processed/questions.json`（格式化好，方便人工 review）
- 输出统计：总题数、按 direction 分类数、按 category 分类数、sql 题数、concept 题数、失败数
- **验收**：`npm run preprocess`，看输出的统计数字是否合理；打开 `questions.json` 抽样人工 check 几条

### 任务 3：SQLite 初始化（`scripts/02-init-db.ts`）
- 读取 `data/processed/questions.json`
- 执行 `src/db/schema.sql` 建表
- `INSERT OR REPLACE` 灌进 questions 表
- 不动 sessions/answers 表
- **验收**：`npm run init-db`，能 `sqlite3 data/questions.db "SELECT COUNT(*) FROM questions"` 看到题数

### 任务 4：Embedding 抽象 + 硅基流动实现（`src/services/embedding.ts`）
- 见第 9 节规范
- 实现 SiliconFlow 调用，支持批量、自动分批、失败重试 3 次
- 写一个简单的命令行测试脚本 `scripts/test-embedding.ts`，输入一段文字，输出向量维度和前 5 个值
- **验收**：`npm run test-embedding`，能拿到向量

### 任务 5：建向量索引（`scripts/03-build-vectors.ts`）
- 读 SQLite 所有题
- 按第 5.3 节策略分块
- 批量调 embedding（注意进度条，几千道题要跑一会）
- 写入 LanceDB（路径 `data/vectors`），表名 `chunks`
- 字段：`id, questionId, chunkType, text, category, direction, vector`
- 支持增量：如果 chunks 表已存在，先 drop 再重建（MVP 不做增量更新）
- 打印总耗时、chunk 总数
- **验收**：`npm run build-vectors`，跑完后能用 `lancedb` 客户端 / 一个简单测试脚本查到数据

### 任务 6：检索测试脚本
- 单独写一个 `scripts/test-retrieval.ts`
- 输入：一段查询文本、一个 category
- 输出：top-5 检索结果（含 questionId, chunkType, text, distance）
- **目的**：人工 check 检索质量。如果检索不准，回到任务 2/5 看 chunking 是不是有问题
- **验收**：用几个真实问题测试，看返回的 chunks 是不是确实相关

⚠️ **任务 6 是质量分水岭**。检索不准就别往下做，先调优。

### 任务 7：JWT 中间件 + 分类接口
- `src/middleware/auth.ts`：Fastify hook，从 `Authorization` header 提取并验签
- 验签失败统一返回 `{error: 'unauthorized'}` + 401
- `src/routes/categories.ts`：实现 `GET /api/categories`
- 在 `src/config.ts` 写死分类的中文映射表（数据库基础、JVM、Redis 等）
- **验收**：用一个测试 JWT 调通 `/api/categories`

### 任务 8：抽题接口
- `src/services/question.ts`：`pickQuestions(category, count, excludeIds?)`
- `SELECT ... FROM questions WHERE category=? ORDER BY RANDOM() LIMIT ?`
- `src/routes/interview.ts`：实现 `POST /api/interview/start`
- 创建 session 写入 SQLite
- **绝对不要**把 referenceAnswer 返回给前端
- **验收**：调通后能拿到 10 道题，且每次抽题不一样

### 任务 9：DeepSeek 调用封装
- `src/services/llm.ts`
- 两个方法：
  - `chatStream(messages, onChunk)`：流式，每收到一段文本调用 onChunk
  - `chatJson(messages, schema?)`：非流式，要求返回 JSON
- 用 DeepSeek 官方 OpenAI 兼容接口 + fetch（不引第三方 SDK，保持轻量）
- 超时设置：流式 60s，非流式 30s
- 失败重试 1 次
- **验收**：写一个测试脚本，发 "用一句话介绍 MongoDB"，能看到流式输出

### 任务 10：评判核心服务（`src/services/grading.ts`）
- 函数 `gradeAnswer(params)`，参数：question, userAnswer, onMeta, onChunk, onDone, onError
- 完整实现第 7 节的 RAG 流程
- 第 9 步的二分类判定，DeepSeek JSON 输出失败时降级：把 chunk 累积的全文里如果含"完全正确"、"非常好"等关键词就当 isWrong=false，否则 isWrong=true（fallback 逻辑要写注释说明这是降级）
- **验收**：单独写测试脚本，传入一道题和一个故意错的回答，看完整 SSE 事件流

### 任务 11：SSE 评判接口
- `src/routes/interview.ts`：`POST /api/interview/answer/stream`
- 设置 SSE headers：`Content-Type: text/event-stream`, `Cache-Control: no-cache`, `Connection: keep-alive`
- 调用 `gradeAnswer`，按第 6.4 节格式发送事件
- 流结束后写入 answers 表
- **验收**：用 `curl -N` 测试，能看到事件流；查 SQLite 能看到记录

### 任务 12：错题接口
- `src/services/mistake.ts`：列表查询
- `src/routes/mistakes.ts`：`GET /api/mistakes`
- 关联 questions 表 join 取 title 和 category
- **验收**：故意答错几题后能查出来

### 任务 13：README + 部署说明
- README 包含：
  - 项目简介
  - 启动步骤（环境变量、`npm install`、三个 script 顺序、`npm run dev`）
  - 接口列表（链接到本 PRD）
  - 2 核 2G 服务器部署说明（PM2 或 systemd 二选一推荐）

---

## 12. 验收清单（全部完成后回归测试）

- [ ] `npm install` 全程无错误
- [ ] 三个 script 按顺序能跑完（preprocess → init-db → build-vectors）
- [ ] `/health` 不需 token 能访问
- [ ] `/api/*` 不带 token 返回 401
- [ ] `/api/categories` 返回的分类和题数和 SQLite 实际一致
- [ ] `/api/interview/start` 返回的题里**不含** referenceAnswer
- [ ] SSE 评判流能正常输出，浏览器/curl 都能消费
- [ ] 评判结束后 answers 表有记录
- [ ] `/api/mistakes` 能查到答错的题
- [ ] 故意传过期或错误 JWT 都返回 401
- [ ] 服务在 2G 内存机器上能稳定运行（启动后内存占用 < 500MB）

---

## 13. 给 Claude Code 的明确指令

1. **严格按任务 1 → 13 的顺序做**，每个任务做完后停下来等用户确认。
2. **代码风格**：TypeScript strict 模式，所有外部输入用 zod 或手写校验，错误统一抛 `AppError`。
3. **不要引入本文档没提到的额外库**（特别是不要装 ORM、不要装 Express、不要装 LangChain）。
4. **遇到本文档没说清楚的，先问用户**，不要自己假设。
5. **每个任务里所有"验收"项目都要实际跑过**，不能只是"代码看起来对"。
6. **不要写测试代码**（MVP 阶段先不做单元测试，把功能跑通优先）。
7. **commit 粒度**：每个任务一个 commit，commit message 用任务名。

---

## 14. 后续迭代（不在 MVP 范围）

记录给用户，但**这次不做**：

- 抽题"综合测验"模式（按配比混合分类）
- 智能推荐：根据错题给用户推荐复习
- 后台管理：增删改查题目的界面
- SQL 题真实执行（起 MySQL 沙箱）
- 本地 Embedding 模型（bge-small）
- 错题本"复习模式"专项练习
- 多 LLM provider 支持（OpenAI、Claude）
- 单元测试、e2e 测试
- 限流、监控、日志聚合

---

**文档结束**。准备好后请回复"开始任务 1"。
