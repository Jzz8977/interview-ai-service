---
id: "fe-2013"
title: "请说说commonJS模块与ES模块的差异有哪些？"
issue_number: 2013
issue_url: "https://github.com/haizlin/fe-interview/issues/2013"
labels: ["js"]
created_at: "2020-03-05T20:56:33Z"
direction: "frontend"
category: "js"
---

# 请说说commonJS模块与ES模块的差异有哪些？

## 题目原文（来自 Issue #2013）

第325天 请说说commonJS模块与ES模块的差异有哪些？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@longhui520，0 👍）

 - CommonJS模块输出的是一个值的复制，ES6模块输出的是值得引用。
 - CommonJS模块是运行时加载，ES6模块是编译时输出接口。
 - [参考资料](https://blog.csdn.net/qq_41805715/article/details/84969341)

---

### 答案 2（@liaoqinhui01，0 👍）

CommonJS模块输出的是一个值的复制，ES6模块输出的是值得引用。
CommonJS模块是运行时加载，ES6模块是编译时输出接口。
第二个差异是因为CommonJS加载的是一个对象（即module.export属性），该对象只有在脚本运行结束时才会生成。而ES6模块不是对象，它的对外接口是一种静态定义，在代码静态解析阶段就会生成。
CommonJS模块输出的是值的复制，也就是说，一旦输出一个值，模块内部的变化就影响不到这个值。

---

### 答案 3（@xiaoqiangz，0 👍）

1. CommonJS输出的是值的拷贝，ES Module输出的是值的引用

2. CommonJS是运行时加载（module.exports），ES Module是编译时输出接口

3. CommonJS的require（）是同步加载模块，ESModule的import是异步加载模块，静态编译时加载，有独立的模块依赖解析

4. CommonJS模块的顶层this指向当前模块，ES6模块中，顶层this指向undefined

---
