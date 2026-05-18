---
id: "fe-2161"
title: "ajax请求中为何会出现OPTIONS请求？"
issue_number: 2161
issue_url: "https://github.com/haizlin/fe-interview/issues/2161"
labels: ["js"]
created_at: "2020-03-29T20:40:14Z"
direction: "frontend"
category: "js"
---

# ajax请求中为何会出现OPTIONS请求？

## 题目原文（来自 Issue #2161）

第349天 ajax请求中为何会出现OPTIONS请求？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@Ari-ZH，1 👍）

https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Methods/OPTIONS
CORS会在请求前先发送OPTIONS请求

---

### 答案 2（@bozaigao，1 👍）

这种方式被称为预检请求,所谓预检请求主要是因为浏览器的同源策略限制，浏览器限制跨请求一般有两种方式：1、浏览器限制跨域请求；2、跨域请求可以正常发起但是返回的结果被浏览器给屏蔽了；一般浏览器是根据第二种情况进行同源策略限制，但是虽然数据被浏览器屏蔽了跨域请求有可能已经对服务器数据库里面的数据产生了影响，为了规避这种情况，在这之前先进性一次预检请求，看服务器是否允许进行跨域请求，如果允许则携带数据进行真实请求。

---
