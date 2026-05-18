---
id: "fe-2685"
title: "为什么jsonp不支持post的方法？"
issue_number: 2685
issue_url: "https://github.com/haizlin/fe-interview/issues/2685"
labels: ["js"]
created_at: "2020-07-23T20:39:27Z"
direction: "frontend"
category: "js"
---

# 为什么jsonp不支持post的方法？

## 题目原文（来自 Issue #2685）

第465天 为什么jsonp不支持post的方法？
#211
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@simonliang20，0 👍）

jsonp是跨域解决方案的其中一种方式，依赖script来突破同源策略的限制，而script是通过get方式拉取资源的。

可参考[我的文章](https://juejin.im/post/5cdce9ff5188256001481188)中的jsonp的实现

---
