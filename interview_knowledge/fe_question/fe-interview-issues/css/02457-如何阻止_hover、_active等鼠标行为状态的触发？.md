---
id: "fe-2457"
title: "如何阻止:hover、:active等鼠标行为状态的触发？"
issue_number: 2457
issue_url: "https://github.com/haizlin/fe-interview/issues/2457"
labels: ["css"]
created_at: "2020-06-01T20:37:37Z"
direction: "frontend"
category: "css"
---

# 如何阻止:hover、:active等鼠标行为状态的触发？

## 题目原文（来自 Issue #2457）

第413天 如何阻止:hover、:active等鼠标行为状态的触发？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@zxk0nly1，0 👍）

css3中的pointer-events设置为none

---

### 答案 2（@OriX0，0 👍）

css属性：`pointer-events: none;`

##### 应用

- 避免重复提交---按钮点击后 即增加该属性 使其不D:\Project\FE\DailyPractice\6.29\复习\html使用svg再能被点击
- 链接不可跳转---指定a标签加上该属性
- 点击被上方元素覆盖的下方链接---上方元素添加该属性

---
