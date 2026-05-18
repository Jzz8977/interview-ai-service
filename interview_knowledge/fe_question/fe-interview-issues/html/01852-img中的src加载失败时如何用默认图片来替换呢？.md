---
id: "fe-1852"
title: "img中的src加载失败时如何用默认图片来替换呢？"
issue_number: 1852
issue_url: "https://github.com/haizlin/fe-interview/issues/1852"
labels: ["html"]
created_at: "2020-02-02T20:37:14Z"
direction: "frontend"
category: "html"
---

# img中的src加载失败时如何用默认图片来替换呢？

## 题目原文（来自 Issue #1852）

第293天 img中的src加载失败时如何用默认图片来替换呢？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@renqi1996，0 👍）

img有onerror属性，加载失败时触发error事件
但是这种解决方法在error里面替换的默认图片也加载失败的时候会导致问题，需要注意

---

### 答案 2（@azzyx，0 👍）

```html
<img src="image.gif" onerror="alert('图片不能被加载。')">
```
https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/img

---
