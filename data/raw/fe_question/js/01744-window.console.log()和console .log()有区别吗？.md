---
id: "fe-1744"
title: "window.console.log()和console .log()有区别吗？体现在哪里？"
issue_number: 1744
issue_url: "https://github.com/haizlin/fe-interview/issues/1744"
labels: ["js"]
created_at: "2020-01-06T20:39:47Z"
direction: "frontend"
category: "js"
---

# window.console.log()和console .log()有区别吗？体现在哪里？

## 题目原文（来自 Issue #1744）

第266天 window.console.log()和console .log()有区别吗？体现在哪里？
作者：cxwht
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@wheatup，9 👍）

不一样，`window.console.log`只能在浏览器中使用

`console.log`在浏览器、Node等其他环境中都可以使用

---

### 答案 2（@Aoki1999，0 👍）

要看上下文环境吧！一般都是window下的。

---

### 答案 3（@xiaoqiangz，0 👍）

两者在浏览器环境下都是一样的功能，但是在node环境中window.console.log就不可以了，因为它没有window对象。

---
