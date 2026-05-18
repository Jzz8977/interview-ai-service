---
id: "fe-1893"
title: "axios相比原生ajax的优点有哪些呢？"
issue_number: 1893
issue_url: "https://github.com/haizlin/fe-interview/issues/1893"
labels: ["js"]
created_at: "2020-02-10T20:39:38Z"
direction: "frontend"
category: "js"
---

# axios相比原生ajax的优点有哪些呢？

## 题目原文（来自 Issue #1893）

第301天 axios相比原生ajax的优点有哪些呢？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@tardis103，1 👍）

- 从 node.js 创建 http 请求
- 在浏览器中创建 XMLHttpRequests
- 支持 Promise API
- 提供了一些并发请求的接口（重要，方便了很多的操作）
- 支持拦截请求和响应
- 转换请求和响应数据
- 取消请求
- 自动转换 JSON 数据
- 客户端支持防止CSRF
- 客户端支持防御 XSS

---

### 答案 2（@xiaoqiangz，0 👍）

1. 支持浏览器和node环境
2. 基于Promise的http库，支持promise所有API
3. 可以取消请求
4. 可以对请求和响应进行统一拦截
5. 可以并发多个请求，如axios.all()
6. 可以转换请求数据和响应数据，并对响应回来的内容自动转换成 JSON类型的数据
7. 安全性高，客户端支持防御XSRF

---
