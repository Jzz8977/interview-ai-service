---
id: "fe-2398"
title: "DOM节点的根节点是不是body？"
issue_number: 2398
issue_url: "https://github.com/haizlin/fe-interview/issues/2398"
labels: ["html"]
created_at: "2020-05-19T20:36:30Z"
direction: "frontend"
category: "html"
---

# DOM节点的根节点是不是body？

## 题目原文（来自 Issue #2398）

第400天 DOM节点的根节点是不是body？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（6 条评论）

### 答案 1（@HappyLittleFish，1 👍）

文档对象模型 (DOM) 是HTML和XML文档的编程接口。它提供了对文档的结构化的表述，并定义了一种方式可以使从程序中对该结构进行访问，从而改变文档的结构，样式和内容。DOM 将文档解析为一个由节点和对象（包含属性和方法的对象）组成的结构集合。简言之，它会将web页面和脚本或程序语言连接起来。在文档中的每个元素— 包括整个文档，文档头部， 文档中的表格，表头，表格中的文本 — 都是文档所属于的文档对象模型（DOM）的一部分，因此它们可以使用DOM和一个脚本语言如 JavaScript，来访问和处理。
文档对象模型（DOM）提供了对同一份文档的另一种表现，存储和操作的方式。 DOM是web页面的完全的面向对象表述，它能够使用如 JavaScript等脚本语言进行修改。
DOM的根节点是document对象，即html标签。
详情可见：https://developer.mozilla.org/zh-CN/docs/Web/API/Document_Object_Model/Introduction

---

### 答案 2（@jsThin，0 👍）

根节点是HTML

---

### 答案 3（@liulinmei，0 👍）

不是，根节点是html
https://www.w3school.com.cn/htmldom/dom_nodes.asp

---

### 答案 4（@imRz1015，0 👍）

body不是，body和head标签属于同级，往上还有html标签属于根节点

---

### 答案 5（@HappyLeiLei，0 👍）

不是 ，根节点是 html

---

### 答案 6（@bozaigao，0 👍）

html

---
