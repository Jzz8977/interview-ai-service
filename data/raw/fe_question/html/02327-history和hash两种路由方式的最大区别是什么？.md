---
id: "fe-2327"
title: "history和hash两种路由方式的最大区别是什么？"
issue_number: 2327
issue_url: "https://github.com/haizlin/fe-interview/issues/2327"
labels: ["html"]
created_at: "2020-05-03T20:36:58Z"
direction: "frontend"
category: "html"
---

# history和hash两种路由方式的最大区别是什么？

## 题目原文（来自 Issue #2327）

第384天 history和hash两种路由方式的最大区别是什么？
#1263
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@shuch，0 👍）

hash 只在当前URL内刷新，history支持多个URL

---

### 答案 2（@zhaofeipeter，0 👍）

history要请求服务器
hash不请求服务器

---

### 答案 3（@d4c-27，0 👍）

#Hash模式：由于 hash 发生变化的url都会被浏览器记录下来，所以浏览器的前进后退可以使用，hash值不会带给服务器，使用 hashchange 事件来监听 hash 值的变化

History模式：页面刷新的时候不重新加载数据，需要服务器配合，pushState（新增一个历史记录） 和 repalceState（替换当前历史记录） 两个 API 来操作实现 URL 的变化

---
