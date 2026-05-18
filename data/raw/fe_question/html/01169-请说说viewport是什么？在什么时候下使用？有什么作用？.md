---
id: "fe-1169"
title: "请说说viewport是什么？在什么时候下使用？有什么作用？"
issue_number: 1169
issue_url: "https://github.com/haizlin/fe-interview/issues/1169"
labels: ["html"]
created_at: "2019-09-08T20:38:12Z"
direction: "frontend"
category: "html"
---

# 请说说viewport是什么？在什么时候下使用？有什么作用？

## 题目原文（来自 Issue #1169）

第146天 请说说viewport是什么？在什么时候下使用？有什么作用？

## 社区答案（3 条评论）

### 答案 1（@ch-liuzhide，1 👍）

1. 是什么：viewport 是用户网页的可视区域  
2. 什么时候用：多用于移动端，也可以用在支持类似“固定到边缘”等特性的桌面浏览器。  
3. 什么作用：移动端的浏览器是把页面放在一个虚拟的"窗口"（viewport）中，通常这个虚拟的"窗口"（viewport）比物理屏幕宽，这样就不用把每个网页挤到很小的窗口中（这样会破坏没有针对手机浏览器优化的网页的布局），用户可以通过平移和缩放来看网页的不同部分。

**其它**
visual viewport尺寸所对应的并不是指屏幕区域里的物理像素，而是CSS 像素。并且它所包含的 CSS 像素的数量也是随着用户缩放而有所改变。
在head加入这行，把默认的layout viewport的宽度设为移动设备的屏幕宽度，也就是把当前的viewport宽度设置为设备物理屏幕的宽度，实现全屏的效果
`<meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no">`
一般为了自适应布局，普遍的做法是将width设置为device-width  


资料：  
 [viewport csdn  https://blog.csdn.net/hjc256/article/details/83097907](https://blog.csdn.net/hjc256/article/details/83097907)  
[https://segmentfault.com/a/1190000014735646](https://segmentfault.com/a/1190000014735646)


---

### 答案 2（@cxwht，0 👍）

视口当前可见的部分叫做可视视口（visual viewport）。可视视口可能会比布局视口（layout viewport ）更小，因为当用户缩小浏览器缩放比例时，布局视口不变，而可视视口变小了。
而且多了一个单位 : vh 这个单位可以更加适配不同设备之间的兼容

---

### 答案 3（@zhangdxiuxiu，0 👍）

viewport初始视口，即可使用屏幕部分，主要应用在移动端布局<meta name="viewport"content="width=device=width,initial-scale=......,user-scalable=yes/no,......">

---
