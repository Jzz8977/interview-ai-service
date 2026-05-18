---
id: "fe-3510"
title: "请解释下什么是softbind，并实现一个softbind"
issue_number: 3510
issue_url: "https://github.com/haizlin/fe-interview/issues/3510"
labels: ["js"]
created_at: "2021-01-31T20:39:40Z"
direction: "frontend"
category: "js"
---

# 请解释下什么是softbind，并实现一个softbind

## 题目原文（来自 Issue #3510）

第657天 请解释下什么是softbind，并实现一个softbind
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@xujs0813，3 👍）

### bind
使用 bind 生成的函数，内部 this 的指向是不变的，即使使用 call / apply 调用也不行。
### softbind
softbind 生成的函数，在没有调用者时，内部 this 指向绑定对象，与 bind 表现一致。
当有调用者时，指向当前调用对象，这与普通函数一致。

Function.prototype._softbind = function(ctx, ...payload){
    let fun = this
    return function bind(){
        let g = typeof window === 'undefined' ? global : window
        let _this = (!this || this === g) ? ctx : this 
        return fun.apply(_this,[...payload, ...arguments])
    }
}

---
