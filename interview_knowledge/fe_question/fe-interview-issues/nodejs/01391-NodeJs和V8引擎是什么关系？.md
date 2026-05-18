---
id: "fe-1391"
title: "NodeJs和V8引擎是什么关系？"
issue_number: 1391
issue_url: "https://github.com/haizlin/fe-interview/issues/1391"
labels: ["NodeJs"]
created_at: "2019-10-18T02:29:47Z"
direction: "frontend"
category: "nodejs"
---

# NodeJs和V8引擎是什么关系？

## 题目原文（来自 Issue #1391）

NodeJs和V8引擎是什么关系？

## 社区答案（3 条评论）

### 答案 1（@gousern，0 👍）

v8 是 Google 开源的 JavaScript 与 WebAssembly 引擎，用于 Google Chrome 与 NodeJS。

https://v8.dev/



---

### 答案 2（@zsasjy，0 👍）

V8引擎是chrome浏览器编译解释执行js的环境，Node移植了V8引擎用来解析执行js代码

---

### 答案 3（@raylhx，0 👍）

Node.js是构建在Chrome V8引擎之上的，执行速度可能是动态语言运行时环境里最快的。

---
