---
id: "fe-1137"
title: "你有用过IE css的expression表达式吗？说说你对它的理解和它有什么作用呢？"
issue_number: 1137
issue_url: "https://github.com/haizlin/fe-interview/issues/1137"
labels: ["css"]
created_at: "2019-08-31T20:42:02Z"
direction: "frontend"
category: "css"
---

# 你有用过IE css的expression表达式吗？说说你对它的理解和它有什么作用呢？

## 题目原文（来自 Issue #1137）

第138天 你有用过IE css的expression表达式吗？说说你对它的理解和它有什么作用呢？

## 社区答案（1 条评论）

### 答案 1（@EragonBubble，0 👍）

没有用过。

---

主要用来解决IE 低版本样式自适应的问题。
比如：`height:expression(this.offsetHeight);`
缺点：性能问题，会重复执行，可达 1000次/秒

---
