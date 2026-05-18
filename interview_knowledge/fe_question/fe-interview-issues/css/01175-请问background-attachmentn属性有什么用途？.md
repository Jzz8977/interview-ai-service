---
id: "fe-1175"
title: "请问background-attachmentn属性有什么用途？"
issue_number: 1175
issue_url: "https://github.com/haizlin/fe-interview/issues/1175"
labels: ["css"]
created_at: "2019-09-09T20:36:03Z"
direction: "frontend"
category: "css"
---

# 请问background-attachmentn属性有什么用途？

## 题目原文（来自 Issue #1175）

第147天 请问background-attachmentn属性有什么用途？

## 社区答案（3 条评论）

### 答案 1（@zhangdxiuxiu，1 👍）

background-attachment:scroll(默认)/fixed;设置背景图像是否随着文档滚动

---

### 答案 2（@censek，1 👍）

`background-attachment: fixed / scroll / local`： 设置背景图像是否固定或者随着页面的其余部分滚动。

- `fixed`: 背景图片不会随着页面的滚动而滚动。
- `scroll`: 背景图片随着页面的滚动而滚动，这是默认的。
- `local`: 背景图片会随着元素内容的滚动而滚动。
- `inherit`: 指定 background-attachment 的设置应该从父元素继承。

---

### 答案 3（@d4c-27，0 👍）

scroll:默认值，背景图相对于元素固定，背景随页面滚动而移动，即背景和内容绑定。
对于可以滚动的元素（设置为overflow:scroll的元素）。当background-attachment设置为scroll时，背景图不会随元素内容的滚动而滚动

fixed：背景图相对于视口固定，所以随页面滚动背景不动，相当于背景被设置在了body上。
local：背景图相对于元素内容固定，
inhert:继承，没什么说的。

---
