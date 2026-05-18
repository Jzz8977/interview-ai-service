---
id: "fe-2792"
title: "如何取消promise？"
issue_number: 2792
issue_url: "https://github.com/haizlin/fe-interview/issues/2792"
labels: ["js"]
created_at: "2020-08-17T20:39:28Z"
direction: "frontend"
category: "js"
---

# 如何取消promise？

## 题目原文（来自 Issue #2792）

第490天 如何取消promise？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@chipooi，2 👍）

Promise/A+标准规定了：原Promise对象跟新返回的对象状态一致。所以可以通过返回一个始终是pending状态的Promise对象来取消Promise。
Promise.resolve().then(() => {
    console.log(1)
    return new Promise(()=>{})  // 返回“pending”状态的Promise对象
}).then(() => {
    // 后续的函数不会被调用
    console.log(2)
}).catch(err => {
    console.log(err)
}) // 只输出1

---

### 答案 2（@Alex-Li2018，0 👍）

promise的状态一经确定就不能被取消了

---
