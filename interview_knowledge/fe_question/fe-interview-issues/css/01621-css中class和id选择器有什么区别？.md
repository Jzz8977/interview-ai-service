---
id: "fe-1621"
title: "css中class和id选择器有什么区别？"
issue_number: 1621
issue_url: "https://github.com/haizlin/fe-interview/issues/1621"
labels: ["css"]
created_at: "2019-12-08T20:37:52Z"
direction: "frontend"
category: "css"
---

# css中class和id选择器有什么区别？

## 题目原文（来自 Issue #1621）

第237天 css中class和id选择器有什么区别？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@forever-z-133，1 👍）

id 在部分浏览器的 js 中会直接生成同名变量；
id 的唯一性，获取该 id 的 dom 时，会取同名 id 的前者；
id 层叠权重非常高，1000 个 class 也覆盖不了 id 的样式；
class 可以用空格给同个元素设置多个 class，id 用空格会让 id 失效；
id 可以和链接锚点一起玩耍。

---

### 答案 2（@windy-boy，0 👍）

id具有唯一性，导致样式不能重用，且权重大，容易导致权重问题。不过用id来选择元素的效率比class高。

---
