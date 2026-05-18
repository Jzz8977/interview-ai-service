---
id: "fe-2412"
title: "fetch和axios请求的原理都是基于XMLHttpRerequst吗？"
issue_number: 2412
issue_url: "https://github.com/haizlin/fe-interview/issues/2412"
labels: ["js"]
created_at: "2020-05-22T20:39:36Z"
direction: "frontend"
category: "js"
---

# fetch和axios请求的原理都是基于XMLHttpRerequst吗？

## 题目原文（来自 Issue #2412）

第403天 fetch和axios请求的原理都是基于XMLHttpRerequst吗？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（3 条评论）

### 答案 1（@webVueBlog，0 👍）

axios和fetch其实算是XMLHttpRequest的封装，你可以去查看它们的源码，都会new这个XMLHttpRequest对象。

---

### 答案 2（@zhaofeipeter，0 👍）

axios基于XMLHttpRequest封闭
fetch 是html5原生对象

---

### 答案 3（@bozaigao，0 👍）

axios是基于XMLHttpRequest的封装，而fetch是js原生支持的网络请求api，这在浏览器底层进行了支持。

---
