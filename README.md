# 题库 AI 服务

面向程序员面试练习产品的**独立题库 AI 服务**：按分类抽题 + LLM 流式评判答案。
独立部署，HTTP 给主后端调用，不直接面向前端。

> 详细产品/技术需求见 [`interview-ai-service-prd.md`](./interview-ai-service-prd.md)。

## 技术栈

- Node.js 22 + TypeScript（strict）
- Fastify（HTTP）
- better-sqlite3（题目元数据 / 会话 / 错题）
- @lancedb/lancedb（向量检索）
- DeepSeek-Chat（评判）+ 硅基流动 Embedding

## 快速开始

```bash
npm install
cp .env.example .env   # 按需填写 key
npm run dev            # 启动开发服务器
curl http://localhost:3001/health
```

完整启动步骤（预处理 → 建库 → 建向量索引）与部署说明见 Task 13（开发完成后补全）。

## 状态

开发中，按 PRD「任务拆分」逐项实现。
