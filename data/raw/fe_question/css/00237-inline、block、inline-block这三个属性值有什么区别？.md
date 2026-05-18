---
id: "fe-237"
title: "inline、block、inline-block这三个属性值有什么区别？"
issue_number: 237
issue_url: "https://github.com/haizlin/fe-interview/issues/237"
labels: ["css"]
created_at: "2019-06-11T20:37:10Z"
direction: "frontend"
category: "css"
---

# inline、block、inline-block这三个属性值有什么区别？

## 题目原文（来自 Issue #237）

第57天 inline、block、inline-block这三个属性值有什么区别？

## 社区答案（5 条评论）

### 答案 1（@MY729，2 👍）

**inline**：  行内元素，元素不独占一行，不可以修改宽高
**block**： 块级元素，元素独占一行，可以修改宽高
**inline-block**： 行内块级元素，元素不独占一行，并且可以修改宽高

---

### 答案 2（@smile-2008，2 👍）

> **inline**： 行内元素，元素不独占一行，不可以修改宽高
> **block**： 块级元素，元素独占一行，可以修改宽高
> **inline-block**： 行内块级元素，元素不独占一行，并且可以修改宽高



---

### 答案 3（@xiangshuo1992，0 👍）

CSS显示模块分为内部显示类型和外部显示类型，内部显示类型是定义子元素如何参与内部布局，外部显示类型定义了父元素如何参与外部整个文档流的布局，所以 
inline-> inline-inline
block-> block-block
inline-block-> inline-block

他们的区别是分两块的，也就是内外部显示类型，参与文档布局的内外区别。

---

### 答案 4（@LeiDeMing，0 👍）

每个元素都两个盒子，外在盒子和内在盒子。外在盒子负责元素是可以一行显示，还是只能换行显示；内在盒子负责宽高、内容呈现什么的。
外在盒子-内在盒子
from 《css世界》

---

### 答案 5（@mengfei2611，0 👍）

inline： 行内元素，元素独占一行，不可以修改宽高
block： 块级元素，元素不独占一行，可以修改宽高
inline-block： 行内块级元素，元素不独占一行，并且可以修改宽高

---
