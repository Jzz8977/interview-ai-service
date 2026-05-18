---
id: "fe-3232"
title: "移动端开发时你了解淘宝的lib-flexible方案吗？它的原理是什么？"
issue_number: 3232
issue_url: "https://github.com/haizlin/fe-interview/issues/3232"
labels: ["css"]
created_at: "2020-11-25T20:38:37Z"
direction: "frontend"
category: "css"
---

# 移动端开发时你了解淘宝的lib-flexible方案吗？它的原理是什么？

## 题目原文（来自 Issue #3232）

第590天 移动端开发时你了解淘宝的lib-flexible方案吗？它的原理是什么？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@AceLynn，0 👍）

不知道有没有记错，大致的原理类似设定一个基准宽度比如750px，设定html根标签字体大小；根据目标设备的宽度与基准宽度的比例，修正html的字体大小；其他需要等比缩放的元素属性采用rem来基于html字体自动适配。

---
