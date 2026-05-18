---
id: "fe-2993"
title: "html页面中如何实现gif图片重新播放？"
issue_number: 2993
issue_url: "https://github.com/haizlin/fe-interview/issues/2993"
labels: ["html"]
created_at: "2020-09-29T20:37:03Z"
direction: "frontend"
category: "html"
---

# html页面中如何实现gif图片重新播放？

## 题目原文（来自 Issue #2993）

第533天 html页面中如何实现gif图片重新播放？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@FreesFall，0 👍）

因为浏览器会缓存图片，所以对于一次性gif如果不做处理的话，只会播放一次。如果需要重新播放gif，重新设置下img标签的src属性即可

---
