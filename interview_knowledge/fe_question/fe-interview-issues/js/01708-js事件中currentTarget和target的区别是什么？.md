---
id: "fe-1708"
title: "js事件中currentTarget和target的区别是什么？"
issue_number: 1708
issue_url: "https://github.com/haizlin/fe-interview/issues/1708"
labels: ["js"]
created_at: "2019-12-28T20:39:41Z"
direction: "frontend"
category: "js"
---

# js事件中currentTarget和target的区别是什么？

## 题目原文（来自 Issue #1708）

第257天 js事件中currentTarget和target的区别是什么？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@mater1996，1 👍）

Event 接口的只读属性 currentTarget 表示的，标识是当事件沿着 DOM 触发时事件的当前目标。它总是指向事件绑定的元素，而 Event.target 则是事件触发的元素。

---

### 答案 2（@xiaoqiangz，0 👍）

currentTarget: 当事件沿着 DOM 触发时事件的当前目标。它总是指向事件绑定的元素，而 [Event.target](https://developer.mozilla.org/zh-CN/docs/Web/API/Event/target) 则是事件触发的元素。

---

### 答案 3（@Wyt-GitHub8000，0 👍）

在 JavaScript 中，事件对象包含了一些重要的属性，其中包括 currentTarget 和 target 两个属性，它们的区别如下：

currentTarget：事件绑定的元素，即事件当前所在的目标元素。它始终指向事件绑定的元素，不会随着事件的冒泡而改变。通常在事件处理函数中使用 currentTarget 来引用所绑定的元素。

target：事件的目标元素，即事件最初发生的元素。它可能与事件绑定的元素不同，因为事件可能发生在绑定元素的子元素或后代元素上。通常在事件处理函数中使用 target 来引用事件的目标元素。

---
