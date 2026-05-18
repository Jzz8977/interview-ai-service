---
id: "fe-2399"
title: "css中的url()要不要加引号？说说你的理解"
issue_number: 2399
issue_url: "https://github.com/haizlin/fe-interview/issues/2399"
labels: ["css"]
created_at: "2020-05-19T20:37:42Z"
direction: "frontend"
category: "css"
---

# css中的url()要不要加引号？说说你的理解

## 题目原文（来自 Issue #2399）

第400天 css中的url()要不要加引号？说说你的理解
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（3 条评论）

### 答案 1（@jsThin，0 👍）

标准是要加的，不加也能用
但是从安全角度上看，最好加上，否则容易被xss攻击

---

### 答案 2（@liulinmei，0 👍）

可以加，也可以不加。这个跟html标签的属性书写可以加引号也可以不加引号是一样的道理，当然如果属性中含有特殊字符比如空格则需要加空格，否则会引起浏览器解析错误。如果想养成良好的程序书写习惯，则最好加上引号，这是标准做法。

但是从安全角度来讲是要加上的...
否则容易被xss
因为url里面加了引号的话意味着url里面的内容是字符串...
但是不加引号的话传过来的万一是  下面的这种格式的话：

  );url("http://www.xss.xss")    

就把cookie什么的可能泄露出去了

---

### 答案 3（@HappyLeiLei，0 👍）

规范写法要加 防止xss

---
