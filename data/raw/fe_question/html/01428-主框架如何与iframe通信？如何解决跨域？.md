---
id: "fe-1428"
title: "主框架如何与iframe通信？如何解决跨域？"
issue_number: 1428
issue_url: "https://github.com/haizlin/fe-interview/issues/1428"
labels: ["html"]
created_at: "2019-10-22T20:36:03Z"
direction: "frontend"
category: "html"
---

# 主框架如何与iframe通信？如何解决跨域？

## 题目原文（来自 Issue #1428）

第190天 主框架如何与iframe通信？如何解决跨域？

## 社区答案（2 条评论）

### 答案 1（@biubiupiu1，1 👍）

1.主域相同，子域不同，可以设置在两个页面都设置document.domain = ‘xxx.com’然后,两个文档就可以进行交互。
2.主域和子域都不同，则可以使用CDM(cross document messaging)进行跨域消息的传递。
   发送消息: 使用postmessage方法
   接受消息: 监听message事件

---

### 答案 2（@nowherebutup，0 👍）

用postMessage可以实现跨域通信,写明目标协议url即可发送信息给另外一个框架

---
