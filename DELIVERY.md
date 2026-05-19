# 题库 AI 服务 — 交付说明文档

> 本文档说明已完成的工作内容、项目目录结构、数据流与运行方式。
> 需求来源：[`interview-ai-service-prd.md`](./interview-ai-service-prd.md)（唯一真实来源）。

---

## 1. 总体完成情况

按 PRD「任务拆分」严格逐项实现并验收，**13 个任务全部完成**，PRD 第 12 节回归验收清单全过。

| 任务 | 内容 | 产物 |
|---|---|---|
| 1 | 项目初始化 | 脚手架、Fastify + `/health` |
| 2 | 题库预处理 | `scripts/01-preprocess.ts` → 2823 题 |
| 3 | SQLite 初始化 | `schema.sql` + `02-init-db.ts` |
| 4 | Embedding 抽象 | `services/embedding.ts`（硅基流动 bge-m3） |
| 5 | 建向量索引 | `03-build-vectors.ts` → 31680 chunk |
| 6 | 检索测试 | `test-retrieval.ts`（质量分水岭通过） |
| 7 | JWT + 分类接口 | `middleware/auth.ts` + `/api/categories` |
| 8 | 抽题接口 | `POST /api/interview/start` |
| 9 | DeepSeek 封装 | `services/llm.ts`（流式 + JSON） |
| 10 | 评判核心 | `services/grading.ts` + `retrieval.ts` |
| 11 | SSE 评判接口 | `POST /api/interview/answer/stream` |
| 12 | 错题接口 | `GET /api/mistakes` |
| 13 | README + 部署 | `README.md` |

**关键数据规模**：题库 2823 题（后端 885 / 前端 1938），向量索引 31680 chunk，启动内存约 69MB（< 500MB 要求）。

**实现约束遵守**：TypeScript strict；未引入 PRD 外的库（无 ORM / Express / LangChain）；未写单元测试（按 PRD 指令 #6，MVP 优先跑通）；所有外部输入用 zod 校验；错误统一 `AppError`。

**交付后变更**：应用户要求**移除 JWT 验签**（Task 7 的 `middleware/auth.ts` 已删除，`jsonwebtoken` 依赖与 `JWT_SECRET` 已清理）。鉴权改由主后端负责，`userId` 由主后端在请求中显式传入。详见 [API.md](./API.md)。

---

## 2. 项目目录结构

```
node_rag/
├── package.json                  依赖与脚本（dev/start/preprocess/init-db/build-vectors/test-*）
├── tsconfig.json                 TS strict, ES2022, ESM
├── .env.example                  环境变量模板
├── .gitignore                    忽略 node_modules / .env / *.db / data/vectors
├── README.md                     使用与部署说明
├── DELIVERY.md                   本文档
├── interview-ai-service-prd.md   原始需求（唯一真实来源）
│
├── scripts/                      命令行脚本（一次性 / 测试用）
│   ├── 01-preprocess.ts          原始题库 md/mdx → data/processed/questions.json
│   ├── 02-init-db.ts             questions.json → SQLite questions 表
│   ├── 03-build-vectors.ts       分块 + Embedding → LanceDB chunks 表
│   ├── test-embedding.ts         Embedding 冒烟测试
│   ├── test-retrieval.ts         检索质量人工核对（query + category）
│   ├── test-llm.ts               DeepSeek 流式/JSON 冒烟测试
│   └── test-grading.ts           评判完整事件流冒烟测试
│
├── src/
│   ├── server.ts                 Fastify 入口（已移除 JWT hook）
│   ├── config.ts                 环境变量 + 分类中文映射表
│   ├── types.ts                  全局类型（Question / VectorChunk 等）
│   │
│   ├── routes/                   HTTP 路由（薄层，只做参数校验与编排）
│   │   ├── health.ts             GET /health（免认证）
│   │   ├── categories.ts         GET /api/categories
│   │   ├── interview.ts          POST /api/interview/start + /answer/stream(SSE)
│   │   └── mistakes.ts           GET /api/mistakes
│   │
│   ├── services/                 业务逻辑
│   │   ├── embedding.ts          Embedding 抽象层 + 硅基流动实现 + 本地预留
│   │   ├── llm.ts                DeepSeek 封装：chatStream / chatJson
│   │   ├── retrieval.ts          RAG 检索（同 category、排除本题、top-5、聚合 top-3）
│   │   ├── grading.ts            评判核心：prompt 模板 + 流式 + 二分类 + 降级
│   │   ├── question.ts           抽题 / 会话 / 答题记录 / 分类列表
│   │   └── mistake.ts            错题查询（answers join questions）
│   │
│   ├── db/
│   │   ├── sqlite.ts             better-sqlite3 封装（WAL，懒初始化建表）
│   │   ├── lancedb.ts            LanceDB 连接封装
│   │   └── schema.sql            建表语句（questions / sessions / answers）
│   │
│   └── utils/
│       ├── errors.ts             AppError（statusCode + code）
│       └── logger.ts             极简日志
│
└── data/
    ├── raw/                      原始题库（git 管理）
    │   ├── be-question/          后端 16 分类，885 个 .mdx
    │   └── fe_question/          前端 5 分类(ECMAScript/css/html/js/nodejs)，.md
    ├── processed/
    │   └── questions.json        统一格式 2823 题（git 管理，可人工 review）
    ├── questions.db              SQLite（.gitignore，由脚本重建）
    └── vectors/                  LanceDB chunks 表（.gitignore，由脚本重建）
```

