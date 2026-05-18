---
id: "fe-1669"
title: "canvas有哪些可以提升性能的优化方法？"
issue_number: 1669
issue_url: "https://github.com/haizlin/fe-interview/issues/1669"
labels: ["html"]
created_at: "2019-12-19T20:36:27Z"
direction: "frontend"
category: "html"
---

# canvas有哪些可以提升性能的优化方法？

## 题目原文（来自 Issue #1669）

第248天 canvas有哪些可以提升性能的优化方法？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@forever-z-133，0 👍）

一般画下一帧会 clearRect，但当本帧绘制情况很复杂，会造成一定的白屏或黑屏，
所以会有一个临时 canvas 保留上一帧，因为直接 draw 不怎么消耗计算资源，
在发现绘制未完成时，用临时 canvas 显示。

在 ios 中绘制 3d canvas 的时候会有一些奇怪的模糊，后来看别人的源码发现，
如果用 2d canvas 承接 3d canvas 绘制的内容，可以避免这个问题，非常奇妙。

---
