---
id: "fe-531"
title: "请问display:inline-block在什么时候会显示间隙？"
issue_number: 531
issue_url: "https://github.com/haizlin/fe-interview/issues/531"
labels: ["css"]
created_at: "2019-07-01T20:35:04Z"
direction: "frontend"
category: "css"
---

# 请问display:inline-block在什么时候会显示间隙？

## 题目原文（来自 Issue #531）

第77天 请问display:inline-block在什么时候会显示间隙？

## 社区答案（7 条评论）

### 答案 1（@hishuling，3 👍）

> > 空白间隙
> 
> 解决方法
> 1、全局font-size设置成0
> 2、
> 
> 取消两个div之间的空格

第二种方法需要在div上加上 vertical-align:bottom，消除底部间隙

---

### 答案 2（@smile-2008，1 👍）

> * display: inline-block 在IE67下会产生4px的空白间隙，原因是换行或空格会占据一定的位置。
> * 解决办法： 设置父元素的font-size: 0; letter-spaceing: -4px;



---

### 答案 3（@DBTXf，0 👍）

在标签中会回车符，回车符相当于空白符，多个连续的空白符会合并成一个空白符，而产生“空白间隙”。

---

### 答案 4（@YeYongFen，0 👍）

> 空白间隙

解决方法
1、全局font-size设置成0
2、<div class="left"></div><div class="right"></div>   取消两个div之间的空格

---

### 答案 5（@yxkhaha，0 👍）

* display: inline-block 在IE67下会产生4px的空白间隙，原因是换行或空格会占据一定的位置。
* 解决办法： 设置父元素的font-size: 0; letter-spaceing: -4px;

---

### 答案 6（@lookguy，0 👍）

父元素的font-size没有设置为0或者继承了非零的根元素font-size的时候

---

### 答案 7（@hou499，0 👍）

[[css] 第43天 span与span之间有看不见的空白间隔是什么原因引起的？有什么解决办法？ #162](https://github.com/haizlin/fe-interview/issues/162)



---
