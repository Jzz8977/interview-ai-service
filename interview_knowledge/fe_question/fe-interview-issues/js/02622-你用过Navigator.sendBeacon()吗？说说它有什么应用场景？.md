---
id: "fe-2622"
title: "你用过Navigator.sendBeacon()吗？说说它有什么应用场景？"
issue_number: 2622
issue_url: "https://github.com/haizlin/fe-interview/issues/2622"
labels: ["js"]
created_at: "2020-07-09T20:39:55Z"
direction: "frontend"
category: "js"
---

# 你用过Navigator.sendBeacon()吗？说说它有什么应用场景？

## 题目原文（来自 Issue #2622）

第451天 你用过Navigator.sendBeacon()吗？说说它有什么应用场景？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@zhaofeipeter，0 👍）

这个方法主要用于满足统计和诊断代码的需要，这些代码通常尝试在卸载（unload）文档之前向web服务器发送数据。
https://developer.mozilla.org/zh-CN/docs/Web/API/Navigator/sendBeacon

---
