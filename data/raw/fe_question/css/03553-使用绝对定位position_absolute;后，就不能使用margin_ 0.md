---
id: "fe-3553"
title: "使用绝对定位position:absolute;后，就不能使用margin: 0 auto;实现居中，为什么呢？如何解决？"
issue_number: 3553
issue_url: "https://github.com/haizlin/fe-interview/issues/3553"
labels: ["css"]
created_at: "2021-02-11T20:38:12Z"
direction: "frontend"
category: "css"
---

# 使用绝对定位position:absolute;后，就不能使用margin: 0 auto;实现居中，为什么呢？如何解决？

## 题目原文（来自 Issue #3553）

第668天 使用绝对定位position:absolute;后，就不能使用margin: 0 auto;实现居中，为什么呢？如何解决？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@ccheneasy，0 👍）

使用绝对定位后，脱离了文档流，相对于带有定位属性的上层定位元素定位，解决方法定位位置用百分比就可以实现水平居中啦。
position:absolute；
left：50%；
transform:translate（-50%）

---
