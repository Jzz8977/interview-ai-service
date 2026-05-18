---
id: "fe-1436"
title: "html的a标签属性rel=\"noopener\"有什么作用？"
issue_number: 1436
issue_url: "https://github.com/haizlin/fe-interview/issues/1436"
labels: ["html"]
created_at: "2019-10-24T20:36:21Z"
direction: "frontend"
category: "html"
---

# html的a标签属性rel="noopener"有什么作用？

## 题目原文（来自 Issue #1436）

第192天 html的a标签属性rel="noopener"有什么作用？

## 社区答案（2 条评论）

### 答案 1（@Funtience，8 👍）

当我们使用`targer=_blank`打开一个新的标签页时, 新页面的window对象上有一个属性 opener, 它指向的是前一个页面的 window 对象, 因此, 后一个页面就获得了前一个页面的控制权. 甚至在跨域的情况下也可以生效, 你可以使用 window.opener.location.replace更改前一个页面的url.
使用 rel=noopener可以把window.opener置为空, 老一些的浏览器可以使用 rel=noreferer.

---

### 答案 2（@wheatup，0 👍）

似乎是为了防止新打开的页面操作原页面内容

---
