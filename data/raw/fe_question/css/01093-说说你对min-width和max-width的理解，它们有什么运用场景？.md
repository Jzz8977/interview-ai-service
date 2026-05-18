---
id: "fe-1093"
title: "说说你对min-width和max-width的理解，它们有什么运用场景？"
issue_number: 1093
issue_url: "https://github.com/haizlin/fe-interview/issues/1093"
labels: ["css"]
created_at: "2019-08-20T20:35:58Z"
direction: "frontend"
category: "css"
---

# 说说你对min-width和max-width的理解，它们有什么运用场景？

## 题目原文（来自 Issue #1093）

第127天 说说你对min-width和max-width的理解，它们有什么运用场景？

## 社区答案（5 条评论）

### 答案 1（@LinStan，0 👍）

min-width和max-width可以使得自适应布局保持一个基本的样式。
用于多列布局时候，可以保证某几列的布局保持在一定的范围内。
比较常见的应用应该是网站首页的三栏布局类型，一般是两边的侧边栏会设定一个最大最小宽度，中间为主栏，这样不管如何缩放都能突出主栏，且侧边栏也不会缩太小影响观感

---

### 答案 2（@NicholasBaiYa，0 👍）

min-width: 最小宽度。
max-width: 最大宽度。
因为我的主要业务在移动端，所以基本没用过。不过min-height和max-height使用的比较多。
当页面的需要撑起整个屏幕的时候和弹框最高不能超过屏幕的60%
``` css
min-height: 100vh；
max-height: 60vh
```

---

### 答案 3（@xxf1996，0 👍）

- `min-width`：设定元素的最小宽度，可以阻止元素的宽度小于该值；
- `max-width`：设定元素的最大宽度，可以阻止元素的宽度大于该值；

这两个属性多用于自适应宽度布局中，希望某些元素的宽度不能小于或大于某个宽度，以免造成难看的布局；如：表格自适应宽度时，当屏幕宽度较小，某一列的内容过多时，就会出现“**一柱擎天**”的现象，此时可以设置该列的`min-width`来避免这种情况。

---

### 答案 4（@EragonBubble，0 👍）

min-width 最小宽度；
max-width 最大宽度。

在自适应的布局中用到，当一个dom元素的宽度不确定时，可以设定这个宽度的变化范围。

---

### 答案 5（@ferrisBreeze，0 👍）

搭楼再补充几个我常见的几个应用场景
1. 在线客服对话时的聊天框对话记录（类似微信聊天这种）
2. 详情介绍图文混排中的image图片，避免中间有过大或者过小的图片影响浏览体验



---
