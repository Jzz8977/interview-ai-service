---
id: "fe-3383"
title: "在非函数内写return语句，会有什么问题？"
issue_number: 3383
issue_url: "https://github.com/haizlin/fe-interview/issues/3383"
labels: ["js"]
created_at: "2021-01-01T20:40:39Z"
direction: "frontend"
category: "js"
---

# 在非函数内写return语句，会有什么问题？

## 题目原文（来自 Issue #3383）

第627天 在非函数内写return语句，会有什么问题？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@867300915，0 👍）

return是终止函数并返回函数最终的执行结果。非函数代码执行会报错

---

### 答案 2（@Cristal2016，0 👍）

执行到该行代码会报语法错误
`Uncaught SyntaxError: Illegal return statement`

---
