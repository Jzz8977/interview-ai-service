---
id: "fe-1739"
title: "你认为sass和less的最大区别是什么呢？你喜欢哪个？为什么？"
issue_number: 1739
issue_url: "https://github.com/haizlin/fe-interview/issues/1739"
labels: ["css"]
created_at: "2020-01-05T20:37:36Z"
direction: "frontend"
category: "css"
---

# 你认为sass和less的最大区别是什么呢？你喜欢哪个？为什么？

## 题目原文（来自 Issue #1739）

第265天 你认为sass和less的最大区别是什么呢？你喜欢哪个？为什么？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@forever-z-133，0 👍）

less 没有循环只有递归；
less 没有 if 只有 when；
sass 多个 `@function` 很棒，否则只能堆变量了；
less 拼接类名的字符串需加上 `~`；
应该还有很多内置方法的不同，但现在还没用到。

其实我更青睐 stylus，写 `flex: left center` 这种自定义属性，很简便很舒服，
但这种肯定会被加到全局里，多人合作时就很怕有人会乱玩了。所以用的最多的还是 sass。

另外，不用 mixin 会造成很多废代码，而 scss 需要加 `@include some($x)` 才行，
这个时候就觉得 less 很舒服了，`.some(@x)` 就行。
但是吧，less 的递归和条件玩起来真的不舒服，所以还是选了 sass。

---

### 答案 2（@forever-z-133，0 👍）

原来 less 在 3.x 还是有 if 和 each 的，百度到的文档未更新害人呀
较新文档：https://less.bootcss.com/functions/#list-functions-each

---

### 答案 3（@Wyt-GitHub8000，0 👍）

Sass和Less都是CSS预处理器，它们的作用是在CSS的基础上扩展了一些功能，使得CSS的编写更加高效、便捷和易维护。它们的最大区别主要在以下几个方面：

语法不同：Sass使用的是缩进式语法（也称为Sass格式），而Less使用的是类似CSS的语法（也称为Less格式）。

功能不同：Sass在功能方面比Less更强大，例如支持条件语句、循环语句等高级特性。

兼容性不同：Sass在使用时需要安装Ruby环境，而Less则可以直接使用JavaScript编写，因此在不同的环境下使用的难度有所不同。

至于我更喜欢哪一个，这要根据实际情况来定。如果需要更多的高级特性，那么我会选择Sass；如果项目简单，我会选择使用Less来快速编写CSS。总之，我认为掌握多个工具并善于根据实际情况选用最适合的工具才是最重要的。

---
