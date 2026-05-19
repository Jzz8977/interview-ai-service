# 题库 AI 服务

面向程序员面试练习产品的**独立题库 AI 服务**：按分类抽题 + LLM 流式评判答案。
独立部署，HTTP 给主后端调用，**不直接面向前端**（SSE 由主后端透传）。

> 完整产品/技术需求见 [`interview-ai-service-prd.md`](./interview-ai-service-prd.md)。

## 技术栈

- Node.js 22 + TypeScript（strict, ESM）
- Fastify 5（HTTP）
- better-sqlite3（题目元数据 / 会话 / 错题）
- @lancedb/lancedb（向量检索，嵌入式零运维）
- DeepSeek-Chat（评判）+ 硅基流动 `BAAI/bge-m3`（Embedding）
- 无 ORM / 无 Express / 无 LangChain（保持轻量）

## 目录结构

```
src/        服务代码（routes / services / middleware / db / utils）
scripts/    预处理与构建脚本 + 各冒烟测试
data/raw/   原始题库（git 管理）
data/processed/questions.json   预处理产物（git 管理）
data/questions.db               SQLite（.gitignore，由脚本重建）
data/vectors/                   LanceDB（.gitignore，由脚本重建）
```

## 环境变量

复制 `.env.example` 为 `.env` 并填写：

| 变量 | 说明 |
|---|---|
| `PORT` | 服务端口，默认 3001 |
| `JWT_SECRET` | JWT 验签密钥（HS256），**生产必须改** |
| `DEEPSEEK_API_KEY` / `DEEPSEEK_BASE_URL` / `DEEPSEEK_MODEL` | DeepSeek 评判 |
| `SILICONFLOW_API_KEY` / `SILICONFLOW_MODEL` | 硅基流动 Embedding |
| `EMBEDDING_PROVIDER` | `siliconflow`（MVP 仅此） |
| `SQLITE_PATH` / `LANCEDB_PATH` | 数据文件路径 |
| `ALLOWED_ORIGINS` | 允许来源（主后端） |

## 启动步骤

```bash
npm install
cp .env.example .env          # 填写 JWT_SECRET / DEEPSEEK_API_KEY / SILICONFLOW_API_KEY

# 数据准备：必须按顺序执行（每步可重复跑）
npm run preprocess            # data/raw → data/processed/questions.json
npm run init-db               # questions.json → SQLite
npm run build-vectors         # 分块 + Embedding → LanceDB（调云端 API，耗时数分钟）

npm run dev                   # 开发模式（tsx watch）
# 或生产： npm start
curl http://localhost:3001/health
```

冒烟测试脚本：`npm run test-embedding` / `test-retrieval -- "查询" <category>` / `test-llm` / `test-grading`。

## 接口

除 `/health` 外所有接口需 `Authorization: Bearer <jwt>`（HS256，payload 含 `userId`）。
接口契约详见 [PRD 第 6 节](./interview-ai-service-prd.md#6-api-接口规范)。

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/health` | 健康检查（免认证） |
| GET | `/api/categories` | 分类列表 + 题数 |
| POST | `/api/interview/start` | 抽题，建 session |
| POST | `/api/interview/answer/stream` | 提交答案，**SSE 流式评判** |
| GET | `/api/mistakes` | 当前用户错题列表 |

## 2 核 2G 服务器部署（PM2 推荐）

向量索引内存敏感，2G 机器建议**离线构建好 `data/processed` 与 `data/vectors`**（或在本地构建后随代码部署），线上只跑服务。

```bash
# 1. 拉代码、装依赖（含 better-sqlite3/lancedb 原生编译）
npm ci

# 2. 准备数据（首次或题库更新时）
npm run preprocess && npm run init-db && npm run build-vectors

# 3. 用 PM2 常驻
npm i -g pm2
pm2 start "npm start" --name interview-ai --max-memory-restart 500M
pm2 save && pm2 startup     # 开机自启
pm2 logs interview-ai       # 看日志
```

- `--max-memory-restart 500M`：超 500MB 自动重启（验收要求启动占用 < 500MB）。
- 服务**不暴露公网**，仅主后端内网调用；`JWT_SECRET` 与主后端约定一致。
- 题库更新流程：改 `data/raw` → 重跑三脚本 → `pm2 restart interview-ai`。

## 后续迭代（不在 MVP）

综合测验模式、智能推荐、题目后台、SQL 真实执行、本地 Embedding、错题复习模式、
多 LLM provider、单测/e2e、限流监控——见 PRD 第 14 节。
