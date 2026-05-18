---
id: "fe-2903"
title: "fixed定位脱离文档流与float有什么区别？"
issue_number: 2903
issue_url: "https://github.com/haizlin/fe-interview/issues/2903"
labels: ["css"]
created_at: "2020-09-13T20:39:12Z"
direction: "frontend"
category: "css"
---

# fixed定位脱离文档流与float有什么区别？

## 题目原文（来自 Issue #2903）

第517天 fixed定位脱离文档流与float有什么区别？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@xiaada，0 👍）

使用float脱离文档流时，其他盒子会无视这个元素，但其他盒子内的文本依然会为这个元素让出位置，环绕在周围；而对于使用absolute、fixed的position脱离文档流的元素，其他盒子内的文本都会无视它。

---

### 答案 2（@wsz7777，0 👍）

文档流的概念非常有意思，当时我记得我学css这块的时候有`完全脱离`和`半脱离`两个概念。完全脱离指的是，其他元素均无视这个盒子，这个盒子的行为也影响不到其他内容了。而半脱离的概念是在有限的范围内对脱离。float虽然是脱离文档流了，但所在位置是根据父级盒子的位置来确定的，并且是在排版的时候依然要占据文字排版的空间，fixed脱离，任何元素于他的位置都没有任何关系，并且不会影响文字排版区域

---
