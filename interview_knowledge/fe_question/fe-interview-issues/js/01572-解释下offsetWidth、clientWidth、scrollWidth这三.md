---
id: "fe-1572"
title: "解释下offsetWidth、clientWidth、scrollWidth这三者的区别是什么？"
issue_number: 1572
issue_url: "https://github.com/haizlin/fe-interview/issues/1572"
labels: ["js"]
created_at: "2019-11-26T20:39:10Z"
direction: "frontend"
category: "js"
---

# 解释下offsetWidth、clientWidth、scrollWidth这三者的区别是什么？

## 题目原文（来自 Issue #1572）

第225天 解释下offsetWidth、clientWidth、scrollWidth这三者的区别是什么？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（4 条评论）

### 答案 1（@lcyuhe，7 👍）

**offsetWidth**: 对象整体的实际宽度，包滚动条等边线，会随对象显示大小的变化而改变
offsetWidth = contentWidth + padding * 2 + border * 2 + scrollbar
![image](https://user-images.githubusercontent.com/7930174/69684403-8274a000-10f3-11ea-8139-da4f771a281b.png)


**clientWidth**: 对象内容的可视区的宽度，不包滚动条等边线，会随对象显示大小的变化而改变
clientWidth = contentWidth + padding * 2
![image](https://user-images.githubusercontent.com/7930174/69684376-6a048580-10f3-11ea-893a-036072d33ed3.png)


**scrollWidth**：对象的实际内容的宽度，不包边线宽度，会随对象中内容超过可视区后而变大
scrollWidth = contentWidth + padding * 2
![image](https://user-images.githubusercontent.com/7930174/69684321-3e819b00-10f3-11ea-8b1b-6c550fb8a78c.png)


---

### 答案 2（@Jack-rainbow，0 👍）

offsetWidth 是对象的实际宽度,边框，滚动条宽度
clientWidth是对象的整体宽度，不包含边框和滚动条
scrollWidth是对象的实际宽度，不包含边框和滚动条

---

### 答案 3（@d4c-27，0 👍）

offset元素偏移量距离定位父元素位置，返回padding,border,content不带单位,常用于获取元素位置   

client元素可视区，返回padding，content不带单位，常用于获取元素大小   

Scroll元素滚动，返回content不带单位，常用于获取滚动距离

页面被卷去头部：window.pageYoffset 元素被卷去头部：element.scrollTop

---

### 答案 4（@xiaoqiangz，0 👍）

scrollWidth： 值等于元素在不使用水平滚动条的情况下适合视口中的所有内容所需的最小宽度。 宽度的测量方式与[clientWidth](https://developer.mozilla.org/zh-CN/docs/Web/API/Element/clientWidth)相同：它包含元素的内边距，但不包括边框，外边距或垂直滚动条（如果存在）。 它还可以包括伪元素的宽度，例如[::before](https://developer.mozilla.org/zh-CN/docs/Web/CSS/::before)或[::after](https://developer.mozilla.org/zh-CN/docs/Web/CSS/::after)。 如果元素的内容可以适合而不需要水平滚动条，则其scrollWidth等于[clientWidth](https://developer.mozilla.org/zh-CN/docs/Web/API/Element/clientWidth)。
offsetWidth：是测量包含元素的边框 (border)、水平线上的内边距 (padding)、竖直方向滚动条 (scrollbar)（如果存在的话）、以及 CSS 设置的宽度 (width) 的值。
clientWidth: 表示元素的内部宽度，以像素计。该属性包括内边距 padding，但不包括边框 border、外边距 margin 和垂直滚动条（如果有的话）。

---
