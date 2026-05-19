# 题库 AI 服务 — 讲解提纲 + 演示命令清单

> 用途：对内/对外讲解本项目。建议 10–15 分钟。
> 顺序：是什么 → 怎么搭 → 怎么跑 → 为什么这么选 → 现场演示 → 答疑。

---

## 0. 一句话定位（开场 30 秒）

> "这是一个**独立的题库 AI 服务**，给已有的面试练习产品做两件事：按分类**随机抽真实题目**，
> 用大模型**流式评判**用户答案——指出错在哪、讲知识点、推荐相似题。它不直接面向前端，由主后端调用。"

记忆词：**独立服务、真实题库、流式评判**。

---

## 1. 整体架构（2 分钟）

```
前端 ──▶ 主后端 ──▶ 题库 AI 服务（本项目）
                       ├─ SQLite     题目 / 会话 / 答题记录
                       ├─ LanceDB    向量库（语义检索）
                       ├─ 硅基流动    Embedding (bge-m3, 1024 维)
                       └─ DeepSeek   流式评判 LLM
```

三个存储各管什么（**最常被追问，务必讲清**）：

| 存储 | 角色 | 抽题用？ | 评判用？ |
|---|---|---|---|
| SQLite `questions` | 2823 道真实题目的"事实来源" | ✅ | ✅ 取参考答案 |
| LanceDB | 31680 个文本块的向量 | ❌ | ✅ 检索相关题 |
| DeepSeek LLM | 只写评语 | ❌ | ✅ 生成反馈 |

> 关键结论：**题目 100% 来自真实题库，不生成、不从向量库取；LLM 只负责写评语。**

---

## 2. 数据怎么进来的（2 分钟）

离线三步管线，可重复跑，与代码一起 git 管理：

```
data/raw 原始 md/mdx
  → preprocess     解析 + 清洗 → questions.json (2823 题)
  → init-db        灌进 SQLite
  → build-vectors  语义分块 + Embedding → LanceDB (31680 chunk)
```

亮点话术：
- 后端 885 题格式规范；前端数据源差（社区问答、200+ 无答案）→ 做了**降级适配**，体现脏数据工程处理。
- 分块**按语义**（title / 题目 / 参考答案），>500 字才按段落切，**不**粗暴按字数切，保证检索质量。

---

## 3. 两条核心请求流（4 分钟，重点）

**抽题** `POST /interview/start`
> 一句 SQL：`WHERE category=? ORDER BY RANDOM() LIMIT 10`，取真实题、建会话，
> **绝不返回参考答案**防泄题。

**评判** `POST /interview/answer/stream`（技术含量最高）
> RAG 流程：① "标题+用户答案" 做 embedding → ② LanceDB 同分类检索 top-5 块 →
> ③ 聚合 top-3 推荐题 → ④ 拼进评判 prompt → ⑤ DeepSeek **流式** SSE 输出 →
> ⑥ 流结束**再单独调一次**做对/错二分类写库。

两个加分的设计决策：
- **为何二分类分两次调用**：流式文本与结构化 JSON 混在一起难解析，分开虽多花点钱但简单可靠（MVP 工程权衡）。
- **降级兜底**：JSON 判定失败时用关键词启发式，保证服务不挂。

---

## 4. 现场演示命令清单

> 先准备：依赖已装、`.env` 已填 `DEEPSEEK_API_KEY` / `SILICONFLOW_API_KEY`、三脚本已跑过。
> 已移除 JWT：无需 token，`userId` 由请求传入。下面用端口 3002（按实际 `PORT` 调整）。

### 0) 启动服务（单独开一个终端）

```bash
PORT=3002 npm start
# 或开发模式： PORT=3002 npm run dev
```

设个变量方便后续：

```bash
BASE=http://localhost:3002
```

### 1) 健康检查 —— "服务起来了"

```bash
curl -s $BASE/health
# {"status":"ok","version":"0.1.0"}
```

### 2) 看真实分类与题数 —— "题库是真实的，2823 题"

```bash
curl -s $BASE/api/categories | python3 -m json.tool
```

讲点：分类来自目录、中文名是写死映射、count 与库一致。

### 3) 抽题 —— "随机取真实题，且不含参考答案"

