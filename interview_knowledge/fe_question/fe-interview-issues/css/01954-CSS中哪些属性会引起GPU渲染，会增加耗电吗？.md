---
id: "fe-1954"
title: "CSS中哪些属性会引起GPU渲染，会增加耗电吗？"
issue_number: 1954
issue_url: "https://github.com/haizlin/fe-interview/issues/1954"
labels: ["css"]
created_at: "2020-02-23T20:38:03Z"
direction: "frontend"
category: "css"
---

# CSS中哪些属性会引起GPU渲染，会增加耗电吗？

## 题目原文（来自 Issue #1954）

第314天 CSS中哪些属性会引起GPU渲染，会增加耗电吗？
作者：cxwht
#1054
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@shizhonghai，1 👍）

transform opacity filter

肆无忌惮的开启GPU硬件加速，会导致大量消耗设备电量，降低电池寿命等问题。

---

### 答案 2（@gaoryrt，1 👍）

translate3d will-change

---
