---
id: "fe-2348"
title: "除了可以用js跟踪用户信息外，如果不用js，使用纯css怎么做呢？"
issue_number: 2348
issue_url: "https://github.com/haizlin/fe-interview/issues/2348"
labels: ["css"]
created_at: "2020-05-08T20:38:09Z"
direction: "frontend"
category: "css"
---

# 除了可以用js跟踪用户信息外，如果不用js，使用纯css怎么做呢？

## 题目原文（来自 Issue #2348）

第389天 除了可以用js跟踪用户信息外，如果不用js，使用纯css怎么做呢？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@mx623303468，0 👍）

可以利用 css 的伪类 `:hover :active :focus` 之类的监听用户行为，然后给指定的url 发送请求。
```css
#link:active::after {

content:url('xxx/xxx?active');

}
```

---

### 答案 2（@pzting，0 👍）

为什么要用这个url呢，url为什么会生效呢
因为浏览器样式不生效就不访问链接
还可以监听鼠标位置，利用动画，一直循环
奇淫技巧，而且还不好防范
好可怕呀，平平无奇的网页暗藏杀机

---

### 答案 3（@forever-z-133，0 👍）

我个人觉得这是个不错的方式，不侵染 js 业务逻辑就很棒。
但难点在于如何规划，命名与元素查找是否能胜任多页面，切换环境是否灵活等。

---
