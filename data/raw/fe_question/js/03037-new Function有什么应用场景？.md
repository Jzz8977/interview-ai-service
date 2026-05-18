---
id: "fe-3037"
title: "new Function有什么应用场景？"
issue_number: 3037
issue_url: "https://github.com/haizlin/fe-interview/issues/3037"
labels: ["js"]
created_at: "2020-10-09T20:39:23Z"
direction: "frontend"
category: "js"
---

# new Function有什么应用场景？

## 题目原文（来自 Issue #3037）

第543天 new Function有什么应用场景？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@fwt-1025，0 👍）

将任意字符串转换为函数。比如从服务端拿回来一段函数语句（字符串），需要转为函数执行，就可以用new Function()
let str = "服务端返回的语句"
new Function(str)

---
