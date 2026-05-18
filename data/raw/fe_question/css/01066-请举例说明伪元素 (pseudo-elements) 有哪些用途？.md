---
id: "fe-1066"
title: "请举例说明伪元素 (pseudo-elements) 有哪些用途？"
issue_number: 1066
issue_url: "https://github.com/haizlin/fe-interview/issues/1066"
labels: ["css"]
created_at: "2019-08-14T20:31:54Z"
direction: "frontend"
category: "css"
---

# 请举例说明伪元素 (pseudo-elements) 有哪些用途？

## 题目原文（来自 Issue #1066）

第121天 请举例说明伪元素 (pseudo-elements) 有哪些用途？

## 社区答案（4 条评论）

### 答案 1（@xiangshuo1992，0 👍）

1. 作为实际DOM元素使用
2. 作为一些视觉装饰性的元素使用


---

### 答案 2（@LinStan，0 👍）

可以用于给元素添加伪元素来调整布局。
可以添加伪元素，通过content添加内容

---

### 答案 3（@forever-z-133，0 👍）

1. 可以不用再多写一个 dom
2. 可以用 content 搭配出很多效果

例子：
1. 固定尺寸 2:1 的容器
2. 文本前后增加 icon 或图片
3. 使用 data-* 和 content: attr(data-*) 搭配
4. 使用 :hover 和 content 搭配出很多效果
5. 作为修饰元素
6. 使用 content: counter() 玩有序数字
7. 参与 inline-block 垂直居中

---

### 答案 4（@nowherebutup，0 👍）

我经常用于装饰性的元素,不用再多写一个其他元素

---
