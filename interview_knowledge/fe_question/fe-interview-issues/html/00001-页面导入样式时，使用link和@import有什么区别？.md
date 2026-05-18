---
id: "fe-1"
title: "页面导入样式时，使用link和@import有什么区别？"
issue_number: 1
issue_url: "https://github.com/haizlin/fe-interview/issues/1"
labels: ["html"]
created_at: "2019-04-17T04:54:05Z"
direction: "frontend"
category: "html"
---

# 页面导入样式时，使用link和@import有什么区别？

## 题目原文（来自 Issue #1）

[html] 第1天 页面导入样式时，使用link和@import有什么区别？

## 社区答案（100 条评论）

### 答案 1（@yxkhaha，583 👍）

区别：
1.link是HTML标签，@import是css提供的。
2.link引入的样式页面加载时同时加载，@import引入的样式需等页面加载完成后再加载。
3.link没有兼容性问题，@import不兼容ie5以下。
4.link可以通过js操作DOM动态引入样式表改变样式，而@import不可以。

---

### 答案 2（@xiangshuo1992，146 👍）

发现之前也思考过这个问题，今天复习了一下。
原文链接：https://xiangshuo.blog.csdn.net/article/details/52885924

先回答区别，再扩展一下。

- 区别1：link是XHTML标签，除了加载CSS外，还可以定义RSS等其他事务；@import属于CSS范畴，只能加载CSS。
- 区别2：link引用CSS时，在页面载入时同时加载；@import需要页面网页完全载入以后加载。 
所以会出现一开始没有css样式，闪烁一下出现样式后的页面(网速慢的情况下)
- 区别3：link是XHTML标签，无兼容问题；@import是在CSS2.1提出的，低版本的浏览器不支持。
- 区别4：link支持使用Javascript控制DOM去改变样式；而@import不支持。


在html设计制作中，css有四种引入方式。
## 方式一： 内联样式

内联样式，也叫行内样式，指的是直接在 HTML 标签中的 style 属性中添加 CSS。
示例：

```html
<div style="display: none;background:red"></div>
```

这通常是个很糟糕的书写方式，它只能改变当前标签的样式，如果想要多个 `<div>` 拥有相同的样式，你不得不重复地为每个 `<div>` 添加相同的样式，如果想要修改一种样式，又不得不修改所有的 style 中的代码。很显然，内联方式引入 CSS 代码会导致 HTML 代码变得冗长，且使得网页难以维护。

## 方式二： 嵌入样式
嵌入方式指的是在 HTML 头部中的 `<style>` 标签下书写 CSS 代码。
示例：

```html
<head>
    <style>

    .content {
        background: red;
    }

    </style>
</head>
```
嵌入方式的 CSS 只对当前的网页有效。因为 CSS 代码是在 HTML 文件中，所以会使得代码比较集中，当我们写模板网页时这通常比较有利。因为查看模板代码的人可以一目了然地查看 HTML 结构和 CSS 样式。因为嵌入的 CSS 只对当前页面有效，所以当多个页面需要引入相同的 CSS 代码时，这样写会导致代码冗余，也不利于维护。

## 方式三：链接样式

链接方式指的是使用 HTML 头部的 <head> 标签引入外部的 CSS 文件。
示例：

```html
<head>
    <link rel="stylesheet" type="text/css" href="style.css">
</head>
```
这是最常见的也是最推荐的引入 CSS 的方式。使用这种方式，所有的 CSS 代码只存在于单独的 CSS 文件中，所以具有良好的可维护性。并且所有的 CSS 代码只存在于 CSS 文件中，CSS 文件会在第一次加载时引入，以后切换页面时只需加载 HTML 文件即可。

## 方式四：导入样式
导入方式指的是使用 CSS 规则引入外部 CSS 文件。
示例：

```css
<style>
    @import url(style.css);
</style>
```
或者写在css样式中

```css
@charset "utf-8";
@import url(style.css);
*{ margin:0; padding:0;}
.notice-link a{ color:#999;}
```


---

### 答案 3（@qingleizhang123，61 👍）

1）从属关系的区别：link属于XHTML标签，而@import是CSS提供的语法规则，link除了加载CSS，还可以定义RSS，定义rel连接属性等，@import就只能加载CSS。
2）加载顺序的区别：页面加载时，link会同时被加载，而@import引用的CSS会等页面被加载完后再加载。
3）兼容性的区别：@import只有IE5以上才能被识别，而link是XHTML标签，无兼容问题。
4）DOM可控性区别：通过js操作DOM,可以插入link标签来改变样式；由于DOM方法是基于文档的，无法使用@import方式插入样式
5）权重区别(争议)：可参考：https://www.cnblogs.com/my--sunshine/p/6872224.html

---

### 答案 4（@undefinedYu，43 👍）

没留意这个区别啊。.... 尴尬的很

---

### 答案 5（@SSypp，30 👍）

看上面总结的就不多说了，就补充一点@import这个使用的方法，它必须得在<style></style>中使用
```html
<style> @import url(css/style.css); </style>
```

---

### 答案 6（@dajiaoyisheng，5 👍）

link以外联形式引入css,同步有阻塞@import属于新特性,异步.

---

### 答案 7（@zoneasa，2 👍）

1.link标签作用在页面，@import引用作用在css文件
2.link引用的css在页面加载时会同时加载，@import 引用的css在页面全部加载完成后开始加载
3.link引用的css可以被js的Dom获取进行操作，@import引用的css不能被Dom获取

---

### 答案 8（@seho-dev，2 👍）

html中link和@import的区别

link是一个html标签，import是css语法
执行顺序上，link在文档加载的时候就会被执行引入，而Import要等加载到本css之后才会加载import中的css
兼容性上，link是html标签，兼容所有浏览器，import是css2语法，所以在ie低版本上会有兼容问题

查询相关资料补充即修改:

加载顺序: link加载文档会被加载，import是等文档加载完毕之后，执行css的时候才会执行import
补充：link可以用js来操作dom，动态更改引入css内容，而import因为是css语法无法动态更改；

借鉴了大家的思想

---

### 答案 9（@RQSA，2 👍）

link和@import的区别：
（1）加载资源的限制
link是XHTML的标签，除了加载CSS文件外，还可以加载RSS等其他事物，如加载模板等。
@import只能加载CSS文件
（2）加载方式
如果用link引用CSS，则与页面同步加载
如果用@import引用CSS，则等页面完全载入后加载CSS文件，即异步加载
（3）兼容性

link是XHTML标签，没有兼容性问题
@import是在CSS2.1提出，不支持低版本的浏览器
（4）改变样式
link的标签是DOM元素，支持通过JavaScript控制DOM和修改样式，@import是一种方法，不支持

---

### 答案 10（@DugBiu，2 👍）

来源：link 是html 标签，@import : CSS 提供的方式
功能：link： 只能加载 CSS， @import：加载CSS、定义RSS...
加载顺序：link：页面一起同时被加载， @import：页面下载结束后被加载，在网速比较面的情况下页面会出现闪烁的情况
兼容性：link： 不存在兼容性，@import：不支持 IE5 

tip: link 支持通过 js 修改 DOM 的样式

---
