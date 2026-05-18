---
id: "fe-2382"
title: "你有使用过template标签吗？说说它的用途有哪些？"
issue_number: 2382
issue_url: "https://github.com/haizlin/fe-interview/issues/2382"
labels: ["html"]
created_at: "2020-05-15T20:36:51Z"
direction: "frontend"
category: "html"
---

# 你有使用过template标签吗？说说它的用途有哪些？

## 题目原文（来自 Issue #2382）

第396天 你有使用过template标签吗？说说它的用途有哪些？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@zhaofeipeter，0 👍）

HTML内容模板（&lt;template&gt;）元素是一种用于保存客户端内容机制，该内容在加载页面时不会呈现，但随后可以(原文为 maybe)在运行时使用JavaScript实例化。<br /><br />将模板视为一个可存储在文档中以便后续使用的内容片段。虽然解析器在加载页面时确实会处理&lt;template&gt;元素的内容，但这样做只是为了确保这些内容有效；但元素内容不会被渲染

---
