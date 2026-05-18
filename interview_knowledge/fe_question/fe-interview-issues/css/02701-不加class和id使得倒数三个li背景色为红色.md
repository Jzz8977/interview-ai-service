---
id: "fe-2701"
title: "不加class和id使得倒数三个li背景色为红色"
issue_number: 2701
issue_url: "https://github.com/haizlin/fe-interview/issues/2701"
labels: ["css"]
created_at: "2020-07-27T20:38:10Z"
direction: "frontend"
category: "css"
---

# 不加class和id使得倒数三个li背景色为红色

## 题目原文（来自 Issue #2701）

第469天 不加class和id使得倒数三个li背景色为红色

[3+1官网](http://www.h-camel.com/index.html)

[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@paultyh，2 👍）

···
li:nth-last-child(1) {
   background-color: red;
}
li:nth-last-child(2) {
   background-color: red;
}
li:nth-last-child(3) {
   background-color: red;
 }
···
刚还在说这题目是不是有问题，看你github上题目改了

---
