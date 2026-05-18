---
id: "fe-2304"
title: "callee和caller的区别和作用是什么？"
issue_number: 2304
issue_url: "https://github.com/haizlin/fe-interview/issues/2304"
labels: ["js"]
created_at: "2020-04-27T20:39:04Z"
direction: "frontend"
category: "js"
---

# callee和caller的区别和作用是什么？

## 题目原文（来自 Issue #2304）

第378天 callee和caller的区别和作用是什么？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@chenshiai，7 👍）

arguments.callee 指的是当前函数
Function.caller 指的是调用当前函数的函数
举个例子：
```
function a() {
  console.log(arguments.callee);
  console.log(a.caller); 
}
function b() {
  a();
}
b();
a();
```
控制台输出：
[Function: a]
[Function: b]
[Function: a]
null

作用：可以用在需要函数自调用，或者调用父函数的场景下


---
