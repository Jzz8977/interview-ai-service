---
id: "fe-2612"
title: "通过设置表单的target=\"_blank\"来下载文件会被浏览器拦截吗？如何解决？"
issue_number: 2612
issue_url: "https://github.com/haizlin/fe-interview/issues/2612"
labels: ["html"]
created_at: "2020-07-07T20:36:34Z"
direction: "frontend"
category: "html"
---

# 通过设置表单的target="_blank"来下载文件会被浏览器拦截吗？如何解决？

## 题目原文（来自 Issue #2612）

第449天 通过设置表单的target="_blank"来下载文件会被浏览器拦截吗？如何解决？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@zhaofeipeter，0 👍）

不用表单下载，动态创建一个a标签，
设置href, target="_self"
然后a.click()
最后移除

---

### 答案 2（@godtail，0 👍）

浏览器主要拦截非用户点击产生的弹窗，如直接触发，异步、定时器触发等情况。

如果是用户点击触发不会拦截。

如果是非用户点击触发会被拦截。

针对异步被拦截情况，可以使用以下几种方案：

1. 提前请求获取下载地址；
2. 先打开窗口，获取下载地址，再修改窗口地址；
3. 异步转同步。

**如有误或遗漏，欢迎大家指正。**


---
