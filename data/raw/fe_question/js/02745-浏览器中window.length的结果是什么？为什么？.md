---
id: "fe-2745"
title: "浏览器中window.length的结果是什么？为什么？"
issue_number: 2745
issue_url: "https://github.com/haizlin/fe-interview/issues/2745"
labels: ["js"]
created_at: "2020-08-06T20:41:04Z"
direction: "frontend"
category: "js"
---

# 浏览器中window.length的结果是什么？为什么？

## 题目原文（来自 Issue #2745）

第479天 浏览器中window.length的结果是什么？为什么？
作者：cxwht
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（3 条评论）

### 答案 1（@lvhaoyu，4 👍）

因为`window.length`表示当前页面中存在的`frame`或者`iframe`的数量，不存在就是0。

---

### 答案 2（@Alex-Li2018，0 👍）

神奇的问题,神奇的答案
```js
// length属性是0
window.length // 0
// window对象上有一个length属性,初始值就是0
window //Window {parent: Window, opener: global, top: Window, length: 0, frames: Window, …}
// 数据类型
Object.prototype.toString.call(window)  //"[object Window]"
```

---

### 答案 3（@zhaofeipeter，0 👍）

返回当前窗口中包含的框架数量(框架包括frame和iframe两种元素).

---
