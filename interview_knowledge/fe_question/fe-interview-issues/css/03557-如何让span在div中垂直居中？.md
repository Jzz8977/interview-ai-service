---
id: "fe-3557"
title: "如何让span在div中垂直居中？"
issue_number: 3557
issue_url: "https://github.com/haizlin/fe-interview/issues/3557"
labels: ["css"]
created_at: "2021-02-12T20:38:12Z"
direction: "frontend"
category: "css"
---

# 如何让span在div中垂直居中？

## 题目原文（来自 Issue #3557）

第669天 如何让span在div中垂直居中？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@selicens，0 👍）

```javascript
<style>
           .span{
            display:flex;
            justify-content:center;
            align-items:center;
}
</style>

---

### 答案 2（@GavinSong123，0 👍）

1. flex布局
2. 行高等于div高度
3. vertical-align：middle

---
