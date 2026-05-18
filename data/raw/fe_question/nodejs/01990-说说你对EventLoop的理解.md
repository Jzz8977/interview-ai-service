---
id: "fe-1990"
title: "说说你对EventLoop的理解"
issue_number: 1990
issue_url: "https://github.com/haizlin/fe-interview/issues/1990"
labels: ["NodeJs"]
created_at: "2020-03-02T01:45:50Z"
direction: "frontend"
category: "nodejs"
---

# 说说你对EventLoop的理解

## 题目原文（来自 Issue #1990）

说说你对EventLoop的理解
作者：五月君
来源：https://github.com/Q-Angelo/Nodejs-Roadmap
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@zsasjy，0 👍）

浏览器与node将异步任务分为宏任务与微任务
首先执行js主线程中得代码，将对应的宏任务与微任务分别放入宏任务队列与微任务队列
1. js主线程代码执行完毕
2. 清空微任务队列
3. 取出第一个宏任务执行,
重复以上操作后将宏任务队列中完成的回调一次取出执行。
node中的宏任务队列为：
timers => 定时器相关
pending callbacks => 上一次IO操作相关
内部调用的宏任务栈
poll 本次执行调用的IO操作
check 本阶段执行setImmdiate
close callbacks 用于关闭一些其他操作

---
