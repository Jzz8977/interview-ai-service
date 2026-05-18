---
id: "fe-1772"
title: "html中p标签内为何不能嵌套div标签？"
issue_number: 1772
issue_url: "https://github.com/haizlin/fe-interview/issues/1772"
labels: ["html"]
created_at: "2020-01-13T20:36:14Z"
direction: "frontend"
category: "html"
---

# html中p标签内为何不能嵌套div标签？

## 题目原文（来自 Issue #1772）

第273天 html中p标签内为何不能嵌套div标签？
作者：一条有梦想的鱼
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（4 条评论）

### 答案 1（@censek，0 👍）

p 是行内 div 是块级

---

### 答案 2（@lizaiya，0 👍）

> p 是行内 div 是块级

p当真是行内?

---

### 答案 3（@lizaiya，0 👍）

不利于语义化

---

### 答案 4（@Wyt-GitHub8000，0 👍）

在HTML中，p标签是表示段落的语义标签，是一个块级元素，而div标签也是一个块级元素。根据HTML语义化的原则，段落中应该只包含文本，而不应该包含其他块级元素。因此，HTML规范不建议在p标签中嵌套div标签。

虽然在HTML5中可以在p标签中嵌套部分行内元素，但是仍然不建议在p标签中嵌套块级元素，因为这可能会导致渲染不一致、样式难以维护等问题。如果需要嵌套块级元素，应该使用其他的语义标签来包含它们。

---
