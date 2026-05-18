---
id: "fe-2440"
title: "pre与xmp标签有什么区别？"
issue_number: 2440
issue_url: "https://github.com/haizlin/fe-interview/issues/2440"
labels: ["html"]
created_at: "2020-05-28T20:37:14Z"
direction: "frontend"
category: "html"
---

# pre与xmp标签有什么区别？

## 题目原文（来自 Issue #2440）

第409天 pre与xmp标签有什么区别？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@c-simon77，0 👍）

xmp的标签，会复把抱在内部的html片段当作字符串输出（此标签已废弃）
`<pre></pre>` 标签，可以在保留原来文本格式的基础制上让文本在页面上显示出来
`<pre> 标签中的特殊符号被转换为符号实体，比如 "&lt;" 代表 "<"，"&gt;" 代表 ">"。`

xmp
`<xmp>
    <div>xmp</div>
</xmp>`
//输出
`<div>xmp</div>`
 
 
pre
`<pre>
    <strong>pre</strong>
</pre>`
//输出
加粗的pre

---

### 答案 2（@zhaofeipeter，0 👍）

1、pre标签：按原样输出，保留所有的空格和换行符。
2、xmp标签：会把内部的html片段当作字符串输出

---
