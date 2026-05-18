---
id: "fe-1981"
title: "iframe可以使用父页面中的资源吗（如：css、js等）？"
issue_number: 1981
issue_url: "https://github.com/haizlin/fe-interview/issues/1981"
labels: ["html"]
created_at: "2020-02-29T20:36:57Z"
direction: "frontend"
category: "html"
---

# iframe可以使用父页面中的资源吗（如：css、js等）？

## 题目原文（来自 Issue #1981）

第320天 iframe可以使用父页面中的资源吗（如：css、js等）？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@longhui520，0 👍）

 - iframe 属于一个单独的文档不能直接使用父页面的资源，css的层叠不会影响iframe
 - iframe如果和父页面同域则可以在iframe中使用parent对象来使用父页的js对象

---
