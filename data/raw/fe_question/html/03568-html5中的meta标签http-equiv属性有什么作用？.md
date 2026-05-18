---
id: "fe-3568"
title: "html5中的meta标签http-equiv属性有什么作用？"
issue_number: 3568
issue_url: "https://github.com/haizlin/fe-interview/issues/3568"
labels: ["html"]
created_at: "2021-02-15T20:36:34Z"
direction: "frontend"
category: "html"
---

# html5中的meta标签http-equiv属性有什么作用？

## 题目原文（来自 Issue #3568）

第672天 html5中的meta标签http-equiv属性有什么作用？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@fayeah，1 👍）

`http-equiv`是http5新增的属性，用于把 content 属性关联到 HTTP 头部，可模拟响应头。例如：

- content-type: 声明网页字符编码
```JavaScript
<meta http-equiv="content-Type" content="text/html charset=UTF-8">
```
- refresh:每30秒刷新一次页面
```JavaScript
<meta http-equiv="refresh" content="30">
```

参考：
- https://segmentfault.com/a/1190000010342600
- https://www.runoob.com/tags/tag-meta.html

---

### 答案 2（@overwatch555，0 👍）

给浏览器发送信息，用于准确显示网页

---
