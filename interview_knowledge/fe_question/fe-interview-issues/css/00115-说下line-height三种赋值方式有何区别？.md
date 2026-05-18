---
id: "fe-115"
title: "说下line-height三种赋值方式有何区别？"
issue_number: 115
issue_url: "https://github.com/haizlin/fe-interview/issues/115"
labels: ["css"]
created_at: "2019-05-17T20:32:46Z"
direction: "frontend"
category: "css"
---

# 说下line-height三种赋值方式有何区别？

## 题目原文（来自 Issue #115）

第32天 说下line-height三种赋值方式有何区别？

## 社区答案（5 条评论）

### 答案 1（@Konata9，7 👍）

`line-height` 可以有带单位及不带单位的写法（感觉其实是两种）。

```css
div{
	line-height: 24px;
	line-height: 1.5;
	line-height: 1.5em;
	line-height: 150%;
}
```

对于应用在单个元素上，这几种写法的效果都是一样的（除了 px 需要一些计算）。但由于 `line-height` 是可以被继承的，因此会影响内部子元素的 `line-height`。简单的可以总结为：
- 带有单位的 `line-height` 会被计算成 `px` 后继承。子元素的 `line-height` = 父元素的 `line-height` * `font-size` （如果是 px 了就直接继承）

- 而不带单位的 `line-height` 被继承的是倍数，子元素的 `line-height` = 子元素的 `font-size` * 继承的倍数

简单的示例： https://codepen.io/Konata9/pen/oNvZGqo

参考文章：
[line-height 3种设置方式的区别](https://juejin.im/post/5a6dd1356fb9a01cb0499177)

---

### 答案 2（@tzjoke，1 👍）

line-height: 1.2  => 1.2 * font-size
line-height: 1.2em  => em不确定性
line-height: 120%  => 120% * font-size

---

### 答案 3（@blueRoach，0 👍）

数字：font-size * number
px:：就是这样
%：font-size * number%

---

### 答案 4（@smile-2008，0 👍）

line-height: 1.2 => 1.2 * font-size
line-height: 1.2em => em不确定性
line-height: 120% => 120% * font-size

---

### 答案 5（@Iambecauseyouare，0 👍）

px 是固定的元素高度
em 是相对于父级的
rem 是相对于根元素的

---
