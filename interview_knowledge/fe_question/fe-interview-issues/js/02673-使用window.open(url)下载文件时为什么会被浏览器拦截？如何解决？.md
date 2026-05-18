---
id: "fe-2673"
title: "使用window.open(url)下载文件时为什么会被浏览器拦截？如何解决？"
issue_number: 2673
issue_url: "https://github.com/haizlin/fe-interview/issues/2673"
labels: ["js"]
created_at: "2020-07-20T20:39:28Z"
direction: "frontend"
category: "js"
---

# 使用window.open(url)下载文件时为什么会被浏览器拦截？如何解决？

## 题目原文（来自 Issue #2673）

第462天 使用window.open(url)下载文件时为什么会被浏览器拦截？如何解决？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@zhaofeipeter，3 👍）

如果浏览器发现window.open下载文件不是由用户触发，则会拦截
解决方案，二选一：
      1.将window.open放在按钮的单击事件中执行
       2.动态创建一个a标签，设置url 和 target,执行click,最后移除

---

### 答案 2（@tiyunchen，0 👍）

如果浏览器发现window.open下载文件不是由用户触发，则会拦截
解决方案，二选一：
1.将window.open放在按钮的单击事件中执行
2.动态创建一个a标签，设置url 和 target,执行click,最后移

-----------------------------------------------------------------------
如果是ajax请求发起的，上面第二种方式会被屏蔽掉

---
