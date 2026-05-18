---
id: "fe-1866"
title: "setTimeout和setInterval有什么区别呢？"
issue_number: 1866
issue_url: "https://github.com/haizlin/fe-interview/issues/1866"
labels: ["js"]
created_at: "2020-02-05T20:40:03Z"
direction: "frontend"
category: "js"
---

# setTimeout和setInterval有什么区别呢？

## 题目原文（来自 Issue #1866）

第296天 setTimeout和setInterval有什么区别呢？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@NieShiyi，0 👍）

- setTimeout(fn,t),超时调用，超过时间t，就执行fn，只调用一次。
- setInterval(fn,t),间歇调用，调用周期t，执行fn，可循环调用多次。

二者调用后，均返回一个**数值ID**，此ID是计划执行代码的唯一标识符，可以通过它来**取消尚未执行的调用**。**`clearTimeout(id)`和`clearInterval(id)`**。**取消间歇调用的重要性要远远高于取消超时调用**，因为在不加干涉的情况下，间歇调用将会一直执行到页面卸载。

---

### 答案 2（@bozaigao，0 👍）

setTimeout只执行一次，而setInterval可以一直执行，setTimeout可以模拟setInterval操作：
```js
function timeFun() {
    setTimeout(() => {
        timeFun()
        console.log('setTimeout');
    }, 1000)
}

setTimeout(() => {
    timeFun()
}, 1000)
```
在模拟的时候可以在内部根据逻辑判断终止循环执行，而setInterval必须通过手动通过clearInterval才能终止循环执行。

---

### 答案 3（@xiaoqiangz，0 👍）

setTimeout 只执行一次，setInterval 没有终止会一直执行

---
