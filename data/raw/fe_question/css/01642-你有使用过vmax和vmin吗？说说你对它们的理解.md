---
id: "fe-1642"
title: "你有使用过vmax和vmin吗？说说你对它们的理解"
issue_number: 1642
issue_url: "https://github.com/haizlin/fe-interview/issues/1642"
labels: ["css"]
created_at: "2019-12-12T20:37:25Z"
direction: "frontend"
category: "css"
---

# 你有使用过vmax和vmin吗？说说你对它们的理解

## 题目原文（来自 Issue #1642）

第241天 你有使用过vmax和vmin吗？说说你对它们的理解
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@wheatup，1 👍）

* `vmax`和`vmin`都是相对于窗口大小的长度单位。
* `100vmax`相当于100%当前窗口长或者宽的长度，取其中最大值，`vmin`反之。
* 如果css函数`max()`和`min()`普及后，`100vmax`相当于`max(100vw, 100vh)`

个人最常用的是`vmin`，可以在确保在保持宽高比的情况下，不论窗口如何缩放都可以不让元素超出窗口范围。

---

### 答案 2（@Jarsey，1 👍）

暂时没用过，最多只用过vw、vh。
了解了下，vmin是vw和vh中较小的那个；vmax是vw和vh中较大的那个。
比如视口宽1000px，高800px，则1vw = 10px，1vh = 8px，1vmax = 1vm = 10px，1vmin = 1vh = 8px。

---
