---
id: "fe-3474"
title: "使用原生js给一个按钮绑定两个onclick事件"
issue_number: 3474
issue_url: "https://github.com/haizlin/fe-interview/issues/3474"
labels: ["js"]
created_at: "2021-01-22T20:39:21Z"
direction: "frontend"
category: "js"
---

# 使用原生js给一个按钮绑定两个onclick事件

## 题目原文（来自 Issue #3474）

第648天 使用原生js给一个按钮绑定两个onclick事件
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@Aizener，0 👍）

```js
btnElment.addEventListener('click', function () {
  console.log('handle1')
})
btnElment.addEventListener('click', function () {
  console.log('handle2')
})
```

---
