---
id: "fe-1595"
title: "css中padding和margin是相对于父元素还是子元素呢？"
issue_number: 1595
issue_url: "https://github.com/haizlin/fe-interview/issues/1595"
labels: ["css"]
created_at: "2019-12-02T20:37:51Z"
direction: "frontend"
category: "css"
---

# css中padding和margin是相对于父元素还是子元素呢？

## 题目原文（来自 Issue #1595）

第231天 css中padding和margin是相对于父元素还是子元素呢？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（4 条评论）

### 答案 1（@SXX19950910，0 👍）

父元素

---

### 答案 2（@windy-boy，0 👍）

padding就是往自己身体里塞东西（盒子里面），margin就是穿衣服（盒子外面）。
==>padding相对于子元素，margin相对于父元素


---

### 答案 3（@JayZangwill，0 👍）

当padding和margin被设置为百分比的时候，这个百分比是相对于它们的**包含块**元素的**宽度**
至于什么是包含块请看[这里](https://segmentfault.com/a/1190000015653589)

---

### 答案 4（@azzyx，0 👍）

百分比的时候，是相对于父元素的宽度来计算的

---
