---
id: "fe-1861"
title: "body{height:100%}和html,body{height:100%}有什么区别？为什么html要设置height:100%呢，html不就是整个窗口吗？"
issue_number: 1861
issue_url: "https://github.com/haizlin/fe-interview/issues/1861"
labels: ["css"]
created_at: "2020-02-04T20:38:39Z"
direction: "frontend"
category: "css"
---

# body{height:100%}和html,body{height:100%}有什么区别？为什么html要设置height:100%呢，html不就是整个窗口吗？

## 题目原文（来自 Issue #1861）

第295天 body{height:100%}和html,body{height:100%}有什么区别？为什么html要设置height:100%呢，html不就是整个窗口吗？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@cxwht，1 👍）

html是body的父级，在缺少了父级的宽高之后，如果给body设置一个渐变色背景的话将不会正常显示。

---
