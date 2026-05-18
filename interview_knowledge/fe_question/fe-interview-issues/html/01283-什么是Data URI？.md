---
id: "fe-1283"
title: "什么是Data URI？"
issue_number: 1283
issue_url: "https://github.com/haizlin/fe-interview/issues/1283"
labels: ["html"]
created_at: "2019-10-01T20:35:06Z"
direction: "frontend"
category: "html"
---

# 什么是Data URI？

## 题目原文（来自 Issue #1283）

第169天 什么是Data URI？

## 社区答案（2 条评论）

### 答案 1（@wwqin，0 👍）

Data URLs，即前缀为 data: 协议的URL，其允许内容创建者向文档中嵌入小文件。
`data:text/html,<script>alert('hi');</script>`
一个会执行 JavaScript alert 的 HTML 文档。

---

### 答案 2（@vkboo，0 👍）

* 概念：把小文件直接嵌入文档的方案
* 格式：data:[<MIME type>][;charset=<charset>][;base64],<encoded data>
* 注意：使用base64的Data URI比直接使用外链的图片，性能会大大降低，所以在比较在乎性能的情况下要谨慎使用

---
