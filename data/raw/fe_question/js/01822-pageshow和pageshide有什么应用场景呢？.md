---
id: "fe-1822"
title: "pageshow和pageshide有什么应用场景呢？"
issue_number: 1822
issue_url: "https://github.com/haizlin/fe-interview/issues/1822"
labels: ["js"]
created_at: "2020-01-25T20:39:39Z"
direction: "frontend"
category: "js"
---

# pageshow和pageshide有什么应用场景呢？

## 题目原文（来自 Issue #1822）

第285天 pageshow和pageshide有什么应用场景呢？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@zhaofeipeter，0 👍）

当我们需要在浏览器前进或后退时执行某个操作时，可监听pageshow和pagehide事件

---

### 答案 2（@xiaoqiangz，0 👍）

当一条会话历史记录被执行的时候将会触发页面显示 (pageshow) 事件。(这包括了后退/前进按钮操作，同时也会在 onload 事件触发后初始化页面时触发), 当用户单击浏览器的“后退”按钮时，当前页面在显示上一页之前会收到一个pagehide(页面隐藏) 事件。

---
