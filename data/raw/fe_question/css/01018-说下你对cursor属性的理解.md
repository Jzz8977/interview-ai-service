---
id: "fe-1018"
title: "说下你对cursor属性的理解"
issue_number: 1018
issue_url: "https://github.com/haizlin/fe-interview/issues/1018"
labels: ["css"]
created_at: "2019-08-02T20:34:15Z"
direction: "frontend"
category: "css"
---

# 说下你对cursor属性的理解

## 题目原文（来自 Issue #1018）

第109天 说下你对cursor属性的理解

## 社区答案（3 条评论）

### 答案 1（@LinStan，4 👍）

cursor 是鼠标光标的属性。可以给元素设置不同的cursor属性来使鼠标在不同的位置显示不同的形状。

值 | 描述
-- | --
url | 需使用的自定义光标的 URL。注释：请在此列表的末端始终定义一种普通的光标，以防没有由 URL 定义的可用光标。
default | 默认光标（通常是一个箭头）
auto | 默认。浏览器设置的光标。
crosshair | 光标呈现为十字线。
pointer | 光标呈现为指示链接的指针（一只手）
move | 此光标指示某对象可被移动。
e-resize | 此光标指示矩形框的边缘可被向右（东）移动。
ne-resize | 此光标指示矩形框的边缘可被向上及向右移动（北/东）。
nw-resize | 此光标指示矩形框的边缘可被向上及向左移动（北/西）。
n-resize | 此光标指示矩形框的边缘可被向上（北）移动。
se-resize | 此光标指示矩形框的边缘可被向下及向右移动（南/东）。
sw-resize | 此光标指示矩形框的边缘可被向下及向左移动（南/西）。
s-resize | 此光标指示矩形框的边缘可被向下移动（南）。
w-resize | 此光标指示矩形框的边缘可被向左移动（西）。
text | 此光标指示文本。
wait | 此光标指示程序正忙（通常是一只表或沙漏）。
help | 此光标指示可用的帮助（通常是一个问号或一个气球）。

[CSS cursor 属性](https://www.w3school.com.cn/cssref/pr_class_cursor.asp)

---

### 答案 2（@LemonSea，0 👍）

cursor是用来显示鼠标不同的光标的
它的属性主要有auto，move，text，pointer，各种方向的resize，还有放大镜的zoom-in，放小镜的zoom-out等

---

### 答案 3（@EragonBubble，0 👍）

鼠标指针放在一个元素边界范围内时所用的光标形状。默认是一个箭头，还可以设置成一只手，放大镜等等。

---
