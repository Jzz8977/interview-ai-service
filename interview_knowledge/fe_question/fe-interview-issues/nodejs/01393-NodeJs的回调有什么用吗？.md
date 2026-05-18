---
id: "fe-1393"
title: "NodeJs的回调有什么用吗？"
issue_number: 1393
issue_url: "https://github.com/haizlin/fe-interview/issues/1393"
labels: ["NodeJs"]
created_at: "2019-10-18T02:29:57Z"
direction: "frontend"
category: "nodejs"
---

# NodeJs的回调有什么用吗？

## 题目原文（来自 Issue #1393）

NodeJs的回调有什么用吗？

## 社区答案（2 条评论）

### 答案 1（@zsasjy，2 👍）

由于Node的IO操作是异步的，不知道什么时候执行完毕，用户为了拿到异步操作的结果，采取回调函数的方式拿到操作的结果。因此回调中采取错误优先原则，防止异步操作中有错误，而拿不到错误结果。

---

### 答案 2（@iisfish123，0 👍）

昨天看了一点点操作系统的知识，结合Nodejs来尝试回答一下。

Nodejs需要把所执行的程序压入内存，操作系统通过时间片轮转的方式，让cpu并发执行各个进程，Nodejs所执行的程序段在访问进行IO读写的时候，通常不应该阻塞，而应该让cpu释放资源（当然，Nodejs也考虑到阻塞sync和非阻塞回调）。当一下次时间片分配到当前Nodejs程序段的时候，再把回调函数压入内存，等待执行。这样似乎更符合操作系统的“让权等待”，防止“忙等”

操作系统刚学一点，学艺不精，望各位指出错误

---
