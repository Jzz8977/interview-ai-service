---
id: "fe-1126"
title: "请解释下NaN === NaN的结果"
issue_number: 1126
issue_url: "https://github.com/haizlin/fe-interview/issues/1126"
labels: ["js"]
created_at: "2019-08-28T20:32:08Z"
direction: "frontend"
category: "js"
---

# 请解释下NaN === NaN的结果

## 题目原文（来自 Issue #1126）

第135天 请解释下NaN === NaN的结果

## 社区答案（9 条评论）

### 答案 1（@LinStan，6 👍）

```
NaN === NaN
//false
```
由于NaN 是not a number的缩写，其实不是指一个值，所有不属于数字的数据都可以归类于NaN。因此NaN不能等于自身。
```
Number('A')//NaN
Number('B')//NaN
```

---

### 答案 2（@NicholasBaiYa，1 👍）

``` javascript
NaN === NaN
// false
```
NaN不等于任何数包括他自己

---

### 答案 3（@Konata9，0 👍）

结果为 `false`。

任何涉及 `NaN` 的操作都会返回 `NaN`；`NaN` 不等于任何值，包括它自己。

参考文章：《JavaScript 高级程序设计》

---

### 答案 4（@qp97vi，0 👍）

结果为false
NaN不等于NaN  

---

### 答案 5（@viccowang，0 👍）

N--a--N 就是照镜子都不认识自己的那位.so  NaN !== NaN, NaN === Nobody

---

### 答案 6（@mwangshuxin，0 👍）

> N--a--N 就是照镜子都不认识自己的那位.so NaN !== NaN, NaN === Nobody

哈哈 这个解释很完美啊

---

### 答案 7（@whitesky1225，0 👍）

> ```
> NaN === NaN
> //false
> ```
> 
> 由于NaN 是not a number的缩写，其实不是指一个值，所有不属于数字的数据都可以归类于NaN。因此NaN不能等于自身。
> 
> ```
> Number('A')//NaN
> Number('B')//NaN
> ```

NaN不是一个值吗？那typeOf (NaN) === 'Number'，怎么解释？个人感觉它应该是一个不等于任何值的一个值，包括它自己

---

### 答案 8（@EragonBubble，0 👍）

NaN === NaN // false
NaN, Not a Number，表示是否属于number类型的一种状态: 是或否，而不是一个确切的值。

---

### 答案 9（@xiaoqiangz，0 👍）

false, NaN不等于任何值

---
