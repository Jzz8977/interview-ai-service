---
id: "fe-152"
title: "webSocket怎么做兼容处理？"
issue_number: 152
issue_url: "https://github.com/haizlin/fe-interview/issues/152"
labels: ["html"]
created_at: "2019-05-26T20:33:11Z"
direction: "frontend"
category: "html"
---

# webSocket怎么做兼容处理？

## 题目原文（来自 Issue #152）

第41天 webSocket怎么做兼容处理？

## 社区答案（8 条评论）

### 答案 1（@wenyejie，0 👍）

轮询?

---

### 答案 2（@rocky-191，0 👍）

轮询或长连接的方式实现伪websocket的通信

---

### 答案 3（@tzjoke，0 👍）

ajax poll / long poll

---

### 答案 4（@seho-dev，0 👍）

SSE服务，之前的题提到过
eventSouce

---

### 答案 5（@abueavan，0 👍）

Socket.IO:
- Adobe Flash Socket（缺点：需要在服务器上打开一个额外的端口，默认为10843）
- Ajax long polling
- Ajax multipart streaming
- Forever iframe
- JSONP polling

---

### 答案 6（@blueRoach，0 👍）

SockJS

---

### 答案 7（@smile-2008，0 👍）

Socket.IO:

Adobe Flash Socket（缺点：需要在服务器上打开一个额外的端口，默认为10843）
Ajax long polling
Ajax multipart streaming
Forever iframe
JSONP polling

---

### 答案 8（@smile-2008，0 👍）

轮询或长连接的方式实现伪websocket的通信

---
