---
id: "fe-1493"
title: "如果给一个元素设置background-color,它的颜色会填充哪些区域呢？"
issue_number: 1493
issue_url: "https://github.com/haizlin/fe-interview/issues/1493"
labels: ["css"]
created_at: "2019-11-07T20:37:54Z"
direction: "frontend"
category: "css"
---

# 如果给一个元素设置background-color,它的颜色会填充哪些区域呢？

## 题目原文（来自 Issue #1493）

第206天 如果给一个元素设置background-color,它的颜色会填充哪些区域呢？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@wheatup，16 👍）

`background`填充区域默认为content、padding和border区域。
然而该行为由`background-clip`属性决定，默认为`border-box`。

该属性对应的 `background` 填充对应区域如下：

|background-clip|margin|border|padding|content|text|
|---|---|---|---|---|---|
| **border-box** (默认)|✘|✔|✔|✔|-|
|padding-box|✘|✘|✔|✔|-|
|content-box|✘|✘|✘|✔|-|
|*text* (webkit)|✘|✘|✘|✘|✔|

---
