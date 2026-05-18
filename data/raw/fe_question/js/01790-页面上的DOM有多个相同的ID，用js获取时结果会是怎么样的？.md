---
id: "fe-1790"
title: "页面上的DOM有多个相同的ID，用js获取时结果会是怎么样的？"
issue_number: 1790
issue_url: "https://github.com/haizlin/fe-interview/issues/1790"
labels: ["js"]
created_at: "2020-01-17T20:40:14Z"
direction: "frontend"
category: "js"
---

# 页面上的DOM有多个相同的ID，用js获取时结果会是怎么样的？

## 题目原文（来自 Issue #1790）

第277天 页面上的DOM有多个相同的ID，用js获取时结果会是怎么样的？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（4 条评论）

### 答案 1（@liwudi，0 👍）

只能获取第一个id的dom。

如果想要全部获取，需要先获取dom，在查看dom的属性id，再找出id属性值相同的这些dom。

---

### 答案 2（@zishiluojin，0 👍）

> 只能获取第一个id的dom。
> 
> 如果想要全部获取，需要先获取dom，在查看dom的属性id，再找出id属性值相同的这些dom。

想要获取全部id相同的dom可以用document.querySelectorAll()

---

### 答案 3（@xpsilvester，0 👍）

document.getElementById() 方法获取到第一个id的dom，document.querySelectorAll()方法获取到全部id相同的dom

---

### 答案 4（@xiaoqiangz，0 👍）

getElementById()只会获取到第一个dom，如果想要获取全部的可以使用querySelectorAll()。

---
