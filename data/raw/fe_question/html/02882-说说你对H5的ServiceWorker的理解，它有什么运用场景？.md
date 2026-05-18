---
id: "fe-2882"
title: "说说你对H5的ServiceWorker的理解，它有什么运用场景？"
issue_number: 2882
issue_url: "https://github.com/haizlin/fe-interview/issues/2882"
labels: ["html"]
created_at: "2020-09-08T20:37:06Z"
direction: "frontend"
category: "html"
---

# 说说你对H5的ServiceWorker的理解，它有什么运用场景？

## 题目原文（来自 Issue #2882）

第512天 说说你对H5的ServiceWorker的理解，它有什么运用场景？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@censek，1 👍）

一个服务器与浏览器之间的中间人角色，如果网站中注册了service worker 那么它可以拦截当前网站所有的请求，进行判断（需要编写相应的判断程序），如果需要向服务器发起请求的就转给服务器，如果可以直接使用缓存的就直接返回缓存不再转给服务器。从而大大提高浏览体验。



---
