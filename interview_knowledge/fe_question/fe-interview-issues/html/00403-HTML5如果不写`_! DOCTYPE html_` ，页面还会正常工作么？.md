---
id: "fe-403"
title: "HTML5如果不写`<! DOCTYPE html>` ，页面还会正常工作么？"
issue_number: 403
issue_url: "https://github.com/haizlin/fe-interview/issues/403"
labels: ["html"]
created_at: "2019-06-20T21:04:39Z"
direction: "frontend"
category: "html"
---

# HTML5如果不写`<! DOCTYPE html>` ，页面还会正常工作么？

## 题目原文（来自 Issue #403）

第66天 HTML5如果不写`<! DOCTYPE html>` ，页面还会正常工作么？

## 社区答案（3 条评论）

### 答案 1（@yxkhaha，3 👍）

* 页面添加了<! DOCTYPE html>说明该页面采用了W3C标准，如果不加则页面会根据浏览器自身的解析标准来解析，这可能会导致页面在不同的浏览器呈现出不同的效果。

---

### 答案 2（@smile-2008，3 👍）

> * 页面添加了<! DOCTYPE html>说明该页面采用了W3C标准，如果不加则页面会根据浏览器自身的解析标准来解析，这可能会导致页面在不同的浏览器呈现出不同的效果。



---

### 答案 3（@wenyejie，0 👍）

会啊! 只是有时候不是按照你想的那种情况来工作, 不过浏览器认为那是正常的
`doctype`就是声明文档类型, 它的影响范围包括HTML, CSS, DOM, 等
如果不声明文档类型, 浏览器就会按照自己的理解(规则)默认帮你声明一种类型. 具体看浏览器行为

---
