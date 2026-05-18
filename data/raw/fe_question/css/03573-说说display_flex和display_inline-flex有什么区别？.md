---
id: "fe-3573"
title: "说说display:flex和display:inline-flex有什么区别？"
issue_number: 3573
issue_url: "https://github.com/haizlin/fe-interview/issues/3573"
labels: ["css"]
created_at: "2021-02-16T20:37:29Z"
direction: "frontend"
category: "css"
---

# 说说display:flex和display:inline-flex有什么区别？

## 题目原文（来自 Issue #3573）

第673天 说说display:flex和display:inline-flex有什么区别？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@overwatch555，0 👍）

flex不会让父级变成行内块元素，只会改变子元素为行内块，inline-flex将父元素与子元素都变成行内块元素并自动换行。

---

### 答案 2（@Zinaaan，0 👍）

display:flex     父容器本身的块属性不会改变，父容器内的子元素变成行内块元素的属性
display:inline-flex     父容器与子元素均改变为行内块元素的属性，并且自动换行

---
