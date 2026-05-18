---
id: "fe-2725"
title: "当页面中使用application/xhtml+xml会出现什么问题吗？"
issue_number: 2725
issue_url: "https://github.com/haizlin/fe-interview/issues/2725"
labels: ["html"]
created_at: "2020-08-02T21:10:42Z"
direction: "frontend"
category: "html"
---

# 当页面中使用application/xhtml+xml会出现什么问题吗？

## 题目原文（来自 Issue #2725）

第475天 当页面中使用application/xhtml+xml会出现什么问题吗？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@bailihuiyue，3 👍）

要求比较严格，必须有head、body标签且每个元素必须是关闭的。

一些老的浏览器不支持，实际上，任何最新的浏览器都将支持application/xhtml+xml媒体类型。大多数浏览器也接受以application/xml发送的XHTML文档。

---
