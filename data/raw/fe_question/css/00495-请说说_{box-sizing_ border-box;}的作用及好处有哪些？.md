---
id: "fe-495"
title: "请说说*{box-sizing: border-box;}的作用及好处有哪些？"
issue_number: 495
issue_url: "https://github.com/haizlin/fe-interview/issues/495"
labels: ["css"]
created_at: "2019-06-23T20:37:39Z"
direction: "frontend"
category: "css"
---

# 请说说*{box-sizing: border-box;}的作用及好处有哪些？

## 题目原文（来自 Issue #495）

第69天 请说说`*{box-sizing: border-box;}`的作用及好处有哪些？

## 社区答案（5 条评论）

### 答案 1（@smile-2008，1 👍）

> #### 作用: 将padding和border包括在width内
> #### 好处: 更符合我们通常对一个「盒子」尺寸的认知,省掉一些计算



---

### 答案 2（@git710，0 👍）

#### 作用: 将padding和border包括在width内
#### 好处: 更符合我们通常对一个「盒子」尺寸的认知,省掉一些计算

---

### 答案 3（@Vi-jay，0 👍）

还是喜欢用默认的content-box 不考虑老版ie  比较通配符的性能较差  第三方的UI库的盒模型也都是标准盒模型

---

### 答案 4（@kruzabc，0 👍）

很多网站和样式都是 `boder-box` , 包括淘宝h5版本5和饿了么。 `boder-box` 对元素设定固定尺寸之后js获取到的值是固定的。

---

### 答案 5（@zxcdsaqwe123，0 👍）

这样不管border和padding的值是多少，盒子在页面中的占地大小不会发生改变

---
