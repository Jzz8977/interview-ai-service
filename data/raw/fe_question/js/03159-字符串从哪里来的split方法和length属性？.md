---
id: "fe-3159"
title: "字符串从哪里来的split方法和length属性？"
issue_number: 3159
issue_url: "https://github.com/haizlin/fe-interview/issues/3159"
labels: ["js"]
created_at: "2020-11-07T20:40:17Z"
direction: "frontend"
category: "js"
---

# 字符串从哪里来的split方法和length属性？

## 题目原文（来自 Issue #3159）

第572天 字符串从哪里来的split方法和length属性？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@Ari-ZH，0 👍）

按照我的理解来说，字符串本身是没有相关方法的，主要是字符串在调用String相关的方法过程中，js会将string类型转化为String对象，String原型上挂载了响应的方法。 有误解的话还请指正

---

### 答案 2（@Taurues，0 👍）

![image](https://user-images.githubusercontent.com/33777332/99209845-1e188800-27ff-11eb-9f70-86cc1fa540f8.png)
String 原型上就有这些

---
