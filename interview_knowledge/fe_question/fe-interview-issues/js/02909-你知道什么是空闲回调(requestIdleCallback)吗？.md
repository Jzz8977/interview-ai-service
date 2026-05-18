---
id: "fe-2909"
title: "你知道什么是空闲回调(requestIdleCallback)吗？"
issue_number: 2909
issue_url: "https://github.com/haizlin/fe-interview/issues/2909"
labels: ["js"]
created_at: "2020-09-14T20:39:40Z"
direction: "frontend"
category: "js"
---

# 你知道什么是空闲回调(requestIdleCallback)吗？

## 题目原文（来自 Issue #2909）

第518天 你知道什么是空闲回调(requestIdleCallback)吗？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@censek，0 👍）

`window.requestIdleCallback()`方法将在浏览器的空闲时段内调用的函数排队。这使开发者能够在主事件循环上执行后台和低优先级工作，而不会影响延迟关键事件，如动画和输入响应。函数一般会按先进先调用的顺序执行，然而，如果回调函数指定了执行超时时间 timeout，则有可能为了在超时前执行函数而打乱执行顺序。

---
