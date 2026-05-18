---
id: "fe-1113"
title: "有哪些方式可以对一个DOM设置它的CSS样式？"
issue_number: 1113
issue_url: "https://github.com/haizlin/fe-interview/issues/1113"
labels: ["css"]
created_at: "2019-08-25T20:34:13Z"
direction: "frontend"
category: "css"
---

# 有哪些方式可以对一个DOM设置它的CSS样式？

## 题目原文（来自 Issue #1113）

第132天 有哪些方式可以对一个DOM设置它的CSS样式？

## 社区答案（5 条评论）

### 答案 1（@qhdxwdm，2 👍）

1.可以使用行内样式 
2.可以使用style标签 
3.可以使用link引入css文件 
4.可以使用js动态修改

---

### 答案 2（@Konata9，0 👍）

1. 行内样式: `<div style="text-align:center;">233</div>`
2. 内连样式: 
	```html
	<head>
	...
	<style>
		div{
			text-align: center;
		}
	</style>
	...
	</head>
	<body>
	...
	</body>
	```
3. 外链样式:
	```html
	<head>
	...
	<link href="..." rel="...">
	...
	</head>
	```

---

### 答案 3（@EragonBubble，0 👍）

外链，内联，行内，js脚本修改

---

### 答案 4（@LinStan，0 👍）

外链css样式文件中对对应节点绑定样式。
内联样式，在<style> 中写样式。
行内样式，在对应dom节点中写样式。
基于JS的innerHTML直接更改对应的样式。
```
let dom = document.getElementById('a');
dom.innerHTML="<div id='a' style='border:solid 1px red;width:300px;height:300px'>1</div>"
```


---

### 答案 5（@ShuiXinSuoYu，0 👍）

你们都说完了，我只有说666了。

---
