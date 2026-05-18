---
id: "fe-1422"
title: "你有使用过express和koa吗？它俩有什么区别？"
issue_number: 1422
issue_url: "https://github.com/haizlin/fe-interview/issues/1422"
labels: ["NodeJs"]
created_at: "2019-10-22T02:21:07Z"
direction: "frontend"
category: "nodejs"
---

# 你有使用过express和koa吗？它俩有什么区别？

## 题目原文（来自 Issue #1422）

你有使用过express和koa吗？它俩有什么区别？

## 社区答案（3 条评论）

### 答案 1（@fireairforce，0 👍）

koa和express都是同一批团队开发的，可以把koa叫做express的一个升级版本吧，express里面主要使用es5的语法，处理异步用的是回调函数，而koa则不用经历这种回调地狱，Koa1和Koa2分别采用了ES6中的Generator函数+yield语句+Promise语句和ES7中的async/await+Promise来处理异步操作。

---

### 答案 2（@zhaofeipeter，0 👍）

Express
优点：线性逻辑，通过中间件形式把业务逻辑细分、简化，一个请求进来经过一系列中间件处理后再响应给用户，清晰明了。 缺点：基于 callback 组合业务逻辑，业务逻辑复杂时嵌套过多，异常捕获困难。

Koa
优点：首先，借助 co 和 generator，很好地解决了异步流程控制和异常捕获问题。其次，Koa 把 Express 中内置的 router、view 等功能都移除了，使得框架本身更轻量。 缺点：社区相对较小

---

### 答案 3（@zsasjy，0 👍）

+ express采取回调方式解决异步问题，koa采取promise方式解决异步问题
+ express 内置许多中间件，koa只提供了核心代码，没有扩展其他中间件
+ express中间件与koa中间件又差异
+ express只能通过回调的方式处理错误，koa可以通过监听 on("error") 处理错误
+ koa中请求与响应都扩展到了ctx上，express是直接对请求req与响应res进行扩展

---
