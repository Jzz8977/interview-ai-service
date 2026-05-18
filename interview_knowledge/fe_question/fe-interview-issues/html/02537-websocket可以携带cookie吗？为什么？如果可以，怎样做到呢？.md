---
id: "fe-2537"
title: "websocket可以携带cookie吗？为什么？如果可以，怎样做到呢？"
issue_number: 2537
issue_url: "https://github.com/haizlin/fe-interview/issues/2537"
labels: ["html"]
created_at: "2020-06-19T20:36:49Z"
direction: "frontend"
category: "html"
---

# websocket可以携带cookie吗？为什么？如果可以，怎样做到呢？

## 题目原文（来自 Issue #2537）

第431天 websocket可以携带cookie吗？为什么？如果可以，怎样做到呢？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@haha1808656980，0 👍）

websocket 是TCP/IP层的链接,而cookie是应用层HTTP协议的东西,因此不能。除非websocket在浏览器不支持的情况下用的降级方案。

---
