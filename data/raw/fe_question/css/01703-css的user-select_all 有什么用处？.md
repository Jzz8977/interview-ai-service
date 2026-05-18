---
id: "fe-1703"
title: "css的user-select:all 有什么用处？"
issue_number: 1703
issue_url: "https://github.com/haizlin/fe-interview/issues/1703"
labels: ["css"]
created_at: "2019-12-27T20:38:08Z"
direction: "frontend"
category: "css"
---

# css的user-select:all 有什么用处？

## 题目原文（来自 Issue #1703）

第256天 css的user-select:all 有什么用处？
作者：cxwht
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@cxwht，0 👍）

这个属性能够控制用户能否选中文本 
可以看MDN中的说明
[MDN](https://developer.mozilla.org/zh-CN/docs/Web/CSS/user-select)

---

### 答案 2（@zhaofeipeter，0 👍）

none：
文本不能被选择
text：
可以选择文本
all：
当所有内容作为一个整体时可以被选择。如果双击或者在上下文上点击子元素，那么被选择的部分将是以该子元素向上回溯的最高祖先元素。
element：
可以选择文本，但选择范围受元素边界的约束

---

### 答案 3（@Wyt-GitHub8000，0 👍）

CSS 的 user-select: all 属性用于控制元素中的文本是否可被用户选中。当设置为 all 时，元素中的文本可以被用户全选，包括文字和非文字内容，例如图片、链接等。这个属性在以下情况下有用处：

在一些网站中，为了方便用户复制粘贴文本，可以将一些内容设置为可选中，例如代码片段、文章内容等。
在一些 Web 应用程序中，可能需要让用户选择和复制一些元素中的信息，例如电子邮件中的地址或者电话号码等。
需要注意的是，user-select: all 属性可以被浏览器的默认设置或者用户自定义设置所覆盖，所以并不是所有浏览器都支持这个属性，也不是所有用户都能够选择元素中的内容。另外，这个属性的使用也需要慎重考虑，因为用户选择和复制内容的能力可能会对网站的版权和隐私产生影响。

---
