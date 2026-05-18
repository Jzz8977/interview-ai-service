---
id: "fe-1415"
title: "stopPropagation()和preventDefault()这两个方法有什么区别？"
issue_number: 1415
issue_url: "https://github.com/haizlin/fe-interview/issues/1415"
labels: ["js"]
created_at: "2019-10-20T20:39:39Z"
direction: "frontend"
category: "js"
---

# stopPropagation()和preventDefault()这两个方法有什么区别？

## 题目原文（来自 Issue #1415）

第188天 stopPropagation()和preventDefault()这两个方法有什么区别？

## 社区答案（4 条评论）

### 答案 1（@hengliyin，1 👍）

stopPropagation 是阻止事件冒泡，即冒泡事件到当前元素处就终止了，不会继续向上级元素传递。

preventDefault 是阻止默认事件，例如：在 a 标签的 click 事件中执行了该方法，则不会进行默认的链接跳转。

---

### 答案 2（@qhdxwdm，0 👍）

stopPropagation 是阻止冒泡
preventDefault 阻止默认事件

---

### 答案 3（@nowherebutup，0 👍）

阻止冒泡和阻止默认事件区别

---

### 答案 4（@xiaoqiangz，0 👍）

stopPropagation： 阻止冒泡
preventDefault： 阻止默认事件


---
