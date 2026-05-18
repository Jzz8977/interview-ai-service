---
id: "fe-2794"
title: "如何在IOS下启用WebApp全屏模式？"
issue_number: 2794
issue_url: "https://github.com/haizlin/fe-interview/issues/2794"
labels: ["html"]
created_at: "2020-08-18T20:36:58Z"
direction: "frontend"
category: "html"
---

# 如何在IOS下启用WebApp全屏模式？

## 题目原文（来自 Issue #2794）

第491天 如何在IOS下启用WebApp全屏模式？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@kwokonwoo，1 👍）

手机端打开Web检查器，Mac端接入手机，打开Safari开发模式。
设置`<meta>`标签：
`<meta name="apple-mobile-web-app-capable" content="yes" />`
`<meta name="apple-touch-fullscreen" content="yes" />`
然后将网站添加到主屏幕，点击将以全屏模式启动。

---
