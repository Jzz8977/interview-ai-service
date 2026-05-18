---
id: "fe-1387"
title: "NodeJs的特性主要有哪些？"
issue_number: 1387
issue_url: "https://github.com/haizlin/fe-interview/issues/1387"
labels: ["NodeJs"]
created_at: "2019-10-18T02:29:15Z"
direction: "frontend"
category: "nodejs"
---

# NodeJs的特性主要有哪些？

## 题目原文（来自 Issue #1387）

NodeJs的特性主要有哪些？

## 社区答案（3 条评论）

### 答案 1（@Jingce-lu，3 👍）

1. 单线程，单线程的好处，减少了内存开销，操作系统的内存换页。
2. 非阻塞I/O， 不会傻等I/O语句结束，而会执行后面的语句。
3. 事件机制，事件环，不管是新用户的请求，还是老用户的I/O完成，都将以事件方式加入事件环，等待调度。

---

### 答案 2（@zsasjy，0 👍）

1. 非阻塞IO模型，利于高并发
2. 事件环，使用事件环机制处理宏任务与微任务
    2.1 宏任务队列包含 timer:处理定时器，pending Callback处理上次IO操作、内部调用栈，poll处理IO操作(会适当等待)，check处理setImmediate，close callback 处理关闭操作如 socket.on('close')操作，每从调用栈取出一个宏任务就会清空全部微任务
3. js主线程为单线程：优化了代码的执行速度
4. 不利于CPU密集型操作，如压缩，解压等
5. 采取事件驱动方式


---

### 答案 3（@raylhx，0 👍）

Node.js是可扩展的适合用于构建高性能web应用的最简单的解决方案
四个特点：适合构建web应用，高性能，简单，可扩展（摘取自狼书第一版）

---
