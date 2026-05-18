---
id: "fe-71"
title: "说说你对line-height是如何理解的？"
issue_number: 71
issue_url: "https://github.com/haizlin/fe-interview/issues/71"
labels: ["css"]
created_at: "2019-05-06T20:35:16Z"
direction: "frontend"
category: "css"
---

# 说说你对line-height是如何理解的？

## 题目原文（来自 Issue #71）

第21天 说说你对line-height是如何理解的？

## 社区答案（14 条评论）

### 答案 1（@Mooiq，9 👍）

line-height的高度单位建议使用em、rem，这样就可以避免因为容器高度变化引起的行高差异。

---

### 答案 2（@tzjoke，7 👍）

@Mooiq [不带单位的纯数字才是更好的](https://developer.mozilla.org/en-US/docs/Web/CSS/line-height#Values)

---

### 答案 3（@Konata9，2 👍）

`line-height` 在日常用的最多的是让单行文字垂直居中（其实不需要设置 `height`，一个 `line-height` 即可）。因为 `line-height - font-size` 为行距，一般会近似平分到文字的上下两边，使文字看上去垂直居中。如果需要多行文字的垂直居中，还需要加上 `vertical-align: middle;`。

`line-height` 可以不设置单位，表示 `font-size` 的倍数。

另外对于非替换元素的纯内联元素，其高度是由 `line-height` 所决定的。

参考文章：
张鑫旭大神 《CSS 世界》
[CSS 深入理解之 line-height](https://juejin.im/post/5bf805fde51d453a68008e32)

---

### 答案 4（@maxthonl，2 👍）

> @Mooiq [不带单位的纯数字才是更好的](https://developer.mozilla.org/en-US/docs/Web/CSS/line-height#Values)

MDN没有欺骗你，但是也请仔细看看em的定义，这两个应该可以划等号

---

### 答案 5（@yxkhaha，0 👍）

* line-height 行高，就是两行文字之间基线的距离，用来调整文字的行间距。

---

### 答案 6（@AricZhu，0 👍）

行高属性，表示一行是字体的多大倍数，比如line-height: 1, line-height: 1.5就分表表示一行高度是当前字体大小的一倍，或1.5倍

---

### 答案 7（@151819880412，0 👍）

请问一下，如果高度设置的是百分比该怎么使用line-height居中？还是说有其他方法

---

### 答案 8（@blueRoach，0 👍）

- line-height行高，会以lineheight的值取中线，来展示元素的位置
- 单位有PX和没有单位（font-size的倍数）
- 对于没有高度的元素，高度是由line-height决定的

---

### 答案 9（@smile-2008，0 👍）

line-height行高，会以lineheight的值取中线，来展示元素的位置
单位有PX和没有单位（font-size的倍数）
对于没有高度的元素，高度是由line-height决定的

---

### 答案 10（@zxcdsaqwe123，0 👍）

行高，可以用来控制单行文字的占位高度

---
