---
id: "fe-1677"
title: "请说说canvas的closePath()与lineTo()的区别是什么？"
issue_number: 1677
issue_url: "https://github.com/haizlin/fe-interview/issues/1677"
labels: ["html"]
created_at: "2019-12-21T20:36:39Z"
direction: "frontend"
category: "html"
---

# 请说说canvas的closePath()与lineTo()的区别是什么？

## 题目原文（来自 Issue #1677）

第250天 请说说canvas的closePath()与lineTo()的区别是什么？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@censek，0 👍）

- `closePath()`：创建从当前点到开始点的路径。
- `lineTo()`：添加一个新点，然后创建从该点到画布中最后指定点的线条（该方法并不会创建线条）。

```js
var c=document.getElementById("myCanvas");
var ctx=c.getContext("2d");
ctx.beginPath();
ctx.moveTo(20,20);
ctx.lineTo(20,100);
ctx.lineTo(70,100);
ctx.closePath();
ctx.stroke();
```

---

### 答案 2（@Wyt-GitHub8000，0 👍）

closePath() 和 lineTo() 都是 HTML5 中 canvas 绘图 API 中的方法，用于绘制路径。

lineTo() 方法用于将当前画笔的位置移动到指定的坐标点，即画一条直线连接当前画笔位置和指定坐标点，并将画笔的位置移动到该点。

closePath() 方法用于将当前路径封闭起来，即将当前画笔位置和路径起点连接起来，形成一个封闭的多边形。如果路径已经封闭，则不会产生任何效果。

两个方法的主要区别在于：

lineTo() 方法用于绘制直线段，而 closePath() 方法用于封闭路径。
lineTo() 方法只是将画笔移动到指定的坐标点，不会自动封闭路径，而 closePath() 方法可以将路径封闭起来。
通常情况下，在使用 lineTo() 方法连接多个点形成路径时，最后会调用 closePath() 方法将路径封闭起来，从而形成一个封闭的图形。例如，绘制一个矩形时，需要调用 lineTo() 方法绘制四条边，然后再调用 closePath() 方法将路径封闭起来，从而形成一个封闭的矩形。

以下是一个示例代码：

const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');
ctx.beginPath();
ctx.moveTo(50, 50);
ctx.lineTo(100, 50);
ctx.lineTo(100, 100);
ctx.lineTo(50, 100);
ctx.closePath(); // 封闭路径
ctx.stroke(); // 绘制路径
上面的代码绘制了一个矩形，首先调用 moveTo() 方法将画笔移动到左上角的位置，然后依次调用 lineTo() 方法绘制四条边，最后调用 closePath() 方法将路径封闭起来，从而形成一个封闭的矩形，最后调用 stroke() 方法绘制路径。

---
