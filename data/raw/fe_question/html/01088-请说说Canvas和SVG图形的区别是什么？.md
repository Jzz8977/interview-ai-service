---
id: "fe-1088"
title: "请说说Canvas和SVG图形的区别是什么？"
issue_number: 1088
issue_url: "https://github.com/haizlin/fe-interview/issues/1088"
labels: ["html"]
created_at: "2019-08-19T20:33:26Z"
direction: "frontend"
category: "html"
---

# 请说说Canvas和SVG图形的区别是什么？

## 题目原文（来自 Issue #1088）

第126天 请说说Canvas和SVG图形的区别是什么？

## 社区答案（3 条评论）

### 答案 1（@LinStan，5 👍）

区别：
canvas发生任何变化都需要重新生成，不易修改。
svg可为其中个别节点绑定事件。
canvas有像素的概念，svg没有，不会失真。
canvas是基于js绘制的，svg是基于xml进行定义的，因此svg有节点的概念，可对其中部分节点绑定事件。

---

### 答案 2（@EragonBubble，4 👍）

Canvas
----
依赖分辨率
不支持事件处理器
弱的文本渲染能力
能够以 .png 或 .jpg 格式保存结果图像
最适合图像密集型的游戏，其中的许多对象会被频繁重绘

SVG
----
不依赖分辨率
支持事件处理器
最适合带有大型渲染区域的应用程序（比如谷歌地图）
复杂度高会减慢渲染速度（任何过度使用 DOM 的应用都不快）
不适合游戏应用

---

### 答案 3（@NicholasBaiYa，4 👍）

**svg**：矢量图；
**Canvas**：位图；


---
