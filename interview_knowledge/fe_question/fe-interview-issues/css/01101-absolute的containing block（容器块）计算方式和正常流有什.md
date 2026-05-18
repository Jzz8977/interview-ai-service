---
id: "fe-1101"
title: "absolute的containing block（容器块）计算方式和正常流有什么区别？"
issue_number: 1101
issue_url: "https://github.com/haizlin/fe-interview/issues/1101"
labels: ["css"]
created_at: "2019-08-22T21:27:13Z"
direction: "frontend"
category: "css"
---

# absolute的containing block（容器块）计算方式和正常流有什么区别？

## 题目原文（来自 Issue #1101）

第129天 absolute的containing block（容器块）计算方式和正常流有什么区别？

## 社区答案（2 条评论）

### 答案 1（@LinStan，1 👍）

absolute会先向上找到第一个position不为static或者fixed的祖先元素，然后根据该祖先元素的display属性分类讨论。
如果为块级元素，则为该块级元素的padding box。
如果为行内元素，则为包含该祖先元素内所有行内元素的padding box

如果是正常流，其中元素的containing block是其最近的块级元素的content box

---

### 答案 2（@lovae，0 👍）

一个containing block把我问懵了，百度了下原来就是相对父元素怎么定位的。absolute会脱离正常的文档流，去向上找最近的、position属性不为static的父元素，如果找不到就是body，然后根据这个父元素去定位。而relative是不会脱离文档流，只是相对自身原本正常的文档流来定位的。

---
