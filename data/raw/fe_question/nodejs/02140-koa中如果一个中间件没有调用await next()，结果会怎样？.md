---
id: "fe-2140"
title: "koa中如果一个中间件没有调用await next()，结果会怎样？"
issue_number: 2140
issue_url: "https://github.com/haizlin/fe-interview/issues/2140"
labels: ["NodeJs"]
created_at: "2020-03-26T02:57:02Z"
direction: "frontend"
category: "nodejs"
---

# koa中如果一个中间件没有调用await next()，结果会怎样？

## 题目原文（来自 Issue #2140）

koa中如果一个中间件没有调用await next()，结果会怎样？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@SYJ-ICE，0 👍）

后面的中间件不会执行

---

### 答案 2（@zsasjy，0 👍）

不会执行后续中间件

---
