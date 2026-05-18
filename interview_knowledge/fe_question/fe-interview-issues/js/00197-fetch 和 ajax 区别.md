---
id: "fe-197"
title: "fetch 和 ajax 区别"
issue_number: 197
issue_url: "https://github.com/haizlin/fe-interview/issues/197"
labels: ["js"]
created_at: "2019-06-05T17:27:48Z"
direction: "frontend"
category: "js"
---

# fetch 和 ajax 区别

## 题目原文（来自 Issue #197）

（无）

## 社区答案（3 条评论）

### 答案 1（@cleverboy32，0 👍）

fetch 直接返回 promise; 当请求错误时不会 reject， 只有在网络故障时才会 reject。 默认情况下不接收 cookie, 需要配置 credentials 选项。配合 service worker 可以实现对请求的缓存等。

ajax 基于 XMLHttpRequest  分别执行成功和失败的回调。

---

### 答案 2（@Alex-Li2018，0 👍）

fetch: 是对ajax做了一层promise的封装,但是对于请求的拦截,响应的拦截还是需要手动代码实现,同时现在的谷歌浏览器已经支持fetch这个api了

---

### 答案 3（@xiaoqiangz，0 👍）

ajax指是的XMLHttpRequest（XHR），是最早出现的发送http请求，多个请求的话会造成回调地域。
fetch是ajax的替代品，是基于es6的Promise对象封装的，语法简洁，支持async/await。

---
