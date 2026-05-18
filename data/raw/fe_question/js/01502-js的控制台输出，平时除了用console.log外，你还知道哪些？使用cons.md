---
id: "fe-1502"
title: "js的控制台输出，平时除了用console.log外，你还知道哪些？使用console.log应该注意什么？"
issue_number: 1502
issue_url: "https://github.com/haizlin/fe-interview/issues/1502"
labels: ["js"]
created_at: "2019-11-09T20:39:42Z"
direction: "frontend"
category: "js"
---

# js的控制台输出，平时除了用console.log外，你还知道哪些？使用console.log应该注意什么？

## 题目原文（来自 Issue #1502）

第208天 js的控制台输出，平时除了用console.log外，你还知道哪些？使用console.log应该注意什么？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（5 条评论）

### 答案 1（@Joachim-M，0 👍）

1.info，error，warn，dir，assert，group，groupEnd，time，timeEnd，profile，profileEnd
dir：1)针对一个json对象而言，差别不大；2)针对html来说。console.log()打印的是body的内容树，而console.dir()打印的是body树种的所有属性和方法。
2.IE浏览器下默认是不支持console.log，只有在开启调试窗口(F12)的时候，console.log 才能出结果，不然就报错。（在谷歌、火狐、IE8、IE10、IE11下都没有问题，但是在IE9下就是不可用）

---

### 答案 2（@xgqfrms，0 👍）

```js
debugger;

```

---

### 答案 3（@d4c-27，0 👍）

console.dir

---

### 答案 4（@Joachim-M，0 👍）

您好，我是刘魏，您的邮件已收到

---

### 答案 5（@xiaoqiangz，0 👍）

info、dir、warn、count、clear、assert、countReset、error、trace

---
