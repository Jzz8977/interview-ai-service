---
id: "fe-1014"
title: "position的relative和absolute定位原点是哪里？"
issue_number: 1014
issue_url: "https://github.com/haizlin/fe-interview/issues/1014"
labels: ["css"]
created_at: "2019-08-01T20:34:03Z"
direction: "frontend"
category: "css"
---

# position的relative和absolute定位原点是哪里？

## 题目原文（来自 Issue #1014）

第108天 position的relative和absolute定位原点是哪里？

## 社区答案（5 条评论）

### 答案 1（@xxf1996，6 👍）

简言之，两者的定位原点都是其**包含块区域**的左上角；只是两种定位元素的包含块有所不同，得出的表明结论就是上述几位所说的。我简单的说一下我对包含块的一些理解：

**包含块**（`containing block`）：用来确定和影响元素的尺寸和位置属性的矩形区域；

> The size and position of an element are often impacted by its **containing block**. Percentage values that are applied to the width, height, padding, margin, and offset properties of an absolutely positioned element (i.e., which has its position set to absolute or fixed) are computed from the element's containing block. ——MDN

一个元素的包含块完全受其`position`属性值的影响：

1. `static`或`relative`：最近的块级（`display`属性值为`block`，`inline-block`或`list-item`）祖先元素的<font color=red>`content-box`</font>区域；或者最近的<font color=red>**建立格式上下文**</font>的祖先元素，比如：`table`容器，`flex`容器，`grid`容器或块级容器。

2. `absolute`：最近的非`static`（fixed, absolute, relative, or sticky）祖先元素的<font color=red>`padding-box`</font>区域。

3. `fixed`：可视窗口`viewport`本身（属于`continuous media`类型时）或页面区域`page area`（属于`paged media`类型时），即**初始包含块**；

4. 当属性值为`fixed`或`absolute`时，其包含块还有可能是最近的<font color=red>含有`transform`或`perspective`值不为`none`</font>的祖先元素的`padding-box`区域。

<font color=red>**注**</font>：`html`元素的包含块叫做<font color=#36f>**初始包含块**</font>（`initial containing block`），它具有可视窗口（用于连续媒体）或页面区域（用于分页媒体）的尺寸

---

### 答案 2（@LinStan，0 👍）

absolute: 定位原点为第一个position不为static的父级元素的左上角。
    可以基于该特性实现height:100%生效
relative：定位原点为元素本身的所在位置。
    relative的偏移量设置会导致显示效果和定位原点不重合。

---

### 答案 3（@NicholasBaiYa，0 👍）

position: relative，它偏移的参照位是其原先在正常文档流中的位置；
position: absolute，它偏移的参照位是父容器的左上角；

---

### 答案 4（@EragonBubble，0 👍）

单独使用
----
relative 相对于本身偏移，没有脱离文档流
absolute 相对于浏览器定位，脱离文档流，不占位置

两者一起使用
----
相对于父元素定位


---

### 答案 5（@nowherebutup，0 👍）

- relative: static情况下的原点
- absolute: 定位不为static父级的原点,若没有的话,相对于窗口;

---
