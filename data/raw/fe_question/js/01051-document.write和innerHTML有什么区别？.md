---
id: "fe-1051"
title: "document.write和innerHTML有什么区别？"
issue_number: 1051
issue_url: "https://github.com/haizlin/fe-interview/issues/1051"
labels: ["js"]
created_at: "2019-08-10T20:33:12Z"
direction: "frontend"
category: "js"
---

# document.write和innerHTML有什么区别？

## 题目原文（来自 Issue #1051）

第117天 document.write和innerHTML有什么区别？

## 社区答案（6 条评论）

### 答案 1（@Konata9，7 👍）

`document.write()` 将需要展示的内容添加到 HTML 文档流中。对于一个已经加载完成的页面，`document.write()` 会重新绘制整个页面。自然其性能就不是很好。

`innerHTML` 是替换某个元素中的内容，简单地认为是 `<div></div>` 标签中间的内容。也即只会影响到所指定的元素。

参考文章：[document.write 和 innerHTML 的区别](http://www.fly63.com/article/detial/2163)


---

### 答案 2（@DarthVaderrr，1 👍）

发现一个有趣的现象 使用innerHTML注入脚本不会执行,因为文档已经渲染到了页面底部,由于script是隐藏元素 不会造成回流  也就不会执行   用write写入脚本会执行  因为整个文档都重新渲染了   但是不排除使用某种方法迫使;浏览器重新渲染注入的脚本

---

### 答案 3（@LinStan，0 👍）

document.write 是会对整个页面进行重绘。
innerHTML则是只对受影响的DOM元素进行重绘

---

### 答案 4（@NicholasBaiYa，0 👍）


document.write() :将一个文本字符串写入一个文档结构模型（DOM）里。
innerHTML :设置或获取HTML语法表示的元素的后代。
[https://developer.mozilla.org/zh-CN/docs/Web/API/Document/write](url)
[https://developer.mozilla.org/zh-CN/docs/Web/API/Element/innerHTML](url)

---

### 答案 5（@qp97vi，0 👍）

doucment.write()：将需要展示的内容添加到html文档流之中，重绘整个页面
innerHTML():替换某个元素的内容，只会影响所指定的元素。

---

### 答案 6（@xiaoqiangz，0 👍）

document.write()：重新绘制整个页面。
innerHTML() : 设置某元素的内容，如给div设置子元素。

---
