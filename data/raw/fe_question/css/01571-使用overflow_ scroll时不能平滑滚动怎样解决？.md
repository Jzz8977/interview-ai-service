---
id: "fe-1571"
title: "使用overflow: scroll时不能平滑滚动怎样解决？"
issue_number: 1571
issue_url: "https://github.com/haizlin/fe-interview/issues/1571"
labels: ["css"]
created_at: "2019-11-26T20:37:49Z"
direction: "frontend"
category: "css"
---

# 使用overflow: scroll时不能平滑滚动怎样解决？

## 题目原文（来自 Issue #1571）

第225天 使用overflow: scroll时不能平滑滚动怎样解决？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（4 条评论）

### 答案 1（@wheatup，5 👍）

```css
scroll-behavior: smooth;
```

---

### 答案 2（@lcyuhe，0 👍）

难道是scroll container的宽高没有写死？

---

### 答案 3（@Jack-rainbow，0 👍）

父元素尽量不要脱离文档流

---

### 答案 4（@lzkui2013，0 👍）

`-webkit-overflow-scrolling : touch;`

---
