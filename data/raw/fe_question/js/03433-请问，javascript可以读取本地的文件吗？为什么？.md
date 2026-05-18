---
id: "fe-3433"
title: "请问，javascript可以读取本地的文件吗？为什么？"
issue_number: 3433
issue_url: "https://github.com/haizlin/fe-interview/issues/3433"
labels: ["js"]
created_at: "2021-01-13T00:42:13Z"
direction: "frontend"
category: "js"
---

# 请问，javascript可以读取本地的文件吗？为什么？

## 题目原文（来自 Issue #3433）

第638天 请问，javascript可以读取本地的文件吗？为什么？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@nearwmy，0 👍）

js 是运行在内核里面的，理论上是基于浏览器这样一个应用程序存在的，是不能对其开放访问本机文件的权限的。但是为了满足读取本地文件的需求 html 里开放了 input 控件供 js 读取本地文件，FileReader 可以读取到本地文件中的一些内容 

---

### 答案 2（@xujs0813，0 👍）

> js 是运行在内核里面的，理论上是基于浏览器这样一个应用程序存在的，是不能对其开放访问本机文件的权限的。但是为了满足读取本地文件的需求 html 里开放了 input 控件供 js 读取本地文件，FileReader 可以读取到本地文件中的一些内容

客户端JS，受到浏览器限制，像犯人，只能在狱警规定的范围内活动。
服务端JS，如 NodeJS，更像自由人，权限大的多，可以操作本地文件。

---
