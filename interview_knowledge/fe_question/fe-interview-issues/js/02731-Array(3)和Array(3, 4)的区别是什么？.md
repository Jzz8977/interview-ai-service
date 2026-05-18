---
id: "fe-2731"
title: "Array(3)和Array(3, 4)的区别是什么？"
issue_number: 2731
issue_url: "https://github.com/haizlin/fe-interview/issues/2731"
labels: ["js"]
created_at: "2020-08-03T20:39:14Z"
direction: "frontend"
category: "js"
---

# Array(3)和Array(3, 4)的区别是什么？

## 题目原文（来自 Issue #2731）

第476天 Array(3)和Array(3, 4)的区别是什么？
作者：霖呆呆
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)
### Array(3)和Array(3, 4)的区别？

```javascript
console.log(Array(3))
console.log(Array(3, 4))

console.log(new Array(3))
console.log(new Array(3, 4))

console.log(Array.of(3))
console.log(Array.of(3, 4))
```

**考察知识点：**

- `Array()`和`new Array()`
- `Array()`参数个数不同时的不同表现
- `Array.of()`的作用

## 社区答案（4 条评论）

### 答案 1（@Joevin-Tang，1 👍）

1. Array和new Array的执行结果一样
2. Array(3) => [empty x3] 一个参数的时候创建一个长度为3的空数组
3. Array(3, 4) => [3, 4] 大于一个参数的时候则把参数作为元素创建一个长度可变数组
4. Array.of(3) => [3] 创建一个具有可变数量参数的新数组实例，而不考虑参数的数量或类型。

---

### 答案 2（@dingx1an，0 👍）

length=3的空数组
[3,4]
length=3的空数组
[3,4]
[3]
[3,4]

---

### 答案 3（@ruihengChe，0 👍）

Array(3)是说明数组的元素个数是3个，元素的值都是undefined；
Arraty(3,4)是说数组的元素是3和4；
如果只有一个参数，意思就是数组元素的个数，
如果是两个或两个以上的参数，那这几个参数就是数组的元素。

---

### 答案 4（@Supremeyh，0 👍）

```
 Array(3)  // [empty × 3]
 Array(3, 4)  // [3, 4]
 Array.of(3)  // [3]
 Array.of(3, 4) // []3, 4

Array(3) 创建一个长度为3的空位(为empty， 非undefined)数组
Array.of(3) 创建一个具有可变数量参数3的新数组实例，而不考虑参数的数量或类型
```

---
