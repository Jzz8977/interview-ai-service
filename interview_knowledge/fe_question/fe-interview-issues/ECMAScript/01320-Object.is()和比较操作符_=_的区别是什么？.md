---
id: "fe-1320"
title: "Object.is()和比较操作符\"=\"的区别是什么？"
issue_number: 1320
issue_url: "https://github.com/haizlin/fe-interview/issues/1320"
labels: ["ECMAScript"]
created_at: "2019-10-07T10:33:01Z"
direction: "frontend"
category: "ECMAScript"
---

# Object.is()和比较操作符"="的区别是什么？

## 题目原文（来自 Issue #1320）

Object.is()和比较操作符"="的区别是什么？

## 社区答案（3 条评论）

### 答案 1（@zhaofeipeter，3 👍）

Object.is()类似于===，但在三等号判等的基础上特别处理了 NaN 、-0 和 +0 ，保证 -0 和 +0 不再相同，但 Object.is(NaN, NaN) 会返回 true。

---

### 答案 2（@cheetooo，0 👍）

比较运算符不是“==”和“===”？“=”是赋值运算符

---

### 答案 3（@Cai-zhiji，0 👍）

# 处理特殊值的方式不同
- === 比较操作符执行严格相等比较，它在比较时会考虑值和类型，如果两个值类型不同，它们会被视为不相等。它可以处理除 NaN 之外的所有特殊值。
- Object.is() 方法执行同值相等比较，它在比较时会考虑值的特殊情况。它可以处理 NaN、+0 和 -0 的特殊情况。
# 处理Nan的方式不同步
- === 比较操作符在比较 NaN 时会返回 false，即使两个 NaN 值相互比较也会得到 false。
- Object.is() 方法在比较 NaN 时会返回 true，即两个 NaN 值相互比较也会得到 true。

---
