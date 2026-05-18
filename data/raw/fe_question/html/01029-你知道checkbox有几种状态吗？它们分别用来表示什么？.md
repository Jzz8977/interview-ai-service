---
id: "fe-1029"
title: "你知道checkbox有几种状态吗？它们分别用来表示什么？"
issue_number: 1029
issue_url: "https://github.com/haizlin/fe-interview/issues/1029"
labels: ["html"]
created_at: "2019-08-05T20:33:38Z"
direction: "frontend"
category: "html"
---

# 你知道checkbox有几种状态吗？它们分别用来表示什么？

## 题目原文（来自 Issue #1029）

第112天 你知道checkbox有几种状态吗？它们分别用来表示什么？

## 社区答案（4 条评论）

### 答案 1（@xxf1996，7 👍）

影响`checkbox`状态的属性有`checked`，`disabled`和`indeterminate`；
- `checked`：选中/未选中状态；
- `disabled`：禁用/可用状态；
- `indeterminate`：用于表示复选框组介于全部选中或全部未选中之间的状态；

---

### 答案 2（@liuxiaole，0 👍）

+ 未选中
+ 半选中
+ 选中

由 checked 来控制 选中/ 未选中，由 indeterminate 来控制半选中状态，半选中不影响 checked 的值，只影响 UI 显示。

---

### 答案 3（@EragonBubble，0 👍）

checked - 选中
unchecked- 未选中
indeterminate - 不确定，不影响checkbox的值，只是让UI更友好一点

---

### 答案 4（@nowherebutup，0 👍）

- checked = true;选中
- checked = false; 未被勾选
- indeterminate = true; 半选钩中
- indeterminate = false; 半选未钩中

---
