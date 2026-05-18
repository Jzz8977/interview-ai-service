---
id: "fe-3063"
title: "在什么情况下，用translate()而不用绝对定位？反之呢？请说明理由"
issue_number: 3063
issue_url: "https://github.com/haizlin/fe-interview/issues/3063"
labels: ["css"]
created_at: "2020-10-15T20:37:48Z"
direction: "frontend"
category: "css"
---

# 在什么情况下，用translate()而不用绝对定位？反之呢？请说明理由

## 题目原文（来自 Issue #3063）

第549天 在什么情况下，用translate()而不用绝对定位？反之呢？请说明理由
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@canvay，0 👍）

translate设置百分比值时，百分比是相对元素自身元素尺寸的值
绝对定位的top, left等的百分比值则是相对最近的position为relative\abolute\fixed祖先元素尺寸的值
所以
需要基于元素自身尺寸进行定位时，使用 translate，
需要基于某个祖先元素的尺寸进行定位时，使用 position:abolute

---
