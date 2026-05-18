---
id: "fe-2680"
title: "使用text-align: justify怎么让单行也起作用？"
issue_number: 2680
issue_url: "https://github.com/haizlin/fe-interview/issues/2680"
labels: ["css"]
created_at: "2020-07-22T20:37:54Z"
direction: "frontend"
category: "css"
---

# 使用text-align: justify怎么让单行也起作用？

## 题目原文（来自 Issue #2680）

第464天 使用text-align: justify怎么让单行也起作用？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（3 条评论）

### 答案 1（@paultyh，2 👍）

楼上说的text-align-last属性有些地方是不支持的。
大致思路就是使应用部分不成为单行，在后面加点东西即可。
补充一条伪类解决方案
```
.text {
   text-align: justify;
}

.text:after {
  content:"";
  display:inline-block;
  width:100%;
}
```

---

### 答案 2（@zstings，0 👍）

text-align: justify;
text-align-last: justify;

---

### 答案 3（@sunchenggit，0 👍）

[借用张鑫旭大佬博客的文章](https://www.zhangxinxu.com/wordpress/2011/03/displayinline-blocktext-alignjustify%e4%b8%8b%e5%88%97%e8%a1%a8%e7%9a%84%e4%b8%a4%e7%ab%af%e5%af%b9%e9%bd%90%e5%b8%83%e5%b1%80/)

---
