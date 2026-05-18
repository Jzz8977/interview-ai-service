---
id: "fe-96"
title: "说说你对arguments的理解，它是数组吗？"
issue_number: 96
issue_url: "https://github.com/haizlin/fe-interview/issues/96"
labels: ["js"]
created_at: "2019-05-12T20:38:34Z"
direction: "frontend"
category: "js"
---

# 说说你对arguments的理解，它是数组吗？

## 题目原文（来自 Issue #96）

第27天 说说你对arguments的理解，它是数组吗？

## 社区答案（23 条评论）

### 答案 1（@zhangkuibao，9 👍）

            1.实参列表,是类数组,不是数组
            2.是传入参数的一个镜像(浅拷贝)
            3.arguments.callee是函数本身, 严格模式禁用arguments.callee

---

### 答案 2（@Amour1688，5 👍）

`arguments`是一个对象。

js不能像java一样实现重载，`arguments`对象可以模拟重载。

js中每个函数都会有`arguments`这个实例，它引用着函数的实参，可以用数组下标的方式"[]"引用`arguments`的元素。`arguments.length`为函数实参个数，`arguments.callee`引用函数自身。

arguments他的特性和使用方法

特性：

1.arguments对象和Function是分不开的。

2.因为arguments这个对象不能显式创建。

3.arguments对象只有函数开始时才可用。

使用方法：

虽然arguments对象并不是一个数组，但是访问单个参数的方式与访问数组元素的方式相同

例如：

arguments[0],arguments[1]...

---

### 答案 3（@blueRoach，2 👍）

- 是一个类数组，有下标有length
- arguments.callee指向函数本身，但是严格模式下禁用此属性
- 转换为数组的方法

[...arguments]
Array.from(arguments)
[].slice.call(arguments)

---

### 答案 4（@tiu5，1 👍）

arguments 不是数组，是类数组。
类数组 转 数组的方法有
- [...arguments]
- Array.from(arguments)
- Array.prototype.slice.call(arguments)


---

### 答案 5（@grepug，0 👍）

object like array

---

### 答案 6（@buzhanhua，0 👍）

arguments并不是一个数组， 但是它有length属性以及可以以下标的形式取值

---

### 答案 7（@tzjoke，0 👍）

用来获取函数参数 `[].slice.call(arguments)`

es6 显式提供 `function foo(...args){}`

arguments.callee 在匿名函数中指向这个函数

---

### 答案 8（@myprelude，0 👍）

* arguments
不是数组，但是它有数组类似的length属性 可以通过 Arrary.from(arguments) 转化为数组。也可以通过Arrary.prototype.foEach.call(argunment),
* Arrary.from
能够转化类数组对象成为数组 

---

### 答案 9（@DarthVaderrr，0 👍）

严格模式禁用了arguments.callee

---

### 答案 10（@getanimation，0 👍）

arguments是个伪数组，它有数组的length以及下标取值；但是它不能用数组的一些方法,例如：Array.push（）之类的

---
