---
id: "fe-3484"
title: "使用svg画一个微信的logo"
issue_number: 3484
issue_url: "https://github.com/haizlin/fe-interview/issues/3484"
labels: ["html"]
created_at: "2021-01-25T20:36:34Z"
direction: "frontend"
category: "html"
---

# 使用svg画一个微信的logo

## 题目原文（来自 Issue #3484）

第651天 使用svg画一个微信的logo
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@leeguooooo，0 👍）

```html
<svg xmlns="http://www.w3.org/2000/svg" version="1.1">
  <!--绿色大椭圆下的小尾巴-->
  <polygon points="70,92 85,97 65,107"
  style="fill:#84d845;"/>
  <!--绿色大椭圆-->
  <ellipse cx="100" cy="60" rx="50" ry="42" style="fill:#84d845;" />
  <!--灰色小椭圆下的小尾巴-->
  <polygon points="150,115 160,110 165,120"
  style="fill:#f1f2f4;"/>
  <!--灰色小椭圆-->
  <ellipse cx="135" cy="85" rx="40" ry="32" style="fill:#f1f2f4;" />
  <!--两只大眼睛-->
  <ellipse cx="82" cy="45" rx="5" ry="5" style="fill:#136f1a;" />
  <ellipse cx="115" cy="45" rx="5" ry="5" style="fill:#136f1a;" />
  <!--两只小眼睛-->
  <ellipse cx="120" cy="75" rx="4" ry="4" style="fill:#797d7e;" />
  <ellipse cx="145" cy="75" rx="4" ry="4" style="fill:#797d7e;" />
</svg>
```

---
