---
id: "fe-3492"
title: "如何在不同的端口间共享cookie？"
issue_number: 3492
issue_url: "https://github.com/haizlin/fe-interview/issues/3492"
labels: ["html"]
created_at: "2021-01-27T20:36:28Z"
direction: "frontend"
category: "html"
---

# 如何在不同的端口间共享cookie？

## 题目原文（来自 Issue #3492）

第653天 如何在不同的端口间共享cookie？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@crush2020，0 👍）

根据同源策略，cookie是区分端口的，但是浏览器实现来说，“cookie区分域，而不区分端口，也就是说，同一个ip下的多个端口下的cookie是共享的。

---

### 答案 2（@lanli-shu，0 👍）

根据同源策略，cookie是区分端口的，但是对浏览器来说，cookie是区分区域的，所以在同一ip下的多个端口的cookie是共享的。

---
