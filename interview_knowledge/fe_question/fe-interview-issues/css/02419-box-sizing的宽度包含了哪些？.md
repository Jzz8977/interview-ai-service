---
id: "fe-2419"
title: "box-sizing的宽度包含了哪些？"
issue_number: 2419
issue_url: "https://github.com/haizlin/fe-interview/issues/2419"
labels: ["css"]
created_at: "2020-05-24T20:38:04Z"
direction: "frontend"
category: "css"
---

# box-sizing的宽度包含了哪些？

## 题目原文（来自 Issue #2419）

第405天 box-sizing的宽度包含了哪些？
#241
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@JsonMox，0 👍）

这个得根据box-sizing来计算：

1.box-sizing: content-box;
 width = width + 2border + 2padding
2.box-sizing: border-box;
width = width
但是元素内部会被压缩，content = width - 2border - 2padding

---

### 答案 2（@simple5960，0 👍）

楼上的说反了吧

---
