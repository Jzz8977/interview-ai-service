---
id: "fe-2374"
title: "innerHTML有什么缺点？"
issue_number: 2374
issue_url: "https://github.com/haizlin/fe-interview/issues/2374"
labels: ["js"]
created_at: "2020-05-13T20:39:40Z"
direction: "frontend"
category: "js"
---

# innerHTML有什么缺点？

## 题目原文（来自 Issue #2374）

第394天 innerHTML有什么缺点？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@jsThin，0 👍）

修改或添加innerHTML，元素中的内容会被重新解析重建

---

### 答案 2（@zhaofeipeter，0 👍）

不能像“追加到innerhtml”一样使用； 
整个innerhtml内容被重新解析并构建成元素，因此它的速度要慢得多；
innerhtml不提供验证，因此我们可能会在文档中插入有效的和破坏性的html。

---

### 答案 3（@yangyi1987，0 👍）

innerHTML的修改和添加，元素中旧的内容被移除新的内容会被重新写入元素。innerHTML内容将会被重新解析和构建元素。例如
innerHTML+ = ”<img src="">“ 时，内容”归零” 重写，所有的图片和资源重新加载，这样会消耗更多的时间。

---
