---
id: "fe-163"
title: "JQuery的源码看过吗？能不能简单概括一下它的实现原理？"
issue_number: 163
issue_url: "https://github.com/haizlin/fe-interview/issues/163"
labels: ["js"]
created_at: "2019-05-28T20:37:11Z"
direction: "frontend"
category: "js"
---

# JQuery的源码看过吗？能不能简单概括一下它的实现原理？

## 题目原文（来自 Issue #163）

第43天 JQuery的源码看过吗？能不能简单概括一下它的实现原理？

## 社区答案（6 条评论）

### 答案 1（@myprelude，5 👍）

粗略的看过一点点
```javascript
(function(window,undefined,document){
  function jQuery(prop){
    return new jQuery.prototype.init()
  }
  jQuery.prototype = {
    contructor:jQuery,
    init:function(prop){},
    //  ...
 }
 jQuery.prototype.init.prototype = jQuery.prototype;
 window['jQuery'] = window['$'] = new jQuery()
})(window,undefined,document)
```
jQuery是通过封装浏览器原生的DOM API实现dom元素的选取，然后封装到jQuery对象中去，同时根据浏览器检测对不同浏览器操作不同的APi .jQuery 对象上高度集成了超的API。当然 jQuery 还有做的更多比如，我们可以new jQuery('div'),也可以直接$('div'),这个巧妙地运算就是上面init方法；如果页面已经有$时，jQuery会先将$接管把之前$的全局名保存下来 等后面使用是在释放、。。。大致了解。

---

### 答案 2（@smile-2008，1 👍）

> 粗略的看过一点点
> 
> ```js
> (function(window,undefined,document){
>   function jQuery(prop){
>     return new jQuery.prototype.init()
>   }
>   jQuery.prototype = {
>     contructor:jQuery,
>     init:function(prop){},
>     //  ...
>  }
>  jQuery.prototype.init.prototype = jQuery.prototype;
>  window['jQuery'] = window['$'] = new jQuery()
> })(window,undefined,document)
> ```
> 
> jQuery是通过封装浏览器原生的DOM API实现dom元素的选取，然后封装到jQuery对象中去，同时根据浏览器检测对不同浏览器操作不同的APi .jQuery 对象上高度集成了超的API。当然 jQuery 还有做的更多比如，我们可以new jQuery('div'),也可以直接$('div'),这个巧妙地运算就是上面init方法；如果页面已经有$时，jQuery会先将$接管把之前$的全局名保存下来 等后面使用是在释放、。。。大致了解。



---

### 答案 3（@cleverboy32，0 👍）

没看过。
猜测是 一个对象，上面集成了各种 api. 最后导出这个对象为 $ 符号使用。


---

### 答案 4（@tzjoke，0 👍）

匿名函数。。

---

### 答案 5（@jiamianmao，0 👍）

单例 + 链式调用

---

### 答案 6（@xiaoqiangz，0 👍）

> 粗略的看过一点点
> 
> ```js
> (function(window,undefined,document){
>   function jQuery(prop){
>     return new jQuery.prototype.init()
>   }
>   jQuery.prototype = {
>     contructor:jQuery,
>     init:function(prop){},
>     //  ...
>  }
>  jQuery.prototype.init.prototype = jQuery.prototype;
>  window['jQuery'] = window['$'] = new jQuery()
> })(window,undefined,document)
> ```
> 
> jQuery是通过封装浏览器原生的DOM API实现dom元素的选取，然后封装到jQuery对象中去，同时根据浏览器检测对不同浏览器操作不同的APi .jQuery 对象上高度集成了超的API。当然 jQuery 还有做的更多比如，我们可以new jQuery('div'),也可以直接这个巧妙地运算就是上面方法；如果页面已经有(′div′),这个巧妙地运算就是上面init方法；如果页面已经有时，jQuery会先将接管把之前接管把之前的全局名保存下来 等后面使用是在释放、。。。大致了解。

mark

---