### 分层职责

- **routes**：只做请求/响应与参数校验（zod），不写业务逻辑。
- **services**：纯业务逻辑，可被脚本和路由复用（如 `question.ts` 同时服务抽题接口与会话校验）。
- **db**：数据访问封装，集中管理连接与 schema。
- **scripts**：离线/运维脚本，复用 `src/services` 与 `src/db`，不在服务进程内运行。

---

## 3. 数据流

### 3.1 离线准备（三脚本，按序执行，均可重复跑）

```
data/raw/**/*.{md,mdx}
   │  npm run preprocess   (01-preprocess.ts，gray-matter 解析 + 分段 + 校验)
   ▼
data/processed/questions.json   (2823 题统一格式)
   │  npm run init-db      (02-init-db.ts，INSERT OR REPLACE)
   ▼
SQLite questions 表
   │  npm run build-vectors (03-build-vectors.ts，分块 + 硅基流动 Embedding)
   ▼
LanceDB chunks 表   (31680 chunk：title/question/answer 三类)
```

**前端题特殊处理**（已与用户确认「两者都做但前端答案弱」）：
fe-interview-issues 无标准参考答案，将题目原文作 `questionText`，所有社区答案原样拼接作 `referenceAnswer`；203 个 0 评论文件按 PRD「referenceAnswer 非空」规则跳过并单独列出。

### 3.2 在线评判（RAG 流程，PRD 第 7 节）

```
用户答案
  → 取 referenceAnswer（SQLite）
  → embed「题目标题 + 用户回答」
  → LanceDB 检索：同 category，JS 层排除本题，top-5 chunk
  → 聚合去重 → top-3 relatedQuestionIds
  → 构造评判 prompt（SQL 题追加 SQL 专项说明）
  → DeepSeek 流式 → SSE chunk 转发
  → 流结束再非流式调 DeepSeek 做"是否答错"二分类（失败则关键词降级）
  → 写 answers 表 → 发 done 事件
```

> 注：LanceDB 对含中文字符串的 `!=` 过滤不可靠，故"排除当前题"改在 JS 层做，功能与 PRD 等价。

---

## 4. 数据模型（SQLite）

| 表 | 用途 | 关键字段 |
|---|---|---|
| `questions` | 题库元数据 | id, title, direction, category, question_type, difficulty, tags, question_text, reference_answer |
| `sessions` | 一次抽题会话 | id(uuid), user_id, category, question_ids(JSON) |
| `answers` | 每次答题记录 | session_id, user_id, question_id, user_answer, is_wrong, feedback, related_question_ids |

错题本不单独建表：`SELECT * FROM answers WHERE user_id=? AND is_wrong=1`。

向量库（LanceDB `chunks` 表）：`id, questionId, chunkType, text, category, direction, vector(1024)`。

---

## 5. API 一览

| 方法 | 路径 | userId 来源 | 说明 |
|---|---|---|---|
| GET | `/health` | — | `{status, version}` |
| GET | `/api/categories` | — | 按 direction 分组的分类 + 中文名 + count |
| POST | `/api/interview/start` | body | 抽题建 session，**响应不含 referenceAnswer** |
| POST | `/api/interview/answer/stream` | body | SSE 流式评判（meta/chunk/done/error） |
| GET | `/api/mistakes` | query | 错题列表，支持 category/limit/offset |

**已移除 JWT 验签**（应用户要求）：鉴权由主后端负责，`userId` 由主后端在请求中传入。
完整请求/响应契约见 [API.md](./API.md)。

---

## 6. 运行方式

```bash
npm install
cp .env.example .env        # 填 DEEPSEEK_API_KEY / SILICONFLOW_API_KEY

npm run preprocess          # 1. 题库 → questions.json
npm run init-db             # 2. → SQLite
npm run build-vectors       # 3. → LanceDB（调云端 Embedding，耗时数分钟）

npm run dev                 # 开发（tsx watch）  或  npm start（生产）
curl http://localhost:3001/health
```

部署（2 核 2G，PM2）见 [README.md](./README.md#2-核-2g-服务器部署pm2-推荐)。

---

## 7. 后续迭代（不在本次 MVP）

综合测验模式、智能推荐、题目后台、SQL 真实执行、本地 Embedding 模型、
错题复习模式、多 LLM provider、单测/e2e、限流监控 —— 详见 PRD 第 14 节。
