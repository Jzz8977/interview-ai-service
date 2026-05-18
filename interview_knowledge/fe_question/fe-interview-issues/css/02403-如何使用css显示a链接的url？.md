---
id: "fe-2403"
title: "如何使用css显示a链接的url？"
issue_number: 2403
issue_url: "https://github.com/haizlin/fe-interview/issues/2403"
labels: ["css"]
created_at: "2020-05-20T20:37:51Z"
direction: "frontend"
category: "css"
---

# 如何使用css显示a链接的url？

## 题目原文（来自 Issue #2403）

第401天 如何使用css显示a链接的url？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（3 条评论）

### 答案 1（@ferrinweb，0 👍）

```css
.some-a-tag:before {
  content: attr(href);
}
```

---

### 答案 2（@huatten，0 👍）

利用伪元素的content:attr(href)

---

### 答案 3（@xiongchen2012，0 👍）

```css
a::after{
content: attr(href);
}
```

---
