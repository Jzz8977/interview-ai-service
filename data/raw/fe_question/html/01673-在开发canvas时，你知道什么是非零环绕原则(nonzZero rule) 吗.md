---
id: "fe-1673"
title: "在开发canvas时，你知道什么是非零环绕原则(nonzZero rule) 吗？"
issue_number: 1673
issue_url: "https://github.com/haizlin/fe-interview/issues/1673"
labels: ["html"]
created_at: "2019-12-20T20:36:59Z"
direction: "frontend"
category: "html"
---

# 在开发canvas时，你知道什么是非零环绕原则(nonzZero rule) 吗？

## 题目原文（来自 Issue #1673）

第249天 在开发canvas时，你知道什么是非零环绕原则(nonzZero rule) 吗？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@Wyt-GitHub8000，0 👍）

非零环绕原则是在使用Canvas进行路径绘制时的一个规则，用于确定点是否在路径内部或外部。该规则适用于确定一个点与一个路径之间的关系，以便正确地填充或剪切路径。

根据非零环绕原则，从路径起点开始，当向右沿着路径移动时，将计算路径与水平射线相交的点数，其中每个逆时针交叉路径会增加1，每个顺时针交叉路径会减少1。如果计算的结果为非零数，则该点被认为在路径内部，否则该点被认为在路径外部。

该规则还有一些特殊情况，例如路径重叠和路径自相交，但基本原则是计算与路径交叉的方向和数量，以确定点是否在路径内部。

在Canvas中，可以使用isPointInPath()方法来检查点是否在路径内部，该方法将使用非零环绕原则来确定点与路径之间的关系。

---
