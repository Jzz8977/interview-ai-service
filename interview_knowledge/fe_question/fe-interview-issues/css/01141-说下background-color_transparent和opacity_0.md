---
id: "fe-1141"
title: "说下background-color:transparent和opacity:0的区别是什么？"
issue_number: 1141
issue_url: "https://github.com/haizlin/fe-interview/issues/1141"
labels: ["css"]
created_at: "2019-09-01T20:35:10Z"
direction: "frontend"
category: "css"
---

# 说下background-color:transparent和opacity:0的区别是什么？

## 题目原文（来自 Issue #1141）

第139天 说下background-color:transparent和opacity:0的区别是什么？

## 社区答案（5 条评论）

### 答案 1（@cxwht，1 👍）

background-color:transparents是将背景设置为透明，而opacity:0但是将整个块都做透明，包括里面的内容

---

### 答案 2（@NicholasBaiYa，0 👍）

background-color:transparents 对应的是背景色（background-color）设为透明；
opacity:0 对应是该元素透明度设为0.（该元素所有内容）

---

### 答案 3（@nowherebutup，0 👍）

- background-color:transparents是将背景色设置为透明，
- opacity:0包括内容和背景

---

### 答案 4（@LinStan，0 👍）

background-color:transparents是将背景色设置为透明，内容仍可见。
opacity:0 包括内容和背景全部透明。

---

### 答案 5（@Konata9，0 👍）

- `background-color:transparent`: 只是把背景色设置为透明，并不会影响元素中的内容。可以利用 `transparent` 进行三角、扇形的设置。
- `opacity: 0`: 会影响整个元素，元素的内容也会被隐去。

---
