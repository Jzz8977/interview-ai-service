---
id: "fe-2388"
title: "在不支持js的浏览器中如何隐藏JavaScript代码？"
issue_number: 2388
issue_url: "https://github.com/haizlin/fe-interview/issues/2388"
labels: ["js"]
created_at: "2020-05-16T20:39:46Z"
direction: "frontend"
category: "js"
---

# 在不支持js的浏览器中如何隐藏JavaScript代码？

## 题目原文（来自 Issue #2388）

第397天 在不支持js的浏览器中如何隐藏JavaScript代码？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@zhaofeipeter，1 👍）

在&lt;script&gt;标签之后的代码中添加“&lt;!-– ”，不带引号。<br />在&lt;/script&gt;标签之前添加“// –-&gt;”,代码中没有引号。<br />旧浏览器现在将JavaScript代码视为一个长的HTML注释。而支持JavaScript的浏览器则将“&lt;! – ”和“// – &gt;”作为一行注释。<br />如：<br />&lt;script&gt;&lt;!--<br />alert();<br />// --&gt;&lt;/script&gt;

---
