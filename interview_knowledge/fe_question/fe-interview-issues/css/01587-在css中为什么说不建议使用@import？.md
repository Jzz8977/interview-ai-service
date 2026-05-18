---
id: "fe-1587"
title: "在css中为什么说不建议使用@import？"
issue_number: 1587
issue_url: "https://github.com/haizlin/fe-interview/issues/1587"
labels: ["css"]
created_at: "2019-11-30T20:37:52Z"
direction: "frontend"
category: "css"
---

# 在css中为什么说不建议使用@import？

## 题目原文（来自 Issue #1587）

第229天 在css中为什么说不建议使用@import？
#1
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@Pazzilivo，1 👍）

@import 属于 CSS，所以导入语句应写在 CSS 中，要注意的是导入语句应写在样式表的开头，否则无法正确导入外部文件；

@import 是 CSS2.1 才出现的概念，所以如果浏览器版本较低，无法正确导入外部样式文件；

当 HTML 文件被加载时，link 引用的文件会同时被加载，而 @import 引用的文件则会等页面全部下载完毕再被加载；

---

### 答案 2（@d4c-27，0 👍）

只能导入css文件，需要等页面加载完成后才会加载，不兼容ie5以下，不能通过操作dom.改变样式

---
