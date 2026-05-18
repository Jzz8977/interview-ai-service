---
id: "fe-1719"
title: "分析比较opacity: 0、visibility: hidden、display: none三者的优劣和适用场景"
issue_number: 1719
issue_url: "https://github.com/haizlin/fe-interview/issues/1719"
labels: ["css"]
created_at: "2019-12-31T20:38:06Z"
direction: "frontend"
category: "css"
---

# 分析比较opacity: 0、visibility: hidden、display: none三者的优劣和适用场景

## 题目原文（来自 Issue #1719）

第260天 分析比较opacity: 0、visibility: hidden、display: none三者的优劣和适用场景
作者：一条有梦想的鱼
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@bowencool，0 👍）

`opacity 0`: 单纯视觉效果，除了看不见，其他都正常。
`visibility: hidden`: 可继承也可覆盖。
`display: none`: 元素不会渲染，不影响布局，不会被css计数，也不支持transition。

---

### 答案 2（@d4c-27，0 👍）

opacity=0，元素隐藏，但不会改变页面布局，能触发点击事件的
visibility=hidden，元素隐藏，但不会改变页面布局，但是不会触发该元素已经绑定的事件
display:none,动态创建和销毁元素，会改变页面布局且忽略掉该元素的权重

---

### 答案 3（@Wyt-GitHub8000，0 👍）

opacity: 0、visibility: hidden、display: none 都可以用来隐藏元素，它们的区别如下：

opacity: 0

opacity: 0 会将元素隐藏，但不会改变元素在页面中的布局，也不会阻止元素接收鼠标或触摸事件。元素仍然占据着页面中的空间，可以被其他元素遮挡。因此，适用于需要隐藏元素但仍然需要保留占位的情况。

visibility: hidden

visibility: hidden 会将元素隐藏，并且不会占用页面中的空间，但仍然会保留元素的布局位置和元素接收鼠标或触摸事件。因此，适用于需要隐藏元素且不需要占位的情况。

display: none

display: none 会将元素隐藏，同时不占用页面中的空间，元素也不会接收鼠标或触摸事件。元素不会在页面中显示，也不会影响其他元素的布局。因此，适用于需要完全隐藏元素的情况。

综上所述，当需要隐藏元素但仍然需要保留元素占位时，使用 opacity: 0；当需要隐藏元素且不需要占位时，使用 visibility: hidden；当需要完全隐藏元素时，使用 display: none。根据不同的使用场景选择合适的方式可以提高页面性能和用户体验。

---
