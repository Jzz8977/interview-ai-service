---
id: "fe-958"
title: "HTML5标准提供了哪些新的API？你有用过哪些？"
issue_number: 958
issue_url: "https://github.com/haizlin/fe-interview/issues/958"
labels: ["html"]
created_at: "2019-07-19T20:35:57Z"
direction: "frontend"
category: "html"
---

# HTML5标准提供了哪些新的API？你有用过哪些？

## 题目原文（来自 Issue #958）

第95天 HTML5标准提供了哪些新的API？你有用过哪些？

## 社区答案（5 条评论）

### 答案 1（@git710，8 👍）

+ 两个选择器API
    - `document.querySelector()`
    - `document.querySelectAll()`
+ 地理定位API
    - `getCurrrentPosition()`
+ 多媒体API
    - `<video></video>`
    - `<audio></audio>`
+ 拖放

```html
<div ondrop="drop(event)" ondragover="allowDrop(event)"></div>
<div draggable="true" ondragstart="drag(event)"></div>
```

+ 文件
`window.requestFileSystem()`
+ XHR2

```js
var xhr = new XMLHttpRequest();
xhr.open("POST", "@Url.Action("Upload")")
```

+ 本地存储API
    - `localStorage`
    - `sessionStorage`
+ canvas

```html
<canvas id="myCanvas" width="200" height="100">
```

+ svg

```html
<svg xmlns="http://www.w3.org/2000/svg" version="1.1">
   <circle cx="100" cy="50" r="40" stroke="black" stroke-width="2" fill="red" />
</svg>
```

---

### 答案 2（@l8888888，0 👍）

两个选择器API
地理定位API
多媒体API
拖放API
文件API
XHR2
本地储存API
canvas svg

---

### 答案 3（@NicholasBaiYa，0 👍）

画布
本地存储
多媒体
定位

---

### 答案 4（@Drowned-fish，0 👍）

通知API， Notification

---

### 答案 5（@zhaofeipeter，0 👍）

fetch/ file API

---
