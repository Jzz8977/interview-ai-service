---
id: "fe-1645"
title: "如何防止cookie被盗用？"
issue_number: 1645
issue_url: "https://github.com/haizlin/fe-interview/issues/1645"
labels: ["html"]
created_at: "2019-12-13T20:36:21Z"
direction: "frontend"
category: "html"
---

# 如何防止cookie被盗用？

## 题目原文（来自 Issue #1645）

第242天 如何防止cookie被盗用？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@zishiluojin，1 👍）

1. 禁止第三方网站带cookie(same-site属性)
2. 每次请求需要输入图形验证码
3. 使用Token验证
4. 为cookie设置HttpOnly
5. 设置CSP
6. 使用Referer验证
7. 禁止网页内嵌
8. 使用https
9. cookie带上用户ip加密

---

### 答案 2（@forever-z-133，0 👍）

1. https
2. 加 IP 判断
3. 缩短有效时间

---
