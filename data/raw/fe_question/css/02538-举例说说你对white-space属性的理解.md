---
id: "fe-2538"
title: "举例说说你对white-space属性的理解"
issue_number: 2538
issue_url: "https://github.com/haizlin/fe-interview/issues/2538"
labels: ["css"]
created_at: "2020-06-19T20:38:13Z"
direction: "frontend"
category: "css"
---

# 举例说说你对white-space属性的理解

## 题目原文（来自 Issue #2538）

第431天 举例说说你对white-space属性的理解
#1153
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@censek，0 👍）

#### 控制文本内容如何展示。

|值|说明|
|--|--|
|normal | 默认。空白会被浏览器忽略。
pre | 空白会被浏览器保留。其行为方式类似 HTML 中的 `<pre>` 标签。
nowrap | 文本不会换行，文本会在在同一行上继续，直到遇到 `<br>` 标签为止。
pre-wrap | 保留空白符序列，但是正常地进行换行。
pre-line | 合并空白符序列，但是保留换行符。
inherit | 规定应该从父元素继承 white-space 属性的值。



---
