---
id: "fe-1702"
title: "canvas画出来的图是位图还是矢量图？"
issue_number: 1702
issue_url: "https://github.com/haizlin/fe-interview/issues/1702"
labels: ["html"]
created_at: "2019-12-27T20:36:58Z"
direction: "frontend"
category: "html"
---

# canvas画出来的图是位图还是矢量图？

## 题目原文（来自 Issue #1702）

第256天 canvas画出来的图是位图还是矢量图？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@rivercome，0 👍）

canvas画出来的图是位图
SVG是矢量图

---

### 答案 2（@Wyt-GitHub8000，0 👍）

Canvas 画出来的图是位图，也就是像素图。Canvas API 中的绘制方法实际上是通过对像素进行操作来完成的，它并不支持矢量图形，所有的图形都是由像素点组成的。

当使用 Canvas 绘制图形时，我们可以通过设置 Canvas 元素的宽度和高度来指定绘制区域的像素大小，每个像素的颜色和位置都是确定的，这样就可以画出各种复杂的图形和图像。但是由于 Canvas 画出来的图形是由像素组成的，所以在缩放或放大时会失去图形的清晰度，因为像素本身是不可伸缩的。

与 Canvas 不同的是，矢量图形是由数学公式描述的，它不依赖于像素，而是根据矢量图形的描述信息在渲染时进行计算和绘制，所以可以在任意缩放倍数下保持图形的清晰度。矢量图形可以用 SVG 技术实现，也可以在一些绘图软件中创建和编辑，例如 Adobe Illustrator、CorelDRAW 等。

因此，如果需要绘制可以任意缩放的图形，可以使用矢量图形技术；如果需要绘制复杂的像素级别的图像或者动态图像，可以使用 Canvas 绘图技术。

---
