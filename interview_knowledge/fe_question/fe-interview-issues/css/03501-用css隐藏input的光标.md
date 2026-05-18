---
id: "fe-3501"
title: "用css隐藏input的光标"
issue_number: 3501
issue_url: "https://github.com/haizlin/fe-interview/issues/3501"
labels: ["css"]
created_at: "2021-01-29T20:37:48Z"
direction: "frontend"
category: "css"
---

# 用css隐藏input的光标

## 题目原文（来自 Issue #3501）

第655天 用css隐藏input的光标
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（3 条评论）

### 答案 1（@thainl，0 👍）

```css
input {
  color: transparent;
  text-shadow: 0 0 0 #000;
}
````



---

### 答案 2（@wheatup，0 👍）

```css
input {
  caret-color: transparent;
}
```

---

### 答案 3（@Huangshao1314，0 👍）

text-shadow不兼容ie9,caret-color兼容兼容性更差，所有ie不兼容，低版谷歌也不兼容，有大神提供其他思路吗？

---