```bash
curl -s -X POST $BASE/api/interview/start \
  -H 'Content-Type: application/json' \
  -d '{"userId":"demo","category":"redis","count":3}' | python3 -m json.tool
```

讲点：**当场指出响应里没有 `referenceAnswer`**；再调一次展示抽到的题不一样（随机）。

> 记下返回的 `sessionId` 和某个 `questions[].id`，下一步要用。

### 4) 流式评判 —— "最有冲击力，文字一段段蹦出来"

把上一步的 sessionId / questionId 填进去，**故意答错**：

```bash
curl -N -X POST $BASE/api/interview/answer/stream \
  -H 'Content-Type: application/json' \
  -d '{
    "userId":"demo",
    "sessionId":"上一步的sessionId",
    "questionId":"上一步的questionId",
    "userAnswer":"redis就是个缓存吧，不太确定"
  }'
```

讲点：观察事件顺序 `meta`（检索到 N 条）→ 多个 `chunk`（逐字反馈）→ `done`（是否答错 + 推荐题）。强调 **SSE 流式 = 体验核心**，像 ChatGPT。

### 5) 错题本 —— "答错的被记下来了"

```bash
curl -s "$BASE/api/mistakes?userId=demo" | python3 -m json.tool
```

讲点：错题不单独建表，就是 `answers WHERE is_wrong=1` join 题目；支持 category/limit/offset；**用户隔离**（换个 userId 查不到）。

### 6) 全链路可观测 —— "日志能还原每一次问答"

切到服务终端，展示这几条日志：

```
INFO  开始面试      用户是谁 / 分类 / sessionId
INFO  收到答题      用户 / 问题 / 答案
INFO  向量检索-查询  查询向量库的文本
INFO  向量检索-命中  命中的 5 个 chunk + distance
INFO  评判完成      是否答错 / 推荐题
```

### 7)（可选）检索质量自证

```bash
npm run test-retrieval -- "什么是闭包" js 5
```

讲点：同分类语义检索精准；冷门小分类（如 ECMAScript 仅 20 题）是数据覆盖问题，非检索问题。

---

## 5. 技术选型的"为什么"（2 分钟，必被问）

| 选择 | 理由 |
|---|---|
| LanceDB（非 Milvus/PG） | 2核2G 轻量机，要嵌入式、零运维 |
| SQLite + better-sqlite3 | 单服务、读多写少，同步 API 简单快 |
| Embedding 抽象层 | 开发用云 API，上线可无缝换本地模型 |
| 不引 LangChain / ORM | 资源敏感 + 流程简单，保持轻量可控 |
| 移除 JWT | 按需求方要求，鉴权交主后端；**前提：必须内网隔离，userId 不可由前端穿透** |
| 评判二次调用 | 流式文本与 JSON 分离，简单可靠（MVP 权衡） |

---

## 6. 边界与后续（1 分钟，诚实加分）

- 未做单元测试（MVP 优先跑通）、未做限流/监控
- 前端题质量弱（数据源问题，非系统问题）
- SQL 题让 LLM 看代码判断，不真跑 SQL
- 后续可做：综合测验模式、智能复习推荐、本地 Embedding、错题复习模式

---

## 7. 一页纸记忆点（结尾收口）

> **题库真实不生成** ｜ **向量库只为评判找相关题** ｜ **SSE 流式是体验核心** ｜
> **RAG + 双调用 + 降级是评判的工程权衡** ｜ **轻量栈是 2核2G 约束下的选型**

---

## 附：可能被问到的硬问题

| 问题 | 回答要点 |
|---|---|
| 随机题是生成的吗？ | 不是，`ORDER BY RANDOM()` 从真实题库取，LLM 不参与选题/造题 |
| 向量库存的啥？ | 题目分块的 embedding，仅评判时检索相关题，不存"答案库" |
| 不显示分数为什么？ | 需求方决定：只给"错在哪+讲解+推荐"，降低应试焦虑 |
| LLM 判错不准怎么办？ | 有参考答案对比 + RAG 背景；JSON 失败有关键词降级兜底 |
| 删了鉴权安全吗？ | 服务仅内网、仅主后端可达；userId 由主后端按已验证登录态填充 |
| 2核2G 扛得住？ | 启动 ~69MB；向量索引离线构建；瓶颈在外部 API 不在本机 |
