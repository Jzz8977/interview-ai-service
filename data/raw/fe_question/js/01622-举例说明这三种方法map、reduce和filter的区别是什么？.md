---
id: "fe-1622"
title: "举例说明这三种方法map、reduce和filter的区别是什么？"
issue_number: 1622
issue_url: "https://github.com/haizlin/fe-interview/issues/1622"
labels: ["js"]
created_at: "2019-12-08T20:39:08Z"
direction: "frontend"
category: "js"
---

# 举例说明这三种方法map、reduce和filter的区别是什么？

## 题目原文（来自 Issue #1622）

第237天 举例说明这三种方法map、reduce和filter的区别是什么？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@wheatup，5 👍）

* map
> 根据已有数组的每个元素生成一个长度相同的另一个元素。
```javascript
[1, 2, 3].map(e => e * 2);	// [2, 4, 6]
```

* reduce
> 遍历一个数组的所有元素与上一次遍历的结果，最终生成一个对象。
```javascript
[1, 2, 3].reduce((acc = 0, e) => acc + e);	// 6
```
* filter
> 根据条件过滤一个数组，将满足条件的元素存入一个新的数组中。
```javascript
[1, 2, 3].filter(e => e % 2 === 1);	// [1, 3]
```

---

### 答案 2（@xiaoqiangz，0 👍）

map: 遍历数组，执行回调，返回一个新数组
[2, 3, 4].map( a => a + 2)  // 6,5,6
reduce: 方法对数组中的每个元素按序执行一个由您提供的 reducer 函数，每一次运行 reducer 会将先前元素的计算结果作为参数传入，最后将其结果汇总为单个返回值。
[2,3,4].reduce((a, b) => a + b, 10) // 19
filter: 过滤数组，返回满足条件的元素并返回一个新数组
[2,3,4].filter(a => a > 2) // 3,4

---
