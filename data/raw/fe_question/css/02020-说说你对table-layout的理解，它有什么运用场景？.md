---
id: "fe-2020"
title: "说说你对table-layout的理解，它有什么运用场景？"
issue_number: 2020
issue_url: "https://github.com/haizlin/fe-interview/issues/2020"
labels: ["css"]
created_at: "2020-03-07T20:39:06Z"
direction: "frontend"
category: "css"
---

# 说说你对table-layout的理解，它有什么运用场景？

## 题目原文（来自 Issue #2020）

第327天 说说你对table-layout的理解，它有什么运用场景？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@longhui520，0 👍）

 - table-layout 值为 fixed时单元格的宽度只与表格，单元格的宽度有关，与内容无关
 - table-layout 值为 auto 时，单元格的宽度为当前列的最长行有的宽度来计算
 - 如果想要一个table固定大小，里面的文字强制换行(尤其是在一长串英文文本，并且中间无空格分隔的情况下)，以达到使过长的文字不撑破表格的目的，一般是使用样式：table-layout:fixed。

---
