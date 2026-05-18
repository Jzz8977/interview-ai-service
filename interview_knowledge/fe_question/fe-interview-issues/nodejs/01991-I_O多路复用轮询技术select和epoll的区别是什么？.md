---
id: "fe-1991"
title: "I/O多路复用轮询技术select和epoll的区别是什么？"
issue_number: 1991
issue_url: "https://github.com/haizlin/fe-interview/issues/1991"
labels: ["NodeJs"]
created_at: "2020-03-02T01:47:52Z"
direction: "frontend"
category: "nodejs"
---

# I/O多路复用轮询技术select和epoll的区别是什么？

## 题目原文（来自 Issue #1991）

I/O多路复用轮询技术select和epoll的区别是什么？
作者：五月君
来源：https://github.com/Q-Angelo/Nodejs-Roadmap
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@zhaofeipeter，0 👍）

 select： 能监控数量有限，不能告诉用户程序具体哪个连接有数据
 epoll：不仅没有最大监控数量限制，还能告诉用户程序哪个连接有活跃
 

---

### 答案 2（@zsasjy，0 👍）

select: 它仅仅知道了，有I/O事件发生了，却并不知道是哪那几个流（可能有一个，多个，甚至全部），我们**只能无差别轮询所有流，找出能读出数据，或者写入数据的流，对他们进行操作**。同时处理的流越多，无差别轮询时间就越长。
epoll : 可以理解为event poll，不同于忙轮询和无差别轮询，**epoll会把哪个流发生了怎样的I/O事件通知我们**。所以我们说epoll实际上是事件驱动（每个事件关联上fd）的，此时我们对这些流的操作都是有意义的

---
