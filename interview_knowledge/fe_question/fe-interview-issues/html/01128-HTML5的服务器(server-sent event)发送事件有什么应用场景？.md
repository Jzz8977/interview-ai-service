---
id: "fe-1128"
title: "HTML5的服务器(server-sent event)发送事件有什么应用场景？"
issue_number: 1128
issue_url: "https://github.com/haizlin/fe-interview/issues/1128"
labels: ["html"]
created_at: "2019-08-29T20:45:37Z"
direction: "frontend"
category: "html"
---

# HTML5的服务器(server-sent event)发送事件有什么应用场景？

## 题目原文（来自 Issue #1128）

第136天 HTML5的服务器(server-sent event)发送事件有什么应用场景？

## 社区答案（2 条评论）

### 答案 1（@EmiyaYang，0 👍）

两种服务端推送技术的简单对比: 

SSE | WebSocket
--- | ---
服务器到浏览器的单向通信 | 两端之间的双向实时通信
不兼容IE |  兼容性更好
协议实现断线重连与消息追踪  |  不在协议范围内, 需要手动处理
实现简单, 复用HTTP  |  独立于Http, 实现较复杂

回到问题, 在客户端请求不影响服务端推送数据或客户端请求以及客户端请求不密集的情况下可以考虑使用SSE代替WebSocket.

具体的应用场景有:
1. 邮箱: 实时获取新邮件
2. 后台性能监控: 实时更新监控数据
3. 天气预报: 实时更新天气信息

---

### 答案 2（@qhdxwdm，0 👍）

Facebook/Twitter 更新、股价更新、新的博文、赛事结果

---
