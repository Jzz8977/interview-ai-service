---
id: "fe-2533"
title: "websocket握手成功会返回一个干什么状态吗？是200吗？"
issue_number: 2533
issue_url: "https://github.com/haizlin/fe-interview/issues/2533"
labels: ["html"]
created_at: "2020-06-18T20:36:29Z"
direction: "frontend"
category: "html"
---

# websocket握手成功会返回一个干什么状态吗？是200吗？

## 题目原文（来自 Issue #2533）

第430天 websocket握手成功会返回一个干什么状态吗？是200吗？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@zhaofeipeter，0 👍）

WebSocket protocol 是HTML5一种新的协议。它实现了浏览器与服务器全双工通信(full-duplex)。在握手阶段借用http协议传输，建立连接后采用TCP协议传输。

101状态码：切换协议 请求者已要求服务器切换协议，服务器已确认并准备切换

 握手阶段websocket利用http进行传输，握手成功后，返回状态码101 告知浏览器，服务器已确认并准备切换协议 

---

### 答案 2（@zhangxiaomingg，0 👍）

WebSocket protocol 是HTML5一种新的协议。它实现了浏览器与服务器全双工通信(full-duplex)。在握手阶段借用http协议传输，建立连接后采用TCP协议传输。
101状态码：切换协议 请求者已要求服务器切换协议，服务器已确认并准备切换
握手阶段websocket利用http进行传输，握手成功后，返回状态码101 告知浏览器，服务器已确认并准备切换协议

---
