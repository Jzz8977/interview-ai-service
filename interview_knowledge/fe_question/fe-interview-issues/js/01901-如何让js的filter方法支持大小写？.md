---
id: "fe-1901"
title: "如何让js的filter方法支持大小写？"
issue_number: 1901
issue_url: "https://github.com/haizlin/fe-interview/issues/1901"
labels: ["js"]
created_at: "2020-02-12T20:40:33Z"
direction: "frontend"
category: "js"
---

# 如何让js的filter方法支持大小写？

## 题目原文（来自 Issue #1901）

第303天 如何让js的filter方法支持大小写？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（4 条评论）

### 答案 1（@cxwht，0 👍）

使用正则表达式即可

---

### 答案 2（@haizhilin2013，0 👍）

> 使用正则表达式即可

写个试试

---

### 答案 3（@cxwht，0 👍）

> > 使用正则表达式即可
> 
> 写个试试

let searchs = new RegExp(searched, 'i');
这样searchs就是不区分大小写的了 "i" 在正则里就是 **不区分大小写搜索**。

---

### 答案 4（@ChangdiZheng，0 👍）

题目是A和a对方法来说是一个输入的意思吗?

---
