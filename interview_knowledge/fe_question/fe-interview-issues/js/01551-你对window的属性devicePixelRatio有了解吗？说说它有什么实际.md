---
id: "fe-1551"
title: "你对window的属性devicePixelRatio有了解吗？说说它有什么实际应用场景？"
issue_number: 1551
issue_url: "https://github.com/haizlin/fe-interview/issues/1551"
labels: ["js"]
created_at: "2019-11-21T20:39:21Z"
direction: "frontend"
category: "js"
---

# 你对window的属性devicePixelRatio有了解吗？说说它有什么实际应用场景？

## 题目原文（来自 Issue #1551）

第220天 你对window的属性devicePixelRatio有了解吗？说说它有什么实际应用场景？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@NicholasBaiYa，0 👍）

返回设备物理像素分辨率与CSS像素分辨率的比值

---

### 答案 2（@forever-z-133，0 👍）

1. 可以知道窗口缩放比例，然后提示请使用正常缩放比例
2. 可以知道 dpr 的大致可能性，进行最佳 dpr 处理

---

### 答案 3（@xiaoqiangz，0 👍）

dpr： 是设备上物理像素和设备独立像素(device-independent pixels (dips))的比例，1px 的 CSS 像素并不一定等于 1px 的物理像素，不同的设备会根据其对应设备像素比决定使用多少个物理像素显示 1px 的 CSS 像素。
移动端不同机型页面适配知道dpr后可以进行对应的处理


---
