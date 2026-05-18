---
id: "fe-2218"
title: "css的height:100%和height:inherit有什么区别？"
issue_number: 2218
issue_url: "https://github.com/haizlin/fe-interview/issues/2218"
labels: ["css"]
created_at: "2020-04-10T20:37:24Z"
direction: "frontend"
category: "css"
---

# css的height:100%和height:inherit有什么区别？

## 题目原文（来自 Issue #2218）

第361天 css的height:100%和height:inherit有什么区别？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@rottenpen，1 👍）

## 兼容问题
100% ie 6
inherit ie 8

## 父级判断
在position: absolute的情况下
height：100%对应的标准是上一个 position：relative的元素
height： inherit 依然是它的父级元素

---
