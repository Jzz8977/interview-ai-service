---
id: "fe-2462"
title: "使用delete删除数组，其长度会改变吗？"
issue_number: 2462
issue_url: "https://github.com/haizlin/fe-interview/issues/2462"
labels: ["js"]
created_at: "2020-06-02T20:39:35Z"
direction: "frontend"
category: "js"
---

# 使用delete删除数组，其长度会改变吗？

## 题目原文（来自 Issue #2462）

第414天 使用delete删除数组，其长度会改变吗？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（5 条评论）

### 答案 1（@zhimianhub，0 👍）

不会

---

### 答案 2（@zhiyual，0 👍）

不会

---

### 答案 3（@OriX0，0 👍）

delete删除数组 长度不会改变

因为 `delete obj.key` 是通过 `key` 来移除对应的值

正确且常用的方法 为`arr.splice(index[,deleteCount])`

---

### 答案 4（@bozaigao，0 👍）

长度不会改变，这里引生出另一个知识点，通过设置数组的length为0，可以清空数组。

---

### 答案 5（@xiaoqiangz，0 👍）

长度不会变， 例如  `var arr = [1, 2, 3]  delete arr[1]` -> [1, ,3]，如果将数组的length设为0，则会清空数组。

---
