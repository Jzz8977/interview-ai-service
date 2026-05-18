---
id: "fe-2198"
title: "input元素size属性和width 的区别是什么？"
issue_number: 2198
issue_url: "https://github.com/haizlin/fe-interview/issues/2198"
labels: ["html"]
created_at: "2020-04-06T20:36:43Z"
direction: "frontend"
category: "html"
---

# input元素size属性和width 的区别是什么？

## 题目原文（来自 Issue #2198）

第357天 input元素size属性和width 的区别是什么？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@Ari-ZH，1 👍）

size:在MDN的定义：
> 控件的初始大小。以像素为单位。但当type  属性为text 或 password时, 它表示输入的字符的长度。从HTML5开始, 此属性仅适用于当 type 属性为 text, search, tel, url, email,或 password；否则会被忽略。 此外，它的值必须大于0。 如果未指定大小，则使用默认值20。 HTML5 概述 "用户代理应该确保至少大部分字符是可见的", 但是不同的字符的用不同的字体表示可能会导致宽度不同。在某些浏览器中，一串带有x的字符即使定义了到x的大小也将显示不完整。 。

而width应该是指的是css行内式，HTML5的input中也有对应width的属性
>如果type属性的值是image，这个属性定义了按钮图片的宽度。

如果 size 和 style='width：xx' 同时使用的时候，最终由 style='width：xx' 来决定。

---
