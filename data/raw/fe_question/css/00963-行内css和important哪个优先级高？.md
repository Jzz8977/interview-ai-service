---
id: "fe-963"
title: "行内css和important哪个优先级高？"
issue_number: 963
issue_url: "https://github.com/haizlin/fe-interview/issues/963"
labels: ["css"]
created_at: "2019-07-20T20:42:33Z"
direction: "frontend"
category: "css"
---

# 行内css和important哪个优先级高？

## 题目原文（来自 Issue #963）

第96天 行内css和important哪个优先级高？

## 社区答案（7 条评论）

### 答案 1（@l8888888，3 👍）

css 权重（以256进制计算）
！important		Infinity
行间样式			1000
id				100
class/伪类/属性	10
元素/伪元素		1
通配符（*）		0

---

### 答案 2（@haizhilin2013，2 👍）

!important 

---

### 答案 3（@LinStan，1 👍）

!important  将覆盖行内css
css优先级：行内css>id选择器(#)>伪类(:)>属性选择器([])>类选择器(.) > 类型选择器(div p a等) > 通用选择器(*)

---

### 答案 4（@NicholasBaiYa，1 👍）

！important 是最高级的吧

---

### 答案 5（@Konata9，0 👍）

`!important` 优先级最高，权重可以认为是正无穷。

CSS 选择器的优先级：
!important > 行内 > #id > .class > tag > *

---

### 答案 6（@seho-dev，0 👍）

特指度
ICE公式

---

### 答案 7（@maxthonl，0 👍）

```html
<div style="background-color: violet !important;"></div>
```
鸡贼点

---
