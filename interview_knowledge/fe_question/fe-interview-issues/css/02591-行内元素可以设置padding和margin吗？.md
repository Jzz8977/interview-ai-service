---
id: "fe-2591"
title: "行内元素可以设置padding和margin吗？"
issue_number: 2591
issue_url: "https://github.com/haizlin/fe-interview/issues/2591"
labels: ["css"]
created_at: "2020-07-02T20:38:12Z"
direction: "frontend"
category: "css"
---

# 行内元素可以设置padding和margin吗？

## 题目原文（来自 Issue #2591）

第444天 行内元素可以设置padding和margin吗？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（4 条评论）

### 答案 1（@Dannyzn，1 👍）

行内元素的纵向padding和margin都是不考虑的，这是css规范定义的。 inline元素确实可以设置垂直方向的 padding 和 margin 值，但是 inline 元素的 margin 和 padding 的垂直方向上不产生边距效果，即不影响布局。

---

### 答案 2（@keeperLee，1 👍）

当然可以设置，直接手写一个span标签作为demo,试一下，然后看看f12的里面控制台的盒子模型。

---

### 答案 3（@longhui520，0 👍）

- 可以

---

### 答案 4（@xuewting，0 👍）

水平方向都可以设置，垂直方向都是无效的，而在padding的垂直方向进行设置可以产生表象，但不影响周围元素

---
