---
id: "fe-1144"
title: "说说你对HTML5的keygen标签的理解，它的作用是什么？"
issue_number: 1144
issue_url: "https://github.com/haizlin/fe-interview/issues/1144"
labels: ["html"]
created_at: "2019-09-02T20:34:11Z"
direction: "frontend"
category: "html"
---

# 说说你对HTML5的keygen标签的理解，它的作用是什么？

## 题目原文（来自 Issue #1144）

第140天 说说你对HTML5的keygen标签的理解，它的作用是什么？

## 社区答案（2 条评论）

### 答案 1（@EmiyaYang，0 👍）

> **Deprecated**: 该特性已经从 Web 标准中删除，虽然一些浏览器目前仍然支持它，但也许会在未来的某个时间停止支持，请尽量不要使用该特性。

`<keygen>`是为了方便生成密钥材料和提交作为 HTML form 的一部分的公钥.这种机制被用于设计基于 Web 的证书管理系统。按照预想，<keygen> 元素将用于 HTML 表单与其他的所需信息一起构造一个证书请求，该处理的结果将是一个带有签名的证书。

---

### 答案 2（@JiangXue93，0 👍）

[MDN](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/keygen)

---
