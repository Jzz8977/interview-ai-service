---
id: "fe-241"
title: "box-sizing常用的属性有哪些？分别有什么作用？"
issue_number: 241
issue_url: "https://github.com/haizlin/fe-interview/issues/241"
labels: ["css"]
created_at: "2019-06-12T20:34:04Z"
direction: "frontend"
category: "css"
---

# box-sizing常用的属性有哪些？分别有什么作用？

## 题目原文（来自 Issue #241）

第58天 box-sizing常用的属性有哪些？分别有什么作用？

## 社区答案（7 条评论）

### 答案 1（@yxkhaha，3 👍）

*  box-sizing常用的属性有 content-box 和 border-box。
* content-box 盒子的宽度不包含 border和padding，border-box盒子的宽度包含border 和padding。

---

### 答案 2（@xiangshuo1992，1 👍）

`content-box | border-box` 用的最多的就是后者，将border，padding全部计算在内。

---

### 答案 3（@smile-2008，1 👍）

> * box-sizing常用的属性有 content-box 和 border-box。
> * content-box 盒子的宽度不包含 border和padding，border-box盒子的宽度包含border 和padding。



---

### 答案 4（@rocky-191，0 👍）

为了处理怪异盒子和标准盒子

---

### 答案 5（@jiamianmao，0 👍）

补充一下，我记得老 Firefox 支持过 padding-box，后取消了。

---

### 答案 6（@Toeat，0 👍）

border-box手机端写盒模型的时候很方便

---

### 答案 7（@lizhesystem，0 👍）

- content-box :默认值,比如你设置一个宽度100px的元素的`padding`和`border`，`padding`和`border`会增加到这100px盒子的外面,不包含在100px宽度里面。

- border-box：和上面的属性刚好相反,设置的边框和padding都包含在100px内,如果计算盒子的实际面积的话要减去padding+border的值。

默认属性`content-box`设置`border`和`padding`效果，盒子撑大到140px：

![image](https://user-images.githubusercontent.com/35909339/82423284-26913f80-9ab6-11ea-8382-cdbebdfdd271.png)

`border-box`属性设置`border`和`padding`，盒子没撑大，padding和border都在盒子里面：

![image](https://user-images.githubusercontent.com/35909339/82423300-2d1fb700-9ab6-11ea-8781-ab693f1ef48d.png)

``` javascript
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Title</title>
    <style>
        .content {
            height: 200px;
            width: 200px;
            background-color: cornsilk;
            display: flex;
            justify-content: center;
        }

        .inner {
            height: 100px;
            box-sizing: border-box;
            width: 100px;
            background-color: darkorange;
            border: 10px darkseagreen solid;
            /*设置10px内边距,你会发现盒子由原来的100ox变成了120px宽(左右各10padding),撑大了， 
               再加上上面的边框，整体大小变成了140px*/
            padding: 10px;
        }
    </style>
</head>
<body>

<div class="content">
    <div class="inner">100px的盒子</div>
</div>
</body>
</html>
```

---
