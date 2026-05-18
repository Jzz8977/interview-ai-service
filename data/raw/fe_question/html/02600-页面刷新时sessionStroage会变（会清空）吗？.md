---
id: "fe-2600"
title: "页面刷新时sessionStroage会变（会清空）吗？"
issue_number: 2600
issue_url: "https://github.com/haizlin/fe-interview/issues/2600"
labels: ["html"]
created_at: "2020-07-04T20:36:14Z"
direction: "frontend"
category: "html"
---

# 页面刷新时sessionStroage会变（会清空）吗？

## 题目原文（来自 Issue #2600）

第446天 页面刷新时sessionStroage会变（会清空）吗？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（3 条评论）

### 答案 1（@alanhe421，0 👍）

不会，session means 会话，reload并不会开启新的会话，除非window关闭，再开启。

---

### 答案 2（@ghost，0 👍）

**不会**

SessionStroage 是数据页面会话级别的, 当你在打开这个页面的时候会被创建, 并且重新加载或恢复页面仍会保持原来的页面会话...

当你在关闭对应浏览器Tab的时候会被清出

---

### 答案 3（@ChenCheng19981014，0 👍）

shit bro

---
