---
id: "fe-1390"
title: "你知道NodeJs是如何工作的吗？"
issue_number: 1390
issue_url: "https://github.com/haizlin/fe-interview/issues/1390"
labels: ["NodeJs"]
created_at: "2019-10-18T02:29:43Z"
direction: "frontend"
category: "nodejs"
---

# 你知道NodeJs是如何工作的吗？

## 题目原文（来自 Issue #1390）

你知道NodeJs是如何工作的吗？

## 社区答案（1 条评论）

### 答案 1（@zsasjy，0 👍）

node的工作原理： node使用chrom的V8引擎来解释编译JS语言，将编译后的代码传递给libuv，在libuv中进行区别是调用linux的libev/libio还是window的IOCP实现具体操作
node中事件环工作原理：node执行JS栈中的代码，发现宏任务将其放到对应的宏任务队列，微任务放到微任务队列。将JS栈中的代码执行完毕后，清空微任务队列，进入事件环，取出第一个宏任务进入JS执行栈执行。完毕后，清空微任务对列，进入宏任务取下一个，形成事件环
注意：process.nextTick微任务会在微任务队列中第一个执行

---
