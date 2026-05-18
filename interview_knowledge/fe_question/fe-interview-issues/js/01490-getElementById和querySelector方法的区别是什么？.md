---
id: "fe-1490"
title: "getElementById和querySelector方法的区别是什么？"
issue_number: 1490
issue_url: "https://github.com/haizlin/fe-interview/issues/1490"
labels: ["js"]
created_at: "2019-11-06T20:38:44Z"
direction: "frontend"
category: "js"
---

# getElementById和querySelector方法的区别是什么？

## 题目原文（来自 Issue #1490）

第205天 getElementById和querySelector方法的区别是什么？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（4 条评论）

### 答案 1（@eastFang，0 👍）

getElementById 传入的值是dom的id
querySelector 传入的值 #id, .class, tag。。。,且命中第一个元素.
是这样的？

---

### 答案 2（@chenweihuan，0 👍）

getElementByXXX 获取的是动态集合，querySelecto或querySelectorAll获取的是静态集合。
```js
<ul id="ul">
    <li>1</li>
    <li>2</li>
    <li>3</li>
</ul>

//demo1
var ul = document.getElementById('ul'),
     lis = document.getElementsByTagName("li");
for(var i = 0; i < lis.length ; i++){
     ul.appendChild(document.createElement("li"));
}
console.log(lis.length);  //会卡死浏览器，因为li的长度一直在变大

//demo2
var ul = document.getElementById('ul'),
    lis = document.querySelectorAll("li");
for(var i = 0; i < lis.length ; i++){
     ul.appendChild(document.createElement("li"));
}
console.log(lis.length);  //3
```

---

### 答案 3（@jsThin，0 👍）

> getElementById 传入的值是dom的id
> querySelector 传入的值 #id, .class, tag。。。,且命中第一个元素.
> 是这样的？

可以用querySelectorAll 命中所有元素

---

### 答案 4（@xiaoqiangz，0 👍）

getElementById是根据domID获取元素
querySelector：返回文档中与指定选择器或选择器组匹配的第一个 [Element](https://developer.mozilla.org/zh-CN/docs/Web/API/Element)对象。 如果找不到匹配项，则返回null。

---
