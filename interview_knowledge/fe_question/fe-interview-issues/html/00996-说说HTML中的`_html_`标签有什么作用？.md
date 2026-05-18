---
id: "fe-996"
title: "说说HTML中的`<html>`标签有什么作用？"
issue_number: 996
issue_url: "https://github.com/haizlin/fe-interview/issues/996"
labels: ["html"]
created_at: "2019-07-28T20:47:19Z"
direction: "frontend"
category: "html"
---

# 说说HTML中的`<html>`标签有什么作用？

## 题目原文（来自 Issue #996）

第104天 说说HTML中的`<html>`标签有什么作用？

## 社区答案（6 条评论）

### 答案 1（@jacob-lcs，0 👍）

`<html>` 元素定义了整个 HTML 文档。
这个元素拥有一个开始标签 `<html>`，以及一个结束标签 `</html>`，是为了告诉浏览器html从哪里开始，从哪里结束
元素内容是另一个 HTML 元素（body 元素）。

---

### 答案 2（@nowherebutup，0 👍）

- 它告诉浏览器这是一个HTML文档
- 它标识了文档开始和结束的位置
- 它是最外层的标签

---

### 答案 3（@LinStan，0 👍）

供浏览器识别这是一个HTML文档
标识了HTML文档的头尾
是HTML文件的根元素
H5之后可以通过设置html的manifest属性来实现离线缓存
可以通过设置lang属性来设置页面的语言，常用的有zh和en

---

### 答案 4（@dondonZh，0 👍）

告诉浏览器这是 html文档按照html代码解析


---

### 答案 5（@EragonBubble，0 👍）

> 
    <html> 告知浏览器其自身是一个 HTML 文档。
    <html> 与 </html> 标签限定了文档的开始点和结束点，在它们之间是文档的头部和主体。

---

### 答案 6（@kruzabc，0 👍）

`html` 对应  js的  `document.documentElement`
`head` 对应  js的  `document.head`
`body` 对应  js的  `document.body`
所有的`script` 对应js的  `document.scripts`
所有的`img` 对应js的  `document.imgs`

---
