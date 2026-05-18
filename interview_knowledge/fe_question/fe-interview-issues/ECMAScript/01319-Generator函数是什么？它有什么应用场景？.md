---
id: "fe-1319"
title: "Generator函数是什么？它有什么应用场景？"
issue_number: 1319
issue_url: "https://github.com/haizlin/fe-interview/issues/1319"
labels: ["ECMAScript"]
created_at: "2019-10-07T10:32:41Z"
direction: "frontend"
category: "ECMAScript"
---

# Generator函数是什么？它有什么应用场景？

## 题目原文（来自 Issue #1319）

Generator函数是什么？它有什么应用场景？

## 社区答案（1 条评论）

### 答案 1（@Cai-zhiji，0 👍）

# gemerator函数的定义
Generator 函数是 ES6 引入的一种特殊函数，它可以被暂停和恢复执行，从而能够生成一系列的值。

Generator 函数通过使用 function* 声明，内部包含一个或多个 yield 表达式，用于定义生成器的每个阶段的返回值。通过调用 Generator 函数，我们可以获取一个返回的迭代器对象，该对象具有 next() 方法用于控制 Generator 函数的执行。

# 特点
## 暂停和恢复执行
Generator 函数可以通过 yield 关键字在每个阶段暂停执行，并通过调用迭代器的 next() 方法恢复执行。
## 可产生多个值
Generator 函数可以通过使用多个 yield 表达式，按需产生多个值。每次调用迭代器的 next() 方法，都会执行 Generator 函数的下一个 yield 表达式，生成一个新的值。
## 惰性计算
Generator 函数的执行是惰性的，只有在需要时才会执行，可以节省资源和提高效率。
## 可控制性执行流程
通过控制迭代器的 next() 方法，可以手动控制 Generator 函数的执行流程，传递参数给 next() 方法也可以影响 Generator 函数的执行结果。

# 使用场景
## 迭代器和惰性计算
Generator 函数可用于实现自定义的迭代器，可以按需生成和处理数据，避免一次性生成所有数据。这在处理大规模数据或无限数据流时特别有用。
## 异步编程
由于 Generator 函数的暂停和恢复特性，可以方便地实现异步编程，简化回调函数的使用，使异步代码更易读和维护。通过使用 yield 和 next() 方法的组合，可以实现顺序化的异步操作。
## 状态机
Generator 函数可以用作状态机的实现，通过 yield 表达式切换不同的状态，使得状态的切换和处理变得清晰和可控。
## 协程
Generator 函数可用于实现协程，即在单个线程中实现并发任务的执行，使得代码编写更加简洁和可读。

---
