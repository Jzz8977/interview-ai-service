---
id: "fe-2735"
title: "margin属性的负值 在inline-block元素下是如何表现的？"
issue_number: 2735
issue_url: "https://github.com/haizlin/fe-interview/issues/2735"
labels: ["css"]
created_at: "2020-08-04T20:37:43Z"
direction: "frontend"
category: "css"
---

# margin属性的负值 在inline-block元素下是如何表现的？

## 题目原文（来自 Issue #2735）

第477天 margin属性的负值  在inline-block元素下是如何表现的？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@bailihuiyue，2 👍）

　虽然margin可以应用到所有元素，但display属性不同时，表现也不同

　　【1】block元素可以使用四个方向的margin值

　　【2】inline元素使用上下方向的margin值无效

　　【3】inline-block使用上下方向的margin负值看上去无效

　　　　[注意]inline-block使用上下方向的margin负值只是看上去无效，这与其默认的vertical-align:baseline有关系，当垂直对齐的属性值为其他值时，则会显示不同的视觉效果

---
