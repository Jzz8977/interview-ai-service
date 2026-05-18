---
id: "fe-2656"
title: "@media print可以用来控制web打印样式吗？"
issue_number: 2656
issue_url: "https://github.com/haizlin/fe-interview/issues/2656"
labels: ["css"]
created_at: "2020-07-16T21:27:59Z"
direction: "frontend"
category: "css"
---

# @media print可以用来控制web打印样式吗？

## 题目原文（来自 Issue #2656）

第458天 @media print可以用来控制web打印样式吗？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（3 条评论）

### 答案 1（@Zhangtiedan，0 👍）

不可以

---

### 答案 2（@zhaofeipeter，0 👍）

可以

---

### 答案 3（@censek，0 👍）

可以。

```css
@media print {
  @page {
    margin: 20mm 10mm 15mm 10mm;
  }
}
```


---
