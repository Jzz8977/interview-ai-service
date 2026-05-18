---
id: "fe-2592"
title: "js中的undefined和 ReferenceError: xxx is not defined 有什么区别？"
issue_number: 2592
issue_url: "https://github.com/haizlin/fe-interview/issues/2592"
labels: ["js"]
created_at: "2020-07-02T20:39:48Z"
direction: "frontend"
category: "js"
---

# js中的undefined和 ReferenceError: xxx is not defined 有什么区别？

## 题目原文（来自 Issue #2592）

第444天 js中的undefined和 ReferenceError: xxx is not defined 有什么区别？
作者：wjbgis
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（4 条评论）

### 答案 1（@zhaofeipeter，4 👍）

undefined是变量已声明，但未赋值
ReferenceError: xxx is not defined 是xxx未声明，使用了不存在的变量

---

### 答案 2（@longhui520，0 👍）

  - `undefined`是变量申明未赋值的初始值
 - `ReferenceError: xxx is not defined`是为声明变量的报错信息

---

### 答案 3（@alanhe421，0 👍）

ReferenceError: xxx is not defined 是报错信息，假如没有对应的异常捕捉，JS会停止执行。但undefined是合法的一种值

---

### 答案 4（@liumuto，0 👍）

显示undefined表示变量已经声明，但是没有赋值；
ReferenceError字面意思为引用错误，这表示直接引用了未声明的变量，所以出现这个错误。

---
