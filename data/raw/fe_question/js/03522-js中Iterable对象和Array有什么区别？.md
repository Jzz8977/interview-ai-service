---
id: "fe-3522"
title: "js中Iterable对象和Array有什么区别？"
issue_number: 3522
issue_url: "https://github.com/haizlin/fe-interview/issues/3522"
labels: ["js"]
created_at: "2021-02-03T20:39:13Z"
direction: "frontend"
category: "js"
---

# js中Iterable对象和Array有什么区别？

## 题目原文（来自 Issue #3522）

第660天 js中Iterable对象和Array有什么区别？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（3 条评论）

### 答案 1（@longhui520，0 👍）

 - iterable对象是符合迭代器接口，可以通过 iterable.next()或者 for of 访问其中的元素
 - Array是特殊的iterable对象，除了itearable的方式不遍历外，还 提供了 for in foreach map等方式

---

### 答案 2（@JunlinZhu-Tommy，0 👍）

iterable协议定义: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols

Array 是内置iterable协议的可迭代对象，因为在原生实现了[Symbol.iterator]函数，除Array之外还有`Set, Map, String`等等内置实现iterable协议的可迭代对象．

> * iterable对象是符合迭代器接口，可以通过 iterable.next()或者 for of 访问其中的元素
> * Array是特殊的iterable对象，除了itearable的方式不遍历外，还 提供了 for in foreach map等方式

楼上回答可以通过iterable.next()或者for of访问元素稍有歧义，因为这是是通过调用可迭代对象的`@@iterator`方法产生的迭代器(iterator)的功能并不属于iterable.

具体解释
Whenever an object needs to be iterated (such as at the beginning of a for...of loop), its @@iterator method is called with no arguments, and the returned iterator is used to obtain the values to be iterated.







---

### 答案 3（@yanhuikang，0 👍）

| 特性                     | Iterable 对象                                 | Array                                      |
|--------------------------|-----------------------------------------------|--------------------------------------------|
| **访问方式**              | 必须通过 `Symbol.iterator` 迭代               | 通过索引访问元素（`arr[index]`）            |
| **是否有索引**            | 无索引                                        | 有数字索引                                  |
| **内置方法**              | 没有直接提供变换和操作数据的方法               | 提供丰富的内置方法（如 `map`、`filter` 等）  |
| **数据类型**              | 可以是任何类型的对象（包括用户自定义的对象）   | 专用于存储有序的元素集合                    |
| **遍历方式**              | 通过 `for...of` 或手动调用 `next()`            | 可以通过 `for...of`、`for` 循环或数组方法遍历 |
| **是否支持展开操作符**     | 支持，如果实现了 `Symbol.iterator`              | 支持                                        |
| **类型检查**              | 没有特定的构造函数，广泛存在于不同类型的对象中 | 通过 `Array.isArray()` 检查是否为数组       |


---
