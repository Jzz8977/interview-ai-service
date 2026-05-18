---
id: "fe-2048"
title: "css中Scroll-behavior属性有什么应用场景？"
issue_number: 2048
issue_url: "https://github.com/haizlin/fe-interview/issues/2048"
labels: ["css"]
created_at: "2020-03-12T20:38:12Z"
direction: "frontend"
category: "css"
---

# css中Scroll-behavior属性有什么应用场景？

## 题目原文（来自 Issue #2048）

第332天 css中Scroll-behavior属性有什么应用场景？
作者：cxwht
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@lincimy，1 👍）

当用户手动点击导航或者API调用导致触发滚动操作时，scroll-behavior属性可以为滚动框设定滚动行为。auto表示立即滚动到指定位置，smooth则表示平滑过渡，需要一定的过度时间滚动到相应位置。
兼容性支持不太好：
![2](https://user-images.githubusercontent.com/21234542/76588500-260e8280-6522-11ea-8d87-e6941bbcd09f.png)


---

### 答案 2（@Jvid，0 👍）

页面有hash做锚点的时候，可以在html和body上设置scroll-behavior: smooth;就会有一个简单过渡动画，但是这个属性支持的不是太好

---
