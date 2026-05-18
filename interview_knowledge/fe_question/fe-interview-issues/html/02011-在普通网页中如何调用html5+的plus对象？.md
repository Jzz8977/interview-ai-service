---
id: "fe-2011"
title: "在普通网页中如何调用html5+的plus对象？"
issue_number: 2011
issue_url: "https://github.com/haizlin/fe-interview/issues/2011"
labels: ["html"]
created_at: "2020-03-05T20:54:05Z"
direction: "frontend"
category: "html"
---

# 在普通网页中如何调用html5+的plus对象？

## 题目原文（来自 Issue #2011）

第325天 在普通网页中如何调用html5+的plus对象？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@longhui520，0 👍）

- document.addEventListener( "plusready", onPlusReady, false ); onPlusReady 函数中就可以引用plus对象

---
