---
id: "fe-2487"
title: "当display:flex遇到white-space nowrap会对布局有什么样的影响？如何解决？"
issue_number: 2487
issue_url: "https://github.com/haizlin/fe-interview/issues/2487"
labels: ["css"]
created_at: "2020-06-07T20:37:41Z"
direction: "frontend"
category: "css"
---

# 当display:flex遇到white-space nowrap会对布局有什么样的影响？如何解决？

## 题目原文（来自 Issue #2487）

第419天 当display:flex遇到white-space nowrap会对布局有什么样的影响？如何解决？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@d4c-27，0 👍）

内部元素超出父元素范围（可能存在其他情况）
解决方法：给 子盒子设置最小宽度为 0

---
