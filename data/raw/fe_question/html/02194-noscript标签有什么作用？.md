---
id: "fe-2194"
title: "noscript标签有什么作用？"
issue_number: 2194
issue_url: "https://github.com/haizlin/fe-interview/issues/2194"
labels: ["html"]
created_at: "2020-04-05T20:36:24Z"
direction: "frontend"
category: "html"
---

# noscript标签有什么作用？

## 题目原文（来自 Issue #2194）

第356天 noscript标签有什么作用？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@suukii，2 👍）

noscript 标签用于当浏览器不支持 JS 的时候在页面上显示一些提示内容，但是也有一些缺点，比如如果是防火墙而不是浏览器禁用了 JS，非但 JS 执行不了，noscript 的内容也不会显示。

比较好的办法是使用 noscript 作为默认方法，同时提供一个 fallback 方法，即页面上提供一个 `display: block;` 的 div 提示，随后使用 JS 将其设置为 `display: none;`

---

### 答案 2（@rachelcdev，0 👍）

如果浏览器不支持js，noscript会帮助我们显示一些信息

https://stackoverflow.com/questions/2170484/shouldnt-we-use-noscript-element

---
