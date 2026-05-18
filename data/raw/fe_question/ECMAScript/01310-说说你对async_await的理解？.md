---
id: "fe-1310"
title: "说说你对async/await的理解？"
issue_number: 1310
issue_url: "https://github.com/haizlin/fe-interview/issues/1310"
labels: ["ECMAScript"]
created_at: "2019-10-05T04:10:05Z"
direction: "frontend"
category: "ECMAScript"
---

# 说说你对async/await的理解？

## 题目原文（来自 Issue #1310）

说说你对async/await的理解？

## 社区答案（5 条评论）

### 答案 1（@zhaofeipeter，0 👍）

对generator生成器函数的改造，* 用async代替，yeild用await代替，使其更语义化，并且自动执行next方法
结合promise，采用同步代码的形式写异步代码，更优雅地解决回调地狱问题

---

### 答案 2（@haoxuejun，0 👍）

async函数返回的是一个promise对象，它可以用then方法添加回调函数。
当函数执行的时候一旦遇到await就会阻塞后面的代码，等待promise的resolve() 作为await的返回结果。

---

### 答案 3（@yxllovewq，0 👍）

async声明的函数会返回Promise
await只能在async函数内部使用，await会等待后面的Promise状态变为成功时返回resolve的参数，如果状态变为失败，会抛出异常。在等待结果的时候，会将执行权抛出，直到结果确定后，重新获取执行权，继续执行下一行代码，实现了异步函数的同步代码。

---

### 答案 4（@yuan-xb，0 👍）

基本结构是这样的
async function test(){
  await ...
}

await后面可以是返回值或Promise对象，如果是Promise对象的话就需要等Promise完成之后才可以进行下面的操作。如果是值就不用等。

---

### 答案 5（@Cai-zhiji，0 👍）

# async/await
async/await 是 ES2017（ES8）引入的一种用于处理异步操作的语法糖，它基于 Promise 对象提供了一种更直观、更易读的方式来编写异步代码。

# 特点
## Async函数
通过在函数声明前加上 async 关键字，将函数标记为异步函数。异步函数在执行时会返回一个 Promise 对象。
## await表达式
在异步函数内部，可以使用 await 关键字来暂停异步函数的执行，等待一个 Promise 对象的解析结果。await 表达式会阻塞后续代码的执行，直到 Promise 对象被解析或拒绝。
## 处理Promise对象
通过使用 await 关键字，可以以同步的方式处理 Promise 对象，而不需要嵌套的回调函数或使用 .then() 方法。await 表达式返回 Promise 对象的解析值。

# 优点
## 可读性更好
async/await 语法以同步的方式编写异步代码，使得代码更易读、理解和维护，避免了回调地狱（callback hell）的问题
## 错误处理更方便
使用 try-catch 块可以方便地捕获和处理异步操作中的错误，使得错误处理更加简洁和可控。
## 顺序化的异步操作
使用 await 关键字可以按顺序执行异步操作，避免了回调函数中的嵌套和复杂的控制流程。

# 使用场景
## 异步操作
用于处理异步操作，如网络请求、文件读写等，使得异步代码的编写和理解更加直观和简洁。
## 错误处理
通过使用 try-catch 块，可以方便地捕获和处理异步操作中的错误，提高代码的容错性。
## 顺序化操作
可以按照顺序执行多个异步操作，避免回调函数中的嵌套，使得代码逻辑更加清晰和可读。

---
