---
id: "fe-3595"
title: "javascript什么时候会占CPU？"
issue_number: 3595
issue_url: "https://github.com/haizlin/fe-interview/issues/3595"
labels: ["js"]
created_at: "2021-02-20T20:39:11Z"
direction: "frontend"
category: "js"
---

# javascript什么时候会占CPU？

## 题目原文（来自 Issue #3595）

第677天 javascript什么时候会占CPU？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（5 条评论）

### 答案 1（@lanli-shu，0 👍）

页面在浏览器打开的时候，产生重绘，js动画，以及定时器的时候

---

### 答案 2（@hyj443，0 👍）

JS动画，特别是涉及setTimeout，setInterval的

浏览器进行重绘时，挺占用CPU



---

### 答案 3（@pgYou，0 👍）

UI操作，计算密集型任务

---

### 答案 4（@xiaoqiangz，0 👍）

JS动画、页面重绘、计算耗时超长任务时。

---

### 答案 5（@Repeg，0 👍）

 循环和递归：如果你的 JavaScript 代码包含大量的循环或者递归调用，那么它可能会长时间占用 CPU。特别是如果循环次数很大或者递归调用深度很深，会导致代码长时间执行。

计算密集型任务：如果你的代码包含大量的数学计算、数据处理或者其他计算密集型任务，它可能会占用 CPU 较长时间。

事件循环：在浏览器环境中，JavaScript 是单线程执行的，它使用事件循环机制来处理异步任务。如果你的代码中有大量的同步任务或者长时间的计算操作，会导致事件循环被阻塞，其他任务无法及时执行，从而占用 CPU。

动画和渲染：在浏览器环境中，如果你的 JavaScript 代码包含大量的 DOM 操作、样式计算或者动画操作，会导致浏览器的渲染引擎长时间占用 CPU。

Web Workers：使用 Web Workers 可以在后台线程中执行 JavaScript 代码，这样可以避免阻塞主线程，但是后台线程的执行依然会占用 CPU 资源。

总的来说，JavaScript 会在需要执行大量计算、循环、DOM 操作或者其他 CPU 密集型任务的情况下占用 CPU。在编写代码时，应尽量避免长时间的同步操作，优化代码逻辑和性能，以减少 CPU 的占用。

---
