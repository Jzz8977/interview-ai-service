---
id: "fe-3064"
title: "请问css/html/js/img的下载顺序是怎样的？都是并发执行的吗？"
issue_number: 3064
issue_url: "https://github.com/haizlin/fe-interview/issues/3064"
labels: ["js"]
created_at: "2020-10-15T20:39:30Z"
direction: "frontend"
category: "js"
---

# 请问css/html/js/img的下载顺序是怎样的？都是并发执行的吗？

## 题目原文（来自 Issue #3064）

第549天 请问css/html/js/img的下载顺序是怎样的？都是并发执行的吗？
作者：Alex
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@canvay，0 👍）

应该是按照html内容的先后顺序加载吧
css/js默认是阻塞式加载
img是异步加载
所以默认情况下应该只有img是并发执行的
另外，可通过script标签的async属性将js加载改成异步的

---
