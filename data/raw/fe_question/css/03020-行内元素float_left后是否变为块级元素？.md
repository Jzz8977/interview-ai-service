---
id: "fe-3020"
title: "行内元素float:left后是否变为块级元素？"
issue_number: 3020
issue_url: "https://github.com/haizlin/fe-interview/issues/3020"
labels: ["css"]
created_at: "2020-10-05T20:37:35Z"
direction: "frontend"
category: "css"
---

# 行内元素float:left后是否变为块级元素？

## 题目原文（来自 Issue #3020）

第539天 行内元素float:left后是否变为块级元素？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@FreesFall，0 👍）

行内元素设置成浮动之后变得更加像是 inline-block
行内块级元素，设置成这个属性的元素会同时拥有行内和块级的特性，最明显的不同是它的默认宽度不是 100%，行内元素默认 100%宽度占据一行
这时候给行内元素设置 padding-top 和 padding-bottom 或者 width、height 都是有效果的

---
