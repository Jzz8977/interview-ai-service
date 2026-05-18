---
id: "fe-196"
title: "如何捕获 setTimeout 异常"
issue_number: 196
issue_url: "https://github.com/haizlin/fe-interview/issues/196"
labels: ["js"]
created_at: "2019-06-05T17:27:18Z"
direction: "frontend"
category: "js"
---

# 如何捕获 setTimeout 异常

## 题目原文（来自 Issue #196）

（无）

## 社区答案（2 条评论）

### 答案 1（@cleverboy32，2 👍）

try catch 是捕获同步异常的。

这里可以用 promise 来捕获，异步错误会触发 reject 函数

---

### 答案 2（@xiaoqiangz，0 👍）

new Promise((resolve, reject) => {
      setTimeout(()=> {
        resolve()
      }, 2000)
    }).catch(err => {
      console.log('异常捕获')
    })

---
