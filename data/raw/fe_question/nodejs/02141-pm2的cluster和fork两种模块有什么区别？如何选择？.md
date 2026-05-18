---
id: "fe-2141"
title: "pm2的cluster和fork两种模块有什么区别？如何选择？"
issue_number: 2141
issue_url: "https://github.com/haizlin/fe-interview/issues/2141"
labels: ["NodeJs"]
created_at: "2020-03-26T02:57:20Z"
direction: "frontend"
category: "nodejs"
---

# pm2的cluster和fork两种模块有什么区别？如何选择？

## 题目原文（来自 Issue #2141）

pm2的cluster和fork两种模块有什么区别？如何选择？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@zhaofeipeter，0 👍）

fork模式，单实例多进程，常用于多语言混编，比如php、python等，不支持端口复用，需要自己做应用的端口分配和负载均衡的子进程业务代码。
缺点就是单服务器实例容易由于异常会导致服务器实例崩溃。

cluster模式，多实例多进程，但是只支持node，端口可以复用，不需要额外的端口配置，0代码实现负载均衡。
优点就是由于多实例机制，可以保证服务器的容错性，就算出现异常也不会使多个服务器实例同时崩溃。

共同点，由于都是多进程，都需要消息机制或数据持久化来实现数据共享。

---
