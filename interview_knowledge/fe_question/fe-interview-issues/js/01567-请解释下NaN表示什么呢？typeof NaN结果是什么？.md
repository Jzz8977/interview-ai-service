---
id: "fe-1567"
title: "请解释下NaN表示什么呢？typeof NaN结果是什么？"
issue_number: 1567
issue_url: "https://github.com/haizlin/fe-interview/issues/1567"
labels: ["js"]
created_at: "2019-11-25T20:39:22Z"
direction: "frontend"
category: "js"
---

# 请解释下NaN表示什么呢？typeof NaN结果是什么？

## 题目原文（来自 Issue #1567）

第224天 请解释下NaN表示什么呢？typeof NaN结果是什么？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（7 条评论）

### 答案 1（@NicholasBaiYa，0 👍）

NaN : not a number.

---

### 答案 2（@zeroone001，0 👍）

`typeof NaN === 'number'`

---

### 答案 3（@Jack-rainbow，0 👍）

NaN:: not number, ecma中规定了 NaN 是Number类型。
typeof NaN === ‘number’

---

### 答案 4（@Cleam，0 👍）

[点击查看MDN对NaN的解释说明](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/NaN)

## 判断一个值是否是NaN
等号运算符（== 和 ===） 不能被用来判断一个值是否是 NaN。必须使用 Number.isNaN() 或 isNaN() 函数。在执行自比较之中：NaN，也只有NaN，比较之中不等于它自己。
```javascript
NaN === NaN;        // false
Number.NaN === NaN; // false
isNaN(NaN);         // true
isNaN(Number.NaN);  // true

function valueIsNaN(v) { return v !== v; }
valueIsNaN(1);          // false
valueIsNaN(NaN);        // true
valueIsNaN(Number.NaN); // true
```

---

### 答案 5（@d4c-27，0 👍）

非数字  number

---

### 答案 6（@mohaixiao，0 👍）

NaN是“Not-A-Number” (非数值) 的缩写，用于表示本来要返回数值的操作失败了。是一个number类型。typeof NaN结果是‘number’

---

### 答案 7（@xiaoqiangz，0 👍）

不是一个数字，非Number。
'number'

---
