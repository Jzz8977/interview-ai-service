---
id: "fe-3253"
title: "写出js各类型转化为Boolean的值分别是什么？及转化的规则是什么？"
issue_number: 3253
issue_url: "https://github.com/haizlin/fe-interview/issues/3253"
labels: ["js"]
created_at: "2020-11-30T20:39:51Z"
direction: "frontend"
category: "js"
---

# 写出js各类型转化为Boolean的值分别是什么？及转化的规则是什么？

## 题目原文（来自 Issue #3253）

第595天 写出js各类型转化为Boolean的值分别是什么？及转化的规则是什么？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（4 条评论）

### 答案 1（@wheatup，3 👍）

|类型|值|
|-|-|
|Number|除`0`和`NaN`以外为`true`|
|String|非空为`true`|
|Boolean|`true`为`true`|
|Undefined|`false`|
|Null|`false`|
|Object|除`document.all`以外为`true`|
|Function|`true`|
|Symbol|`true`|
|BigInt|除`0n`以外为`true`|


---

### 答案 2（@canvascat，1 👍）

划重点:  `Boolean(document.all)`  的值为 `false`

---

### 答案 3（@Kaviilee，0 👍）

JavaScript中，只有 6 种值可以被转换为false，其余都会被转换成 true。
```js
console.log(Boolean(undefined)) // false
console.log(Boolean(null)) // false
console.log(Boolean(+0)) // false
console.log(Boolean(-0)) // false
console.log(Boolean(NaN)) // false
console.log(Boolean("")) // false
```
所有对象转为布尔值都会是 true


---

### 答案 4（@dannyChyang，0 👍）

### 值转布尔

除了以下几种原始值会被转为false，其余都是true
- 0（+0、-0）
- undefined
- null
- 空字符串
- NaN
### 引用转布尔
返回true

---
