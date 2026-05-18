---
id: "fe-2214"
title: "css如何让height:100%起作用？"
issue_number: 2214
issue_url: "https://github.com/haizlin/fe-interview/issues/2214"
labels: ["css"]
created_at: "2020-04-09T20:49:29Z"
direction: "frontend"
category: "css"
---

# css如何让height:100%起作用？

## 题目原文（来自 Issue #2214）

第360天 css如何让height:100%起作用？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@Ari-ZH，1 👍）

先说结论，当前元素的**包含块**的高度是**明确**的即可有效（height不为auto），如果当前元素的包含块高度也是百分比，就再向上找。
可能不是很严谨，但是比较受用，但是在测试的过程中有一些奇怪的问题，和绝对定位有关系。
如果当前元素是absolute定位的，那么它的height百分比，是相对于浏览器窗口高度的，比较神奇，而其他的都是最后追到html元素，html元素的高度百分比也是相对浏览器窗口高度。

---

### 答案 2（@longhui520，1 👍）

绝对定位元素的高度百分比计算是往上找直到找到一个 非 static的元素，就以这个元素作为高度计算依据，如果没找到就是html的高度为计算依据（html的高默认是一个屏的高） body默认没有高

---

### 答案 3（@Ari-ZH，0 👍）

![微信截图_20200410215119](https://user-images.githubusercontent.com/52874484/78995849-da2d1880-7b75-11ea-81ad-646b4883802c.png)


> 绝对定位元素的高度百分比计算是往上找直到找到一个 非 static的元素，就以这个元素作为高度计算依据，如果没找到就是html的高度为计算依据（html的高默认是一个屏的高） body默认没有高



---
