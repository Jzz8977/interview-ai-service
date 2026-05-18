---
id: "fe-1132"
title: "如何让textarea高度自适应呢？"
issue_number: 1132
issue_url: "https://github.com/haizlin/fe-interview/issues/1132"
labels: ["html"]
created_at: "2019-08-30T20:34:05Z"
direction: "frontend"
category: "html"
---

# 如何让textarea高度自适应呢？

## 题目原文（来自 Issue #1132）

第137天 如何让textarea高度自适应呢？

## 社区答案（4 条评论）

### 答案 1（@LinStan，0 👍）

使用div的contenteditable属性模拟textarea，通过设定min-height   然后用高度慢慢撑高区域。


---

### 答案 2（@dragon8github，0 👍）

使用 div contenteditable 模拟的代价实在太大了。

推荐看看 ant-design 和 elementUI 的源码设计即可。

https://github.com/ElemeFE/element/blob/dev/packages/input/src/calcTextareaHeight.js#L73

https://github.com/ant-design/ant-design/blob/master/components/input/calculateNodeHeight.tsx#L88


---

### 答案 3（@whitesky1225，0 👍）

用UI框架用习惯了，能想到的就是看框架源码。。

---

### 答案 4（@tao7544，0 👍）

监听 input 事件，元素高度 = 元素可滚动高度

---
