---
id: "fe-2349"
title: "写一个获取页面中所有checkbox的方法"
issue_number: 2349
issue_url: "https://github.com/haizlin/fe-interview/issues/2349"
labels: ["js"]
created_at: "2020-05-08T20:39:40Z"
direction: "frontend"
category: "js"
---

# 写一个获取页面中所有checkbox的方法

## 题目原文（来自 Issue #2349）

第389天 写一个获取页面中所有checkbox的方法
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@ferrinweb，0 👍）

`console.info(document.querySelectorAll('input[type=checkbox]'))`

---

### 答案 2（@mx623303468，0 👍）

```js
function getAllCheckbox() {
  return [...document.querySelectorAll('input[type=checkbox]')]
}
```

---
