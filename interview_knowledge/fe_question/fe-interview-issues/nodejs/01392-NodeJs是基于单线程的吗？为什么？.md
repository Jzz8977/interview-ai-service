---
id: "fe-1392"
title: "NodeJs是基于单线程的吗？为什么？"
issue_number: 1392
issue_url: "https://github.com/haizlin/fe-interview/issues/1392"
labels: ["NodeJs"]
created_at: "2019-10-18T02:29:51Z"
direction: "frontend"
category: "nodejs"
---

# NodeJs是基于单线程的吗？为什么？

## 题目原文（来自 Issue #1392）

NodeJs是基于单线程的吗？为什么？

## 社区答案（1 条评论）

### 答案 1（@gousern，0 👍）

js 本身就是 single thread，NodeJS 发明者将 Chorme v8 vm 引擎 runtime 加上 async io 使得效能得以突出，所以 NodeJS 的发明者完成 libuv 就离开 NodeJS 了。

---
