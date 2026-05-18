---
id: "fe-2104"
title: "css的加载会阻塞DOM树解析和渲染吗？为什么？"
issue_number: 2104
issue_url: "https://github.com/haizlin/fe-interview/issues/2104"
labels: ["css"]
created_at: "2020-03-20T20:38:26Z"
direction: "frontend"
category: "css"
---

# css的加载会阻塞DOM树解析和渲染吗？为什么？

## 题目原文（来自 Issue #2104）

第340天 css的加载会阻塞DOM树解析和渲染吗？为什么？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@longhui520，0 👍）

  - css的加载不会阻止DOM树的解析
   - css的加载会阻止DOM树的渲染，因为css的下载完成后解析成CSSOM与DOM生成渲染树后，页面才会渲染，绘制出来

---

### 答案 2（@eightHundreds，0 👍）

css加载会阻止JS的执行
JS会阻止DOM树的解析

---
