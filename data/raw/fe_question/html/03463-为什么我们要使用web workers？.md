---
id: "fe-3463"
title: "为什么我们要使用web workers？"
issue_number: 3463
issue_url: "https://github.com/haizlin/fe-interview/issues/3463"
labels: ["html"]
created_at: "2021-01-20T20:36:27Z"
direction: "frontend"
category: "html"
---

# 为什么我们要使用web workers？

## 题目原文（来自 Issue #3463）

第646天 为什么我们要使用web workers？
#207
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（5 条评论）

### 答案 1（@123ming，1 👍）

通过webworker可以开启多个线程，当我们在进行大数据运算的时候，效果会很明显，也是一种前端优化手段。

---

### 答案 2（@leeguooooo，1 👍）

因为js是单线程，如果存在大数据运算的时候会影响用户使用体验，出现卡顿的情况。
使用web workers 可以开启一个线程，在运算的同时，不影响用户体验。
web workers的几个使用场景可以参考下：
1. 当大图片canvas转base64的时候非常耗时，就可以使用wokers
2. 端对端加密的时候，要大量计算，可以使用wokers
3. 拼写检查，检索的所有工作可以让wokers来完成，不会阻塞UI
4. indexdb ，在网络不稳定情况下,使用indexdb api的时候，可以交给wokers，这样不会阻塞主线UI

---

### 答案 3（@xujs0813，0 👍）

可以开启多线程
[https://developer.mozilla.org/zh-cn/docs/web/api/worker](url)
[http://www.ruanyifeng.com/blog/2018/07/web-worker.html](url)

---

### 答案 4（@xblcx，0 👍）

多线程，提高用户体验

---

### 答案 5（@xqy979，0 👍）

通过使用Web Worker， 我们可以在浏览器后台运行Javascript， 而不占用浏览器自身线程（Web work实现多线程）。Web Worker可以提高应用的总体性能，并且提升用户体验。

---
