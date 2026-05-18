---
id: "fe-1608"
title: "如何使用CSS3的属性设置模拟边框跟border效果一样？"
issue_number: 1608
issue_url: "https://github.com/haizlin/fe-interview/issues/1608"
labels: ["css"]
created_at: "2019-12-05T20:38:00Z"
direction: "frontend"
category: "css"
---

# 如何使用CSS3的属性设置模拟边框跟border效果一样？

## 题目原文（来自 Issue #1608）

第234天 如何使用CSS3的属性设置模拟边框跟border效果一样？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（4 条评论）

### 答案 1（@xiaotianxia，1 👍）

1. outline
2. 伪元素
3. box-shadow


---

### 答案 2（@zishiluojin，0 👍）

伪元素吗

---

### 答案 3（@SXX19950910，0 👍）

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Title</title>
  <style>
    .box {
      width: 200px;
      height: 200px;
      background-color: #000;
      position: relative;
    }
    .box:after {
      content: '';
      width: 204px;
      height: 204px;
      background-color: red;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: -1;
    }
  </style>
</head>
<body>
<div class="box">
</div>
</body>
</html>
```

---

### 答案 4（@d4c-27，0 👍）

outline:10px solid red;
outline-offset:-10px;

---
