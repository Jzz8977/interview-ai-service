---
id: "fe-2663"
title: "HTML5的video在手机端如何实现进来页面时就自动播放？"
issue_number: 2663
issue_url: "https://github.com/haizlin/fe-interview/issues/2663"
labels: ["html"]
created_at: "2020-07-18T20:36:13Z"
direction: "frontend"
category: "html"
---

# HTML5的video在手机端如何实现进来页面时就自动播放？

## 题目原文（来自 Issue #2663）

第460天 HTML5的video在手机端如何实现进来页面时就自动播放？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@zstings，3 👍）

> autoplay=true

理想情况autoplay=true。但是现实是：基本所有浏览器都屏蔽了这个属性。
能实现的现在只有微信了，微信有一套自己的规则的内核，可以使用：controlslist="nodownload" poster="" x5-video-player-fullscreen="true" webkit-playsinline="true" x-webkit-airplay="true" playsinline="true" x5-playsinline 来达到自动播放的目的。

---

### 答案 2（@zhaofeipeter，0 👍）

autoplay=true

---
