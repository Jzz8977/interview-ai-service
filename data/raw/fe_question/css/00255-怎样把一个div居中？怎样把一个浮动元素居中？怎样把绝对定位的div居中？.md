---
id: "fe-255"
title: "怎样把一个div居中？怎样把一个浮动元素居中？怎样把绝对定位的div居中？"
issue_number: 255
issue_url: "https://github.com/haizlin/fe-interview/issues/255"
labels: ["css"]
created_at: "2019-06-15T20:35:49Z"
direction: "frontend"
category: "css"
---

# 怎样把一个div居中？怎样把一个浮动元素居中？怎样把绝对定位的div居中？

## 题目原文（来自 Issue #255）

第61天 怎样把一个div居中？怎样把一个浮动元素居中？怎样把绝对定位的div居中？

## 社区答案（3 条评论）

### 答案 1（@xn213，0 👍）

主要用到:
1. text-alin: center;
2. margin: 0 auto;
3. position: relative | absolute; left: 50%;
4. vertical-align: middle;
5. transform: translate(-50%);

---

### 答案 2（@xjt31012，0 👍）

假定是水平居中
div居中：
`margin:0  auto;`
浮动元素居中(div居中也可以用)：
`
margin-left: 50%;
transform: translate(-50%);
`
绝对定位的div居中：
`
{
   top:0;
   left:0;
   bottom:0;
   right:0;
   margin: auto;
}
`



---

### 答案 3（@smile-2008，0 👍）

> 主要用到:
> 
> 1. text-alin: center;
> 2. margin: 0 auto;
> 3. position: relative | absolute; left: 50%;
> 4. vertical-align: middle;
> 5. transform: translate(-50%);



---
