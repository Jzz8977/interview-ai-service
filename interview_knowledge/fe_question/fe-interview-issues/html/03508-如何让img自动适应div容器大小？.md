---
id: "fe-3508"
title: "如何让img自动适应div容器大小？"
issue_number: 3508
issue_url: "https://github.com/haizlin/fe-interview/issues/3508"
labels: ["html"]
created_at: "2021-01-31T20:36:34Z"
direction: "frontend"
category: "html"
---

# 如何让img自动适应div容器大小？

## 题目原文（来自 Issue #3508）

第657天 如何让img自动适应div容器大小？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（4 条评论）

### 答案 1（@wind8866，4 👍）

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
  <style>
    .img-wrap {
      height: 200px;
      width: 200px;
      outline: 1px solid #66f;
    }
    .img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: scale-down;
    }
  </style>
</head>
<body>
  <div class="img-wrap">
    <img src="https://github.com/wind8866/storage/blob/master/img/%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86%E7%9F%A5%E8%AF%86.png?raw=true" alt="">
  </div>
</body>
</html>
```
object-fit
- contain: 保持比例，内容被缩放，长的一边与容器相同
- fill: 不保持比例，默认值
- cover: 保持比例，长边会被裁剪
- none: 图片大小不变，显示中间部分
- scale-down: 保持原有尺寸比例，none与contain的一个。取决于哪个使图片面积更小

---

### 答案 2（@VaynePeng，3 👍）

设置图片宽高为100%并设置属性object-fit: cover，防止变形

---

### 答案 3（@Alex-larget，0 👍）

img宽高设置100%

---

### 答案 4（@crush2020，0 👍）

img标签设置百分比高宽

---
