---
id: "fe-998"
title: "请说说json和jsonp的区别？"
issue_number: 998
issue_url: "https://github.com/haizlin/fe-interview/issues/998"
labels: ["js"]
created_at: "2019-07-28T20:48:03Z"
direction: "frontend"
category: "js"
---

# 请说说json和jsonp的区别？

## 题目原文（来自 Issue #998）

第104天 请说说json和jsonp的区别？

## 社区答案（7 条评论）

### 答案 1（@LinStan，5 👍）

json是一种数据类型，一般前后端之间传递数据是通过json类型来实现的。

jsonp是一种用于跨域的技术。

jsonp可以跨域的原因大致如下：script标签可以实现跨域，而且可以跨域执行js文件，因此可以插入script标签来引入js文件，通过动态生成js文件，客户端通过执行js文件中的函数，获取返回值来得到需要的数据。

优点是兼容性较佳，支持服务器和浏览器的双向通信，缺点是只支持get请求。

---

### 答案 2（@HCLQ，1 👍）

json是一种数据结构
jsonp是一种跨域技术:
跨域是后端收到了请求并处理返回给前端,但浏览器发现跨域了抛出错误中止了请求,
因为script标签支持跨域运行, 后端根据前端请求动态生成*.js文件,前端构造script标签加载js文件,Js文件动态执行函数,将数据注入
例子:
```
前端发送请求:url: xxx/xxx?jsonpCallBack=_callback123&&jsonpId = 123
前端动态在window下构造函数
window._callback123=(data) => // dosomething
后端构造js文件, 123.js
window._callback123({  userName: 'xxxx' })
前端动态插入<script src="xxxx/xxx/123.js"></script>
```


---

### 答案 3（@nowherebutup，0 👍）

- json: 轻量级的数据格式
- jsonp: 解决跨域的一种方式

---

### 答案 4（@EragonBubble，0 👍）

json
----
一种轻量级的数据交换格式

jsonp
----
一种实现跨域的方式

---

### 答案 5（@seho-dev，0 👍）

json是一个轻量级数据格式，jsonp是一种跨域解决方案


关于jsonp：

	1. 
get请求
	2. 
基于script标签
	3. 
不受浏览器同源限制




---

### 答案 6（@cielaber，0 👍）

jsonp是解决跨域的方式，通过动态生产script获取目标数据，而json是一种跨平台通用数据格式，两者可以说没有联系。

---

### 答案 7（@xiaoqiangz，0 👍）

json是数据格式，jsonp是解决跨域的一种方式，通过动态script来获取数据，只支持get请求。  两者之间没有任何联系

---
