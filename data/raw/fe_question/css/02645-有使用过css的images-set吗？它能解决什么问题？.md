---
id: "fe-2645"
title: "有使用过css的images-set吗？它能解决什么问题？"
issue_number: 2645
issue_url: "https://github.com/haizlin/fe-interview/issues/2645"
labels: ["css"]
created_at: "2020-07-14T20:38:28Z"
direction: "frontend"
category: "css"
---

# 有使用过css的images-set吗？它能解决什么问题？

## 题目原文（来自 Issue #2645）

第456天 有使用过css的images-set吗？它能解决什么问题？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@longhui520，0 👍）

  - 为不同的设备分配合适得图像

---

### 答案 2（@zhaofeipeter，0 👍）

根据不同分辨率的设备显示不同的图像，如下：
background-image: image-set( "cat.png" 1x,
                             "cat-2x.png" 2x,
                             "cat-print.png" 600dpi);

---
