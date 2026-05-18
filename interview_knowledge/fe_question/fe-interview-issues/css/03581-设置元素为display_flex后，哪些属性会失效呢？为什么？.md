---
id: "fe-3581"
title: "设置元素为display:flex后，哪些属性会失效呢？为什么？"
issue_number: 3581
issue_url: "https://github.com/haizlin/fe-interview/issues/3581"
labels: ["css"]
created_at: "2021-02-18T20:38:31Z"
direction: "frontend"
category: "css"
---

# 设置元素为display:flex后，哪些属性会失效呢？为什么？

## 题目原文（来自 Issue #3581）

第675天 设置元素为display:flex后，哪些属性会失效呢？为什么？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（3 条评论）

### 答案 1（@lt846786463，0 👍）

子元素的float、clear和vertical-align属性将失效

---

### 答案 2（@ThyeeZz，0 👍）

display: inline css属性还在但是行为模式变成了 inline-block吧

---

### 答案 3（@ghost，0 👍）

你好大佬们,我是一个小白,不知道我说的对不对,说错的地方请指出来
我发现默认的这种布局会有间隙,很明显的吧,
因为子元素全部是内联元素,而最后面的换行符也会被处理,所以这三个子元素之间会多出来一些空白间隙

<div class="parent">
        <input type="submit" value="登录">
        <span>或</span>
        <a href="javascript:;">使用其他登录</a>
</div> 

但是如果我把div设置成flex的话,这些子元素就没有空白间隙了,可能跟vertical-align有关吧

---
