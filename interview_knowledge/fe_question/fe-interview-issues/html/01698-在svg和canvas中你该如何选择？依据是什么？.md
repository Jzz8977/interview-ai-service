---
id: "fe-1698"
title: "在svg和canvas中你该如何选择？依据是什么？"
issue_number: 1698
issue_url: "https://github.com/haizlin/fe-interview/issues/1698"
labels: ["html"]
created_at: "2019-12-26T20:36:07Z"
direction: "frontend"
category: "html"
---

# 在svg和canvas中你该如何选择？依据是什么？

## 题目原文（来自 Issue #1698）

第255天 在svg和canvas中你该如何选择？依据是什么？
#1088
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@forever-z-133，1 👍）

svg 的节点多可能影响性能，高保真，方便绑事件，动画也有一套 api，样式还能受 css 控制；
canvas 性能好，能读写数据（imageData / base64），绘制复杂元素更灵活。

---

### 答案 2（@Wyt-GitHub8000，0 👍）

选择使用 SVG 还是 Canvas，通常取决于以下几个因素：

动态性：Canvas 更适合创建动态、交互式的图形和游戏，因为它的绘图是通过 JavaScript 实时控制的，能够更好地响应用户的操作；而 SVG 则更适合创建静态的、基于矢量的图形，因为它的绘图是通过标记语言描述的，更适合处理图形的变形和动画。

分辨率：Canvas 绘制的图形是像素级别的，因此在高分辨率设备上显示效果更佳，而 SVG 的矢量图形则可以自适应不同的分辨率，可以在任何尺寸的设备上显示清晰的图像。

复杂度：对于复杂的图形，使用 Canvas 可能会比使用 SVG 更高效，因为 Canvas 采用的是位图渲染，而 SVG 采用的是矢量渲染，绘制复杂图形时 Canvas 的绘制速度更快；而对于简单的图形，使用 SVG 更方便，因为它的标记语言描述可以更轻松地创建和修改图形。

浏览器兼容性：SVG 由于是基于 XML 的标记语言，因此在某些老旧的浏览器中可能会存在兼容性问题；而 Canvas 是基于 HTML5 标准的一部分，因此在现代浏览器中兼容性更好。

因此，选择使用 SVG 还是 Canvas，需要根据具体的应用场景和需求进行选择。如果需要创建复杂的动态图形或游戏，可以使用 Canvas；如果需要创建静态的、高分辨率的矢量图形，可以使用 SVG。同时也需要考虑浏览器兼容性等因素。

---
