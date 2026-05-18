---
id: "fe-1276"
title: "css的linear-gradient有什么作用呢？"
issue_number: 1276
issue_url: "https://github.com/haizlin/fe-interview/issues/1276"
labels: ["css"]
created_at: "2019-09-29T20:37:19Z"
direction: "frontend"
category: "css"
---

# css的linear-gradient有什么作用呢？

## 题目原文（来自 Issue #1276）

第167天 css的linear-gradient有什么作用呢？

## 社区答案（5 条评论）

### 答案 1（@xiangshuo1992，2 👍）

Gradient 是渐变，CSS3目前有三种渐变方式：
linear-gradient 线性渐变
radial-gradient 径向渐变
conic-gradient 圆锥渐变

线性渐变可以做渐变色背景，条纹背景等，这里我贴几张图
![image](https://user-images.githubusercontent.com/21164035/65847885-0cafba80-e376-11e9-8ead-c6e42ce9c4c3.png)
![image](https://user-images.githubusercontent.com/21164035/65847870-edb12880-e375-11e9-837a-7a5a40ef918c.png)

---

### 答案 2（@fireairforce，0 👍）

可以做一些条纹，比图片性能要好。

---

### 答案 3（@renchaoqiong，0 👍）

这个是css渐变，有水平渐变和径向渐变

---

### 答案 4（@vkboo，0 👍）

* 概念：线性渐变,向下/向上/向左/向右/对角方向,为了创建一个线性渐变，你必须至少定义两种颜色结点。颜色结点即你想要呈现平稳过渡的颜色。同时，你也可以设置一个起点和一个方向（或一个角度）

* demo
```CSS
/* 从上到下 */
#grad {
  background: linear-gradient(red, blue); 
}
/* 从左到右 */
#grad {
  background: linear-gradient(to right, red , blue); /* 标准的语法 */
}
/* 对角 */
#grad {
  background: linear-gradient(to right, red , blue); /* 标准的语法 */
}
/* 使用角度 */
#grad {
  background: linear-gradient(180deg, red, blue); /* 标准的语法 */
}
```

---

### 答案 5（@censek，0 👍）

> * 概念：线性渐变,向下/向上/向左/向右/对角方向,为了创建一个线性渐变，你必须至少定义两种颜色结点。颜色结点即你想要呈现平稳过渡的颜色。同时，你也可以设置一个起点和一个方向（或一个角度）
> * demo
> 
> ```css
> /* 从上到下 */
> #grad {
>   background: linear-gradient(red, blue); 
> }
> /* 从左到右 */
> #grad {
>   background: linear-gradient(to right, red , blue); /* 标准的语法 */
> }
> /* 对角 */
> #grad {
>   background: linear-gradient(to right, red , blue); /* 标准的语法 */
> }
> /* 使用角度 */
> #grad {
>   background: linear-gradient(180deg, red, blue); /* 标准的语法 */
> }
> ```

对角渐变是：
```css
background: linear-gradient(to bottom right, red, blue);
```

---
