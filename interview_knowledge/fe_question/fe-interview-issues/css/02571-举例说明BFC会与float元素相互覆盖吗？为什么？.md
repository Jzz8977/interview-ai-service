---
id: "fe-2571"
title: "举例说明BFC会与float元素相互覆盖吗？为什么？"
issue_number: 2571
issue_url: "https://github.com/haizlin/fe-interview/issues/2571"
labels: ["css"]
created_at: "2020-06-27T20:38:41Z"
direction: "frontend"
category: "css"
---

# 举例说明BFC会与float元素相互覆盖吗？为什么？

## 题目原文（来自 Issue #2571）

第439天 举例说明BFC会与float元素相互覆盖吗？为什么？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@zhaofeipeter，0 👍）

BFC的区域不会与float的元素区域重叠
计算BFC的高度时，浮动子元素也参与计算
BFC就是页面上的一个隔离的独立容器，容器里面的子元素不会影响到外面元素，反之亦然

---

### 答案 2（@zhangyu-lucy，0 👍）

不会
BFC是一个独立的布局环境，其中的元素布局是不受外界的影响，并且在一个BFC中，块盒与行盒（行盒由一行中所有的内联元素所组成）都会垂直的沿着其父元素的边框排列。

---
