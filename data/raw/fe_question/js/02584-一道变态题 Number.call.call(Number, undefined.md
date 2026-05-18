---
id: "fe-2584"
title: "一道变态题 Number.call.call(Number, undefined, 0) 等于什么？"
issue_number: 2584
issue_url: "https://github.com/haizlin/fe-interview/issues/2584"
labels: ["js"]
created_at: "2020-06-30T20:39:45Z"
direction: "frontend"
category: "js"
---

# 一道变态题 Number.call.call(Number, undefined, 0) 等于什么？

## 题目原文（来自 Issue #2584）

第442天 一道变态题 Number.call.call(Number, undefined, 0) 等于什么？
作者：Q-Angelo
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)
Number.call(Number, undefined, 0) 等于什么？
Number.call.call(Number, undefined, 0) 等于什么？

## 社区答案（5 条评论）

### 答案 1（@HereChen，8 👍）

call 的第一个参数用于改变上下文，由于没有用到 `this`，第一个参数 Number 实际上没有用。

* `Number.call(Number, undefined, 0)` 等价于 `Number(undefined, 0)`，由于 Number 只会接受第一个参数。
* `Number.call.call(Number, undefined, 0)` 等价于 `Number.call(undefined, 0)`，也就是 `Number(0)`。

---

### 答案 2（@GuanLola，0 👍）

Number.call(Number, undefined, 0)  NAN
Number.call.call(Number, undefined, 0)  0

---

### 答案 3（@giggleCYT，0 👍）

NaN和0

---

### 答案 4（@WMWei，0 👍）

```
Number.call.call(Number, undefined, 0);
// 相当于
var f = Number.call;
f.call(Number, undefined, 0);  
// 再简化下就是
Number.call(undefined, 0); 
// 也就是
Number(0);
```

---

### 答案 5（@18334581089，0 👍）

1 Number()    只接受一个参数,不能转为数字就返回NaN
2 fun.call(that, ...args)  第一个参数是fun的this指向,后面的所有参数(args)作为参数传递给fun

```
Number.call.call(Number, undefined, 0)
=>
Number.call(undefined, 0)
=>
Number(0)
=>
// 0
```

3 Number貌似改变this指向没啥用,也不报错. 所以 Number 的 this 被 call 指向 undefined,不报错!!!
(个人理解)

---
