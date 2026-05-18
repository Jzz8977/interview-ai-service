---
id: "fe-2973"
title: "请说说focus、blur与focusin、focusout的区别是什么？"
issue_number: 2973
issue_url: "https://github.com/haizlin/fe-interview/issues/2973"
labels: ["js"]
created_at: "2020-09-24T20:54:14Z"
direction: "frontend"
category: "js"
---

# 请说说focus、blur与focusin、focusout的区别是什么？

## 题目原文（来自 Issue #2973）

第528天 请说说focus、blur与focusin、focusout的区别是什么？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@FreesFall，1 👍）

focus:当focusable元素获得焦点时，不支持冒泡； 
focusin:和focus一样，只是此事件支持冒泡；
blur:当focusable元素失去焦点时，不支持冒泡； 
focusout:和blur一样，只是此事件支持冒泡；
对于同时支持这4个事件的浏览器，事件执行顺序为focusin > focus > focusout > blur

---
