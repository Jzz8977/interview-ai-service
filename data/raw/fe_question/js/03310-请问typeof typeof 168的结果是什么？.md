---
id: "fe-3310"
title: "请问typeof typeof 168的结果是什么？"
issue_number: 3310
issue_url: "https://github.com/haizlin/fe-interview/issues/3310"
labels: ["js"]
created_at: "2020-12-14T20:49:42Z"
direction: "frontend"
category: "js"
---

# 请问typeof typeof 168的结果是什么？

## 题目原文（来自 Issue #3310）

第609天 请问typeof typeof 168的结果是什么？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（5 条评论）

### 答案 1（@Cool-Star，0 👍）

string

---

### 答案 2（@thainl，0 👍）

typeof 得到的结果类型为字符串类型,，所以最终结果为：
"string"

---

### 答案 3（@jpf904652237，0 👍）

string

---

### 答案 4（@1684838553，0 👍）

typeof typeof 168
=>   typeof "number"
=>   string

---

### 答案 5（@mohaixiao，0 👍）

typeof 168 返回的值是‘number’
typeof ‘number’的返回值是‘stirng’
所以typeof typeof 168 的结果是‘string’
```js
console.log(typeof 168); // number 
console.log(typeof typeof 168); // string
```

---
