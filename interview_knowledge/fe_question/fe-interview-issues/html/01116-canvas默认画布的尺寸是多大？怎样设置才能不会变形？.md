---
id: "fe-1116"
title: "canvas默认画布的尺寸是多大？怎样设置才能不会变形？"
issue_number: 1116
issue_url: "https://github.com/haizlin/fe-interview/issues/1116"
labels: ["html"]
created_at: "2019-08-26T20:34:41Z"
direction: "frontend"
category: "html"
---

# canvas默认画布的尺寸是多大？怎样设置才能不会变形？

## 题目原文（来自 Issue #1116）

第133天 canvas默认画布的尺寸是多大？怎样设置才能不会变形？

## 社区答案（3 条评论）

### 答案 1（@LinStan，6 👍）

默认画布尺寸为300*150  不加单位。

如果直接在css中设置canvas元素的width和height会导致画面变形。

如果不想画面变形可以直接在标签中设置，或者通过js来设置属性的宽高。
`<canvas width='300' height='200' id= 'a'>`
```
var can = document.getElementById('a')
can.width ='500';
can.height = '300'
```

---

### 答案 2（@hellojackhui，0 👍）

https://blog.csdn.net/zhanglir333/article/details/79047028

---

### 答案 3（@Konata9，0 👍）

`canvas` 不设置宽高时默认为 300 \* 150。使用 CSS 设置 `canvas` 的宽高会按比例缩放我们设置的值，从而导致变形。
所以为了防止变形，我们可以选择直接在 `canvas` 标签中设置宽高，也可以使用 `javaScript` 进行设置。

---
