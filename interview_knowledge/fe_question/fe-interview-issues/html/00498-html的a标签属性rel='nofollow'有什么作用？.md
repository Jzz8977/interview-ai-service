---
id: "fe-498"
title: "html的a标签属性rel='nofollow'有什么作用？"
issue_number: 498
issue_url: "https://github.com/haizlin/fe-interview/issues/498"
labels: ["html"]
created_at: "2019-06-24T20:32:32Z"
direction: "frontend"
category: "html"
---

# html的a标签属性rel='nofollow'有什么作用？

## 题目原文（来自 Issue #498）

第70天 html的a标签属性rel='nofollow'有什么作用？

## 社区答案（3 条评论）

### 答案 1（@xiangshuo1992，6 👍）

告诉爬虫，别往下走了，防止爬虫跳出自己的站点。
爬虫默认遇见链接，会继续爬取链接的内容。

---

### 答案 2（@smile-2008，2 👍）

> nofollow有两种用法：
> 1.用于meta元标签：
> `<meta name="robots" content="nofollow" />`
> 告诉爬虫该页面上所有链接都无需追踪。
> 2.用于a标签：
> `<a href="login.aspx" rel="nofollow">登录</a>`
> 告诉爬虫该页面无需追踪



---

### 答案 3（@Toeat，0 👍）

nofollow有两种用法：
1.用于meta元标签：
`<meta name="robots" content="nofollow" />`
告诉爬虫该页面上所有链接都无需追踪。
2.用于a标签：
`<a href="login.aspx" rel="nofollow">登录</a>`
告诉爬虫该页面无需追踪

---
