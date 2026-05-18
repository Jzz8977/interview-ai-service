---
id: "fe-1054"
title: "说说你对GPU的理解，举例说明哪些元素能触发GPU硬件加速？"
issue_number: 1054
issue_url: "https://github.com/haizlin/fe-interview/issues/1054"
labels: ["css"]
created_at: "2019-08-11T20:36:30Z"
direction: "frontend"
category: "css"
---

# 说说你对GPU的理解，举例说明哪些元素能触发GPU硬件加速？

## 题目原文（来自 Issue #1054）

第118天 说说你对GPU的理解，举例说明哪些元素能触发GPU硬件加速？

## 社区答案（2 条评论）

### 答案 1（@nowherebutup，0 👍）

- GPU: 图形处理器,用于处理图形有关的任务,用于渲染页面
- 在css中使用 transform: translateZ(0),可以开启GPU硬件加速

---

### 答案 2（@PointerToNextPole，0 👍）

除了使用 `transform: translateZ(0);` 之外，也可以使用 `will-change: translate;`

---
