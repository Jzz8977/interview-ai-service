---
id: "fe-1498"
title: "平时调试用console.log的输出结果可信吗？为什么？"
issue_number: 1498
issue_url: "https://github.com/haizlin/fe-interview/issues/1498"
labels: ["js"]
created_at: "2019-11-08T20:40:18Z"
direction: "frontend"
category: "js"
---

# 平时调试用console.log的输出结果可信吗？为什么？

## 题目原文（来自 Issue #1498）

第207天 平时调试用console.log的输出结果可信吗？为什么？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@Joachim-M，2 👍）

console.log()打印出来的内容并不是一定百分百可信的内容。一般对于基本类型number、string、boolean、null、undefined的输出是可信的。但对于Object等引用类型来说，则就会出现上述异常打印输出。
不展开对象看时，console.log()是按照代码执行顺序，同步地输出了对象当时的快照。所以我们看到的是预期的值。
展开对象时，它其实是重新去内存中读取对象的属性值，此时对象属性已被更改，所以展开对象后，可能看到的不是预期值了。

---

### 答案 2（@xiaoqiangz，0 👍）

> console.log()打印出来的内容并不是一定百分百可信的内容。一般对于基本类型number、string、boolean、null、undefined的输出是可信的。但对于Object等引用类型来说，则就会出现上述异常打印输出。 不展开对象看时，console.log()是按照代码执行顺序，同步地输出了对象当时的快照。所以我们看到的是预期的值。 展开对象时，它其实是重新去内存中读取对象的属性值，此时对象属性已被更改，所以展开对象后，可能看到的不是预期值了。



---

### 答案 3（@Joachim-M，0 👍）

您好，我是刘魏，您的邮件已收到

---
