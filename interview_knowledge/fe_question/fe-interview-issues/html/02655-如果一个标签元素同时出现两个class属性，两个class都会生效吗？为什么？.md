---
id: "fe-2655"
title: "如果一个标签元素同时出现两个class属性，两个class都会生效吗？为什么？"
issue_number: 2655
issue_url: "https://github.com/haizlin/fe-interview/issues/2655"
labels: ["html"]
created_at: "2020-07-16T21:26:36Z"
direction: "frontend"
category: "html"
---

# 如果一个标签元素同时出现两个class属性，两个class都会生效吗？为什么？

## 题目原文（来自 Issue #2655）

第458天 如果一个标签元素同时出现两个class属性，两个class都会生效吗？为什么？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（8 条评论）

### 答案 1（@paultyh，1 👍）

class类应该是生效的，具体怎么个执行书序取决于样式表中加载顺序，相同属性后来居上

---

### 答案 2（@zhang55555，0 👍）

只有第一个生效，鬼知道为什么

---

### 答案 3（@alanhe421，0 👍）

> 只有第一个生效，鬼知道为什么

并不是，后覆盖前

---

### 答案 4（@zhaofeipeter，0 👍）

亲测，第一个生效

---

### 答案 5（@paultyh，0 👍）

> 亲测，第一个生效

老哥可以把你的测试代码发上来嘛，想看看为什么

---

### 答案 6（@YOOYY，0 👍）

> > 亲测，第一个生效
> 
> 老哥可以把你的测试代码发上来嘛，想看看为什么

大概是这样的吧
```
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <style>
        .haha {
            color: blueviolet;
            width: 100px;
        }

        .hehe {
            color: brown;
            height: 100px;
        }
    </style>
</head>

<body>
    <div class="haha" class="hehe">111</div>
</body>

</html>
```
只有haha生效了，hehe没生效

---

### 答案 7（@paultyh，0 👍）

> > > 亲测，第一个生效
> > 
> > 
> > 老哥可以把你的测试代码发上来嘛，想看看为什么
> 
> 大概是这样的吧
> 
> ```
> <!DOCTYPE html>
> <html lang="en">
> 
> <head>
>     <meta charset="UTF-8">
>     <meta name="viewport" content="width=device-width, initial-scale=1.0">
>     <title>Document</title>
>     <style>
>         .haha {
>             color: blueviolet;
>             width: 100px;
>         }
> 
>         .hehe {
>             color: brown;
>             height: 100px;
>         }
>     </style>
> </head>
> 
> <body>
>     <div class="haha" class="hehe">111</div>
> </body>
> 
> </html>
> ```
> 
> 只有haha生效了，hehe没生效

同学，看了下你的代码，实际上多个class类的写法不是这样写的
正确的写法应该为
```
<div class="haha hehe">111</div>
```
具体为什么是这样写，是因为DOM节点的Attribute属性从来就不是一个数组，而是一个字符串
参考一下document.getElementsByTagName('div')得到的是一个数组，需要加上数组下标才可以正常使用
而document.getElementsByTagName('div')[0].getAttribute('class')获取该DOM节点的class属性为haha
后一个属性使用非法声明，所以报错了。
我们来从调试模式中看内部结构，如下两张图示意
![al89YD.png](https://s1.ax1x.com/2020/07/31/al89YD.png)
![al8AOI.png](https://s1.ax1x.com/2020/07/31/al8AOI.png)


---

### 答案 8（@YOOYY，0 👍）

> > > > 亲测，第一个生效
> > > 
> > > 
> > > 老哥可以把你的测试代码发上来嘛，想看看为什么
> > 
> > 
> > 大概是这样的吧
> > ```
> > <!DOCTYPE html>
> > <html lang="en">
> > 
> > <head>
> >     <meta charset="UTF-8">
> >     <meta name="viewport" content="width=device-width, initial-scale=1.0">
> >     <title>Document</title>
> >     <style>
> >         .haha {
> >             color: blueviolet;
> >             width: 100px;
> >         }
> > 
> >         .hehe {
> >             color: brown;
> >             height: 100px;
> >         }
> >     </style>
> > </head>
> > 
> > <body>
> >     <div class="haha" class="hehe">111</div>
> > </body>
> > 
> > </html>
> > ```
> > 
> > 
> > 只有haha生效了，hehe没生效
> 
> 同学，看了下你的代码，实际上多个class类的写法不是这样写的
> 正确的写法应该为
> 
> ```
> <div class="haha hehe">111</div>
> ```
> 
> 具体为什么是这样写，是因为DOM节点的Attribute属性从来就不是一个数组，而是一个字符串
> 参考一下document.getElementsByTagName('div')得到的是一个数组，需要加上数组下标才可以正常使用
> 而document.getElementByTagName('div')[0].getAttribute('class')获取该DOM节点的class属性为haha
> 后一个属性使用非法声明，所以报错了。
> 我们来从调试模式中看内部结构，如下两张图示意
> ![al89YD.png](https://camo.githubusercontent.com/617530b3c0c8adbcc423c1106467e7dbfd9d51d5/68747470733a2f2f73312e617831782e636f6d2f323032302f30372f33312f616c383959442e706e67)
> ![al8AOI.png](https://camo.githubusercontent.com/341f60ee76a194b31dd75a08917665d7efc5c051/68747470733a2f2f73312e617831782e636f6d2f323032302f30372f33312f616c38414f492e706e67)

你说的没错。。但我感觉这道题想表达的意思就是`<div class="haha" class="hehe">111</div>`这种情况。。

---
