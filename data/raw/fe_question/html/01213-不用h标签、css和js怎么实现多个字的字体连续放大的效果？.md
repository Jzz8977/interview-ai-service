---
id: "fe-1213"
title: "不用h标签、css和js怎么实现多个字的字体连续放大的效果？"
issue_number: 1213
issue_url: "https://github.com/haizlin/fe-interview/issues/1213"
labels: ["html"]
created_at: "2019-09-16T20:36:26Z"
direction: "frontend"
category: "html"
---

# 不用h标签、css和js怎么实现多个字的字体连续放大的效果？

## 题目原文（来自 Issue #1213）

第154天 不用h标签、css和js怎么实现多个字的字体连续放大的效果？

## 社区答案（3 条评论）

### 答案 1（@zejunking，4 👍）

可以使用em单位实现相对于父级标签的字体放大或缩小(大于1即放大，小于1即缩小)
```html
<div style="font-size:16px;">parent<div style="font-size: 2em;">children</div></div>
```

---

### 答案 2（@xxf1996，1 👍）

可以使用`<big>`标签来不断的加大字体，但是这个标签现在已经被废弃使用了。

---

### 答案 3（@qhdxwdm，0 👍）

```
<big>
<font>
```
都可以，但是都不提倡

---
