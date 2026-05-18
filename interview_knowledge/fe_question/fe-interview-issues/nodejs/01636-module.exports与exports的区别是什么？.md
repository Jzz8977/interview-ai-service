---
id: "fe-1636"
title: "module.exports与exports的区别是什么？"
issue_number: 1636
issue_url: "https://github.com/haizlin/fe-interview/issues/1636"
labels: ["NodeJs"]
created_at: "2019-12-10T21:14:37Z"
direction: "frontend"
category: "nodejs"
---

# module.exports与exports的区别是什么？

## 题目原文（来自 Issue #1636）

module.exports与exports的区别是什么？
作者：五月君
来源：https://github.com/Q-Angelo/Nodejs-Roadmap
#1302
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@zhaofeipeter，0 👍）

 exports  返回的是模块函数
 module.exports 返回的是模块对象本身，返回的是一个类

使用上的区别是
exports的方法可以直接调用
module.exports需要new对象之后才可以调用

 

---

### 答案 2（@zsasjy，0 👍）

CommonJS规范最终返回module.exports,
重新为exports赋值，不会该改变module.exports结果
exports与module.exports 指向同一引用空间




---

### 答案 3（@FeelyChau，0 👍）

看一下这篇文章：https://mp.weixin.qq.com/s/E9RSRWMo1_9_2W3yMzq95Q
关于 cjs 模块的相关知识就了然于胸了。

---
