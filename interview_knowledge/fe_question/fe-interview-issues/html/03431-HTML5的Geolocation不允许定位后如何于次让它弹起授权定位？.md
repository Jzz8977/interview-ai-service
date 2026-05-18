---
id: "fe-3431"
title: "HTML5的Geolocation不允许定位后如何于次让它弹起授权定位？"
issue_number: 3431
issue_url: "https://github.com/haizlin/fe-interview/issues/3431"
labels: ["html"]
created_at: "2021-01-13T00:38:58Z"
direction: "frontend"
category: "html"
---

# HTML5的Geolocation不允许定位后如何于次让它弹起授权定位？

## 题目原文（来自 Issue #3431）

第638天 HTML5的Geolocation不允许定位后如何于次让它弹起授权定位？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@xujs0813，0 👍）

JS应该不能通过API主动再次调起授权定位。
需要提示用户，需要用户手动清除浏览器缓存或者设置app开启浏览器定位功能，之后才能重新弹出。

---
