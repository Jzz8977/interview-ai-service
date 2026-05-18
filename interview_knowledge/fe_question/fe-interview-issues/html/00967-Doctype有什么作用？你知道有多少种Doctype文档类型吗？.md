---
id: "fe-967"
title: "Doctype有什么作用？你知道有多少种Doctype文档类型吗？"
issue_number: 967
issue_url: "https://github.com/haizlin/fe-interview/issues/967"
labels: ["html"]
created_at: "2019-07-21T20:37:54Z"
direction: "frontend"
category: "html"
---

# Doctype有什么作用？你知道有多少种Doctype文档类型吗？

## 题目原文（来自 Issue #967）

第97天 Doctype有什么作用？你知道有多少种Doctype文档类型吗？

## 社区答案（7 条评论）

### 答案 1（@smile-2008，1 👍）

> 用于标识该文件编写是基于哪个HTML版本的语法。
> HTML4.01有三种 strict transitional framset
> XML 也有三种一样的
> 还有一个HTML 5
> 其中Strict是不包括展示性和废弃的属性 以及框架集framset
> transitional 包括展示性和废弃属性 不包含框架集
> framset 在transitional 基础上包括框架集



---

### 答案 2（@LinStan，0 👍）

用于标识该文件编写是基于哪个HTML版本的语法。
HTML4.01有三种 strict transitional framset
XML 也有三种一样的
还有一个HTML 5
其中Strict是不包括展示性和废弃的属性 以及框架集framset
transitional 包括展示性和废弃属性 不包含框架集
framset 在transitional 基础上包括框架集

---

### 答案 3（@NicholasBaiYa，0 👍）

表示是哪个版本的HTML。
HTML5,XML，

---

### 答案 4（@nowherebutup，0 👍）

表明当前文档基于HTML的版本
```html
<-- html5-->
<!DOCTYPE html>
<-- html4-->
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Frameset//EN" 
"http://www.w3.org/TR/html4/frameset.dtd">

```

---

### 答案 5（@xxf1996，0 👍）

`DOCTYPE`声明指定了浏览器对于`HTML`文档解析的类型；
- `HTML5`的`DOCTYPE`只有一种：
```html
<!DOCTYPE html>
```
- `HTML4.01`的`DOCTYPE`有三种：`Strict`，`Transitional`和`Frameset`；

参考文档：[HTML &lt;!DOCTYPE&gt; 标签](http://www.w3school.com.cn/tags/tag_doctype.asp)

---

### 答案 6（@JiangXue93，0 👍）

<code>"&lt;!DOCTYPE html>"</code> ，这个声明的目的是防止浏览器在渲染文档时，切换到我们称为“[怪异模式(兼容模式)](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Quirks_Mode_and_Standards_Mode)”的渲染模式。“<!DOCTYPE html>" 确保浏览器按照最佳的相关规范进行渲染，而不是使用一个不符合规范的渲染模式。

> 请确定你把 DOCTYPE 正确地放在 HTML 文件的顶端。任何放在 DOCTYPE 前面的东西，比如批注或 XML 声明，会令 Internet Explorer 9 或更早期的浏览器触发怪异模式。

> 在 HTML5中，DOCTYPE 唯一的作用是启用标准模式。更早期的 HTML 标准会附加其他意义，但没有任何浏览器会将 DOCTYPE 用于怪异模式和标准模式之间互换以外的用途。

参考：[MDN](https://developer.mozilla.org/zh-CN/docs/Glossary/Doctype)

---

### 答案 7（@shuai4983958，0 👍）

    1、 Doctype的作用 
        文档类型声明，作用是防止浏览器在渲染html文档时，切换到我们称之为怪异模式（兼容模式）的渲染模式。
    2、Doctype文档类型的种类
       （1）在 HTML 4.01和XML  中有三种<!DOCTYPE> 声明
           Strict是不包括展示性和废弃的属性 以及框架集framset
           transitional 包括展示性和废弃属性 不包含框架集
           framset 在transitional 基础上包括框架集
       （2）在 HTML5 中只有一种：
           <!DOCTYPE html>
           在 HTML5中，DOCTYPE 唯一的作用是启用标准模式。更早期的 HTML 标准会附加其他意义，但没有任何浏览器会将 DOCTYPE 用于怪异模式和标准模式之间互换以外的用途。
    3、注意！
       （1）位置必须放在文档顶端，任何放在 DOCTYPE 前面的东西，比如批注或 XML 声明，会令 IE9 或更早期的浏览器触发怪异模式。
       （2）DOCTYPE不是HTML标签，它是一个它是浏览器模式渲染的指令，更没有结束标签。
       （3）<!DOCTYPE> 声明对大小写不敏感。

---
