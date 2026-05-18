---
id: "fe-2669"
title: "sessionStrorage也可以使用onstorage事件吗?"
issue_number: 2669
issue_url: "https://github.com/haizlin/fe-interview/issues/2669"
labels: ["js"]
created_at: "2020-07-19T20:39:50Z"
direction: "frontend"
category: "js"
---

# sessionStrorage也可以使用onstorage事件吗?

## 题目原文（来自 Issue #2669）

第461天 sessionStrorage也可以使用onstorage事件吗?
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@zhaofeipeter，0 👍）

可以
https://developer.mozilla.org/zh-CN/docs/Web/API/WindowEventHandlers/onstorage

---

### 答案 2（@Sun-Y0n9，0 👍）

- 用以下代码测试, localStorage的变化可以监测到,sessionStorage的变化没有监测到.
- 在浏览器两个标签打开文件, 其中一个点击设置, 查看另一个标签控制台的输出.
```html
<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<meta http-equiv="X-UA-Compatible" content="ie=edge">
	<meta name="renderer" content="webkit">
	<title>Document</title>
	<style>
		button {
			width: 200px;
			height: 40px;
			border: none;
			background-color: aqua;
		}
	</style>
</head>
<body>
	<button id='local'>设置localStorage</button>
	<button id='session'>设置sessionStorage</button>
</body>
</html>
<script type="text/javascript">
	window.onstorage = function (e) {
		console.log(e.key + ' 键已经从 ' + e.oldValue + ' 改变为 ' + e.newValue + '.');
	};
	document.querySelector('#local').addEventListener('click', () => {
		localStorage.setItem('local', Math.random())
	});
	document.querySelector('#session').addEventListener('click', () => {
		sessionStorage.setItem('session', Math.random())
	});
</script>
```

---
