---
id: "fe-2200"
title: "document.domain的作用是什么？它有什么限制？"
issue_number: 2200
issue_url: "https://github.com/haizlin/fe-interview/issues/2200"
labels: ["js"]
created_at: "2020-04-06T21:01:49Z"
direction: "frontend"
category: "js"
---

# document.domain的作用是什么？它有什么限制？

## 题目原文（来自 Issue #2200）

第357天 document.domain的作用是什么？它有什么限制？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@gongxic，0 👍）

1.  document.domain 能够实现部分情况下的跨域访问的问题。
2. 两个域名必须属于同一个基础域名!而且所用的协议，端口都要一致
(端口可以在两个页面都设置domain，将端口重置为null 来实现跨域)

---

### 答案 2（@bozaigao，0 👍）

document.domain可以实现基于同一个基础域名的两个不同域名实现跨域访问。

---
