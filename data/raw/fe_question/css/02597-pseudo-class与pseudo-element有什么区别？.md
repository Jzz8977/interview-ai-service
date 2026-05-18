---
id: "fe-2597"
title: "pseudo-class与pseudo-element有什么区别？"
issue_number: 2597
issue_url: "https://github.com/haizlin/fe-interview/issues/2597"
labels: ["css"]
created_at: "2020-07-03T20:38:31Z"
direction: "frontend"
category: "css"
---

# pseudo-class与pseudo-element有什么区别？

## 题目原文（来自 Issue #2597）

第445天 pseudo-class与pseudo-element有什么区别？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@zhaofeipeter，1 👍）

伪类表示已存在的某个元素处于某种状态，但是通过dom树又无法表示这种状态，就可以通过伪类来为其添加样式。例如a元素的:hover, :active等

伪元素主要是用来创建一些不存在原有dom结构树种的元素，例如：用::before和::after在一些存在的元素前后添加文字样式等，这些被添加的内容会以具体的UI显示出来，被用户所看到的，这些内容不会改变文档的内容，不会出现在DOM中，不可复制，仅仅是在CSS渲染层加入。CSS3中建议使用::表示伪元素，如：div::before。

---
