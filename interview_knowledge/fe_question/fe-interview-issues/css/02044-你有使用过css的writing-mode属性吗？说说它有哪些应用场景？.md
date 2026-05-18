---
id: "fe-2044"
title: "你有使用过css的writing-mode属性吗？说说它有哪些应用场景？"
issue_number: 2044
issue_url: "https://github.com/haizlin/fe-interview/issues/2044"
labels: ["css"]
created_at: "2020-03-11T20:48:15Z"
direction: "frontend"
category: "css"
---

# 你有使用过css的writing-mode属性吗？说说它有哪些应用场景？

## 题目原文（来自 Issue #2044）

第331天 你有使用过css的writing-mode属性吗？说说它有哪些应用场景？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（5 条评论）

### 答案 1（@carrie-xin，0 👍）

用过，该属性可以使文字垂直排列，比如在页面上展示春联

---

### 答案 2（@longhui520，0 👍）

   - 用于规定文字的书写方式
   - horizontal-tb 从左到右从上到下(水平书写)
   - vertical-rl  从上到下从右到左 (垂直书写)
   - vertiacl-lr 从上到下从左到右
   - sideways-rl：内容垂直方向从上到下排列
   - sideways-lr：内容垂直方向从下到上排列

---

### 答案 3（@forever-z-133，0 👍）

中英文处理有差别，标点符号处理不见得符合需求，浏览器表现不一致，所以最后用的其他方案

---

### 答案 4（@lincimy，0 👍）

控制文本的书写方式。或水平或垂直或从左到右或从右到左或从上到下或从下到上。
`writing-mode: horizontal-tb | vertical-rl | vertical-lr | sideways-rl | sideways-lr`
![1](https://user-images.githubusercontent.com/21234542/76585564-a41a5b80-6519-11ea-9e12-6aa1a447d11d.png)



---

### 答案 5（@jim888666，0 👍）

我实验了下 发现间距好大啊

---
