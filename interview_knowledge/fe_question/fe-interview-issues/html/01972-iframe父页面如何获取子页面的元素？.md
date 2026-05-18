---
id: "fe-1972"
title: "iframe父页面如何获取子页面的元素？"
issue_number: 1972
issue_url: "https://github.com/haizlin/fe-interview/issues/1972"
labels: ["html"]
created_at: "2020-02-27T20:58:17Z"
direction: "frontend"
category: "html"
---

# iframe父页面如何获取子页面的元素？

## 题目原文（来自 Issue #1972）

第318天 iframe父页面如何获取子页面的元素？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@forever-z-133，0 👍）

1. 在父页面监听 onmessage，子页面 postMessage。
2. $('iframe')[0].contentWindow.document.getElementById
3. document.frames['xx'].document.getElementById

---

### 答案 2（@longhui520，0 👍）

  - window.frames["iframe的id"].contentDocument.getElementsByClassName("classname")
 -   document.getElementById('myiframe').contentWindow.
document.getElementsByClassName("classname")
 - $(window.frames["iframe的id"].contentDocument.documentElement).find(".classname")
 - $("#myiframe").contents().find(".classname")

---
