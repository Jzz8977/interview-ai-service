---
id: "fe-1460"
title: "说下cookie都有哪些缺点？"
issue_number: 1460
issue_url: "https://github.com/haizlin/fe-interview/issues/1460"
labels: ["html"]
created_at: "2019-10-30T20:36:20Z"
direction: "frontend"
category: "html"
---

# 说下cookie都有哪些缺点？

## 题目原文（来自 Issue #1460）

第198天 说下cookie都有哪些缺点？

## 社区答案（5 条评论）

### 答案 1（@mannymu，0 👍）

1.存储量限制
2.容易crsf 攻击


---

### 答案 2（@vkboo，0 👍）

* 存储量小
* 明文传输，可篡改，不安全
* 同域的每个请求都会请求，耗费带宽
* 不能跨域
* 客户端没有getCookie/setCookie的api，存取复杂

---

### 答案 3（@Pazzilivo，0 👍）

> * 不能跨域

这不能算缺点吧

---

### 答案 4（@lidaoping1990，0 👍）

不能像session实现微服务垮服务共享，存在本地，容易被攻击篡改，不能跨域(跨域实际为了防止恶意攻击)

---

### 答案 5（@jasonzhouu，0 👍）

- 不能跨域：从而无法和子域名共享cookie。比如 example.com有子域名 static.example.com，在example.com页面产生的向stactic.example.com的请求无法使用exmaple.com页面下的cookie。
- XSRF(Cross-site request forgery)攻击：在用户不知情的情况下发起请求，比如有人在论坛上有人加入图片标签` <img src='www.bank.com/***'>`，其他用户加载页面时，会自动向bank.com发起请求。如果bank.com是基于cookie的验证方式，那么这个请求就可能会被通过，实现向攻击者转账。
- 增加传输体积：在每个请求中都会传输，即使是不需要验证身份的请求。
- 空间有限: 不同浏览器的限制不同，[>4KB](https://www.ietf.org/rfc/rfc2965.txt)，[<5MB](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- API操作不便：`document.cookie = "name=oeschger";`

---
