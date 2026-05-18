---
id: "fe-1142"
title: "说下你对柯里化函数(currying)的理解，它有什么运用场景？"
issue_number: 1142
issue_url: "https://github.com/haizlin/fe-interview/issues/1142"
labels: ["js"]
created_at: "2019-09-01T20:35:37Z"
direction: "frontend"
category: "js"
---

# 说下你对柯里化函数(currying)的理解，它有什么运用场景？

## 题目原文（来自 Issue #1142）

第139天 说下你对柯里化函数(currying)的理解，它有什么运用场景？

## 社区答案（7 条评论）

### 答案 1（@LinStan，9 👍）

柯里化指的是将一个接受多个参数的函数转为一次只接受一个参数的函数，将已接受的参数保存起来，返回接受剩余参数的新函数，当传入参数个数之和等于被柯里化的原函数的参数个数，返回计算结果。   
这样可以使得函数变成只接受一个参数，返回一个值的状态，降低了编程复杂性。
```
function curry (fn) {
  const ctx = this;
  function inner (...args) {
    if (args.length === fn.length) 
    {
        return fn.call(ctx, ...args);
    }
    return (...innerArgs) => inner.call(ctx, ...args, ...innerArgs);
  }
  return inner;
}
```

---

### 答案 2（@NicholasBaiYa，4 👍）

函数柯里化指的是将能够接收多个参数的函数转化为接收单一参数的函数，并且返回接收余下参数且返回结果的新函数的技术。
eg: 
```javascript
const add = x => y => x + y
let add5 = add(5)
add5(5) // 10
add(1)(2) // 3
```

---

### 答案 3（@EmiyaYang，0 👍）

Function.prototype.length 返回形参个数, 这个知识点我现在才知道?

---

### 答案 4（@mwangshuxin，0 👍）

太菜了 之前我都木有了解过 😂

---

### 答案 5（@haizhilin2013，0 👍）

@mwangshuxin 正好借此机会学习下

---

### 答案 6（@ustchcl，0 👍）

> 柯里化指的是将一个接受多个参数的函数转为一次只接受一个参数的函数，将已接受的参数保存起来，返回接受剩余参数的新函数，当传入参数个数之和等于被柯里化的原函数的参数个数，返回计算结果。
> 这样可以使得函数变成只接受一个参数，返回一个值的状态，降低了编程复杂性。
> 
> ```
> function curry (fn) {
>   const ctx = this;
>   function inner (...args) {
>     if (args.length === fn.length) 
>     {
>         return fn.call(ctx, ...args);
>     }
>     return (...innerArgs) => inner.call(ctx, ...args, ...innerArgs);
>   }
>   return inner;
> }
> ```

不是降低复杂性哦. 最早Curry是为了解决多参数函数在lamda演算里面表达问题. 
现在js里面使用主要是为了函数复用.

---

### 答案 7（@xiaoqiangz，0 👍）

柯里化函数是将一个接收多个参数的函数变成接收单一参数的函数，并且返回接收余下参数且返回结果的新函数。
使用场景：避免每次调用重复传参。

---
