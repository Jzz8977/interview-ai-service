---
id: "fe-588"
title: "a标签下的href=\"javascript:void(0)\"起到了什么作用？说说你对javascript:void(0)的理解？"
issue_number: 588
issue_url: "https://github.com/haizlin/fe-interview/issues/588"
labels: ["html"]
created_at: "2019-07-08T20:34:03Z"
direction: "frontend"
category: "html"
---

# a标签下的href="javascript:void(0)"起到了什么作用？说说你对javascript:void(0)的理解？

## 题目原文（来自 Issue #588）

第84天 a标签下的href="javascript:void(0)"起到了什么作用？说说你对javascript:void(0)的理解？

## 社区答案（9 条评论）

### 答案 1（@xxf1996，11 👍）

- ~~在`a`标签的`href`属性中写入`javascript: xxx`，实际上就是点击后执行`xxx`语句，覆盖其默认点击行为；~~ 该理解有误，正确的作用如下：
> 当用户点击一个以 javascript: URI 时，它会执行URI中的代码，然后用返回的值替换页面内容，除非返回的值是undefined。void运算符可用于返回undefined。(https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/void#JavaScript_URIs)
- `void`关键字在`js`的含义为执行一个表达式，但不会返回任何值（即`undefined`）；因此`void(0)`语句相当于执行表达式`0`，然后不返回任何值；
- 综上，`href="javascript:void(0)"`的作用是点击链接后不发生任何行为，常用于阻止页面刷新或跳转；

参考文档：

1. [javascript:void(0) 含义 | 菜鸟教程](https://www.runoob.com/js/js-void.html)
2. [&lt;a&gt; - HTML（超文本标记语言） | MDN](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/a#%E6%97%A0%E9%9A%9C%E7%A2%8D%E5%BB%BA%E8%AE%AE)
3. [void 运算符 - JavaScript | MDN](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/void)

---

### 答案 2（@smile-2008，2 👍）

> 执行一个函数，不跳转



---

### 答案 3（@dondonZh，1 👍）

引用 博客：javascript:是伪协议，表示url的内容通过javascript执行。void(0)表示不作任何操作，这样会防止链接跳转到其他页面。这么做往往是为了保留链接的样式，但不让链接执行实际操作，

---

### 答案 4（@fuhao97，0 👍）

上面的含义是，让超链接去执行一个js函数，而不是去跳转到一个地址，你还可以见到其他写法：
上面void(0)表示一个空的方法，也就是不执行
<a href="javascript:showInfo()">XXX</a>
上面表示去执行方法showInfo()；
仅此而已。
一般像你上面的写法时，一般都会给它添加一个onclick事件，通过事件去执行其他事情。


---

### 答案 5（@nowherebutup，0 👍）

点击a标签的时候,执行js函数,void(0)实际什么也不执行,避免了点击跳转,还可以写成 javascript:;,

---

### 答案 6（@daisybaicai，0 👍）

执行一个函数，不跳转

---

### 答案 7（@AnsonZnl，0 👍）

简单来说，就是阻止a的默认跳转事件

---

### 答案 8（@jiamianmao，0 👍）

不让其跳转。

顺便提示下：2019年8月，React 16.9发布了，弃用 javascript: 形式的不安全 URL，该版本会抛出警告。

---

### 答案 9（@zhangkuibao，0 👍）

void运算符的行为是，确保运算的返回值为undefined

---
