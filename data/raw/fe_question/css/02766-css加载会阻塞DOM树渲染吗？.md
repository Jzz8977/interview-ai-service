---
id: "fe-2766"
title: "css加载会阻塞DOM树渲染吗？"
issue_number: 2766
issue_url: "https://github.com/haizlin/fe-interview/issues/2766"
labels: ["css"]
created_at: "2020-08-11T20:38:06Z"
direction: "frontend"
category: "css"
---

# css加载会阻塞DOM树渲染吗？

## 题目原文（来自 Issue #2766）

第484天 css加载会阻塞DOM树渲染吗？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（3 条评论）

### 答案 1（@longhui520，0 👍）

- css 会阻塞渲染，但是不会阻塞dom的解析

---

### 答案 2（@Alex-Li2018，0 👍）

css资源的加载时开的一个异步进程的,dom的解析是在另外一个进程,所以不会阻塞,但是会阻塞render tree的形成进而影响页面的布局

---

### 答案 3（@zhangyu-lucy，0 👍）

1.css加载不会阻塞DOM树的解析
2.css加载会阻塞DOM树的渲染
3.css加载会阻塞后面js语句的执行

---
