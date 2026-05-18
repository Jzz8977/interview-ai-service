---
id: "fe-2864"
title: "请写一个正则获取html源码中所有img标签的src地址"
issue_number: 2864
issue_url: "https://github.com/haizlin/fe-interview/issues/2864"
labels: ["html"]
created_at: "2020-09-04T20:45:54Z"
direction: "frontend"
category: "html"
---

# 请写一个正则获取html源码中所有img标签的src地址

## 题目原文（来自 Issue #2864）

第508天 请写一个正则获取html源码中所有img标签的src地址
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@ywywZhou，0 👍）

/<img\b[^<>]*?\bsrc=["'].*["']\b(/>|></img>|>)/
个人理解, 如有错误麻烦帮助更正

---
