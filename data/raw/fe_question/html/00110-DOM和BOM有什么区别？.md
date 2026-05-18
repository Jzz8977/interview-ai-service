---
id: "fe-110"
title: "DOM和BOM有什么区别？"
issue_number: 110
issue_url: "https://github.com/haizlin/fe-interview/issues/110"
labels: ["html"]
created_at: "2019-05-16T20:33:27Z"
direction: "frontend"
category: "html"
---

# DOM和BOM有什么区别？

## 题目原文（来自 Issue #110）

第31天 DOM和BOM有什么区别？

## 社区答案（6 条评论）

### 答案 1（@AnsonZnl，12 👍）

> BOM是Browser Object Model的缩写，即浏览器对象模型。DOM是Document Object Model的缩写，即文档对象模型。他们都是浏览器提供给JavaScript的API接口。

## BOM指 浏览器对象模型
提供了独立于内容而与浏览器窗口进行交互的对象。描述了与浏览器进行交互的方法和接口，可以对浏览器窗口进行访问和操作，譬如可以弹出新的窗口，改变状态栏中的文本。
## DOM指 文档对象模型
DOM 是针对 HTML 的基于树的 API。描述了处理网页内容的方法和接口，是 HTML 的API，DOM 把整个页面规划成由节点层级构成的文档。

注意: 只有 JS 的宿主环境是浏览器的时候才有 DOM 和 BOM ，在 Node 中是没有这两个对象的。

二者之间的关系说明如图：
![](https://gss0.baidu.com/-4o3dSag_xI4khGko9WTAnF6hhy/zhidao/wh%3D600%2C800/sign=2fef28877ff0f736d8ab44073a659f21/fc1f4134970a304ea194be02d6c8a786c8175c97.jpg)

---

### 答案 2（@Konata9，2 👍）

DOM 是 Document Object Model 的缩写。即文档对象模型，遵循 W3C 制定的标准。其本质就是 DOM 元素。
我们最早使用的 `document.getElementById` 获取到的对象就是 DOM 对象。利用 JS 操作某个 DOM 的颜色、形状、大小都是对 DOM 元素的操作。
在代码上可以理解为 `document` 开头的方法和属性。

BOM 是 Browser Object Model 的缩写。即浏览器对象模型，这并没有一套规定标准，每个浏览器都有自己的实现。但事实上在大部分主要的功能上都已经形成默契。
BOM 主要操作浏览器的行为，比如 `navigator`,`location`,`history`,`storage` 都为 BOM 的操作。其根对象是 `window`，可以理解为 `winodw` 开头的方法。

借用一张图片来表示 DOM 和 BOM 的关系就是，DOM 在 BOM 之内。

![](https://img-my.csdn.net/uploads/201212/18/1355820423_6946.jpg)

参考文章：
[JavaScript 学习：BOM 和 DOM 的区别和关联](https://blog.csdn.net/xiao__gui/article/details/8315148)

---

### 答案 3（@Vi-jay，0 👍）

DOM是页面元素节点对象
BOM是浏览器对象

---

### 答案 4（@blueRoach，0 👍）

- DOM

1. Document Object Model的缩写，指的是文档的对象模型
2. DOM是W3C的标准
3. 其根本是window.document

- BOM

1. Bowser Object Model的缩写，指的是浏览器对象模型
2. 每个类型的浏览器都有各自的标准
3. 其根本是window对象，主要的属性frames、location、history、navigator、screen




---

### 答案 5（@Iambecauseyouare，0 👍）

dom是文档对象模型，bom是浏览器对象模型
dom是操作文档的，bom是操作浏览器的


---

### 答案 6（@never123450，0 👍）

DOM（文档对象模型）和BOM（浏览器对象模型）是两个在Web开发中常用的概念，用于描述浏览器中的不同对象和功能。

DOM（文档对象模型）是指表示HTML或XML文档的树状结构。它提供了一种编程接口，允许开发者通过JavaScript或其他脚本语言来操作和修改文档的内容、结构和样式。DOM将HTML或XML文档解析为一个树形结构，其中每个元素、属性和文本都被表示为一个对象，开发者可以通过操作这些对象来修改文档的内容。

BOM（浏览器对象模型）是指表示浏览器窗口和浏览器功能的对象集合。它提供了一种编程接口，允许开发者通过JavaScript来控制浏览器的行为和与用户交互。BOM提供了一系列对象，如window、navigator、location、history等，开发者可以使用这些对象来获取和操作浏览器窗口、导航、历史记录等信息。

总结：
- DOM是用于操作和修改HTML或XML文档的对象模型，它提供了一种树状结构的编程接口。
- BOM是用于控制浏览器行为和与用户交互的对象模型，它提供了一系列对象来操作浏览器窗口和功能。

DOM和BOM是Web开发中两个重要的概念，它们共同构成了浏览器环境中的编程接口，使开发者能够操作和控制网页的内容和浏览器的行为。

---
