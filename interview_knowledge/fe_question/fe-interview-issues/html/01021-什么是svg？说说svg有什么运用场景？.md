---
id: "fe-1021"
title: "什么是svg？说说svg有什么运用场景？"
issue_number: 1021
issue_url: "https://github.com/haizlin/fe-interview/issues/1021"
labels: ["html"]
created_at: "2019-08-03T20:34:27Z"
direction: "frontend"
category: "html"
---

# 什么是svg？说说svg有什么运用场景？

## 题目原文（来自 Issue #1021）

第110天 什么是svg？说说svg有什么运用场景？

## 社区答案（4 条评论）

### 答案 1（@LinStan，0 👍）

SVG是可缩放的矢量图形，是用XML来定义的图像。一个最基础的svg标签如下：

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1">
  <rect width="300px" height="100px"  />
</svg>
```

经过缩放不会有失真的情况。
一般可以通过以下几种方式来使用：
`<img src="test.svg">` 兼容性差
`<embed src="test.svg" type="image/svg+xml">`
`<iframe src="test.svg“>` 不推荐
`<object data="test.svg" type="image/svg+xml">`

svg详细属性可以参见[svg参考手册](https://www.runoob.com/svg/svg-reference.html)

---

### 答案 2（@liuxiaole，0 👍）

> SVG是可缩放的矢量图形，是用XML来定义的图像。一个最基础的svg标签如下：
> 
> ```
> <svg xmlns="http://www.w3.org/2000/svg" version="1.1">
>   <rect width="300px" height="100px"  />
> </svg>
> ```
> 
> 经过缩放不会有失真的情况。
> 一般可以通过以下几种方式来使用：
> `<img src="test.svg">` 兼容性差
> `<embed src="test.svg" type="image/svg+xml">`
> `<iframe src="test.svg“>` 不推荐
> `<object data="test.svg" type="image/svg+xml">`
> 
> svg详细属性可以参见[svg参考手册](https://www.runoob.com/svg/svg-reference.html)

在 9012 年的今天， 这不算兼容性差吧？都支持 IE9+，iOS5+，Android 3.0+的啊。

svg in css bg： https://caniuse.com/#feat=svg-css
svg in html img element: https://caniuse.com/#feat=svg-img
inline svg: https://caniuse.com/#search=inline%20svg

---

### 答案 3（@EragonBubble，0 👍）

SVG为可缩放的矢量图形，缩放不失真

---

### 答案 4（@censek，0 👍）

可缩放矢量图形

D3.js

---
