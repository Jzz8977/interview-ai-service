---
id: "fe-2518"
title: "写一个 document.querySelector 的逆方法"
issue_number: 2518
issue_url: "https://github.com/haizlin/fe-interview/issues/2518"
labels: ["js"]
created_at: "2020-06-14T20:39:32Z"
direction: "frontend"
category: "js"
---

# 写一个 document.querySelector 的逆方法

## 题目原文（来自 Issue #2518）

第426天 写一个 document.querySelector 的逆方法
作者：gaoryrt
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)
document.querySelector 是 selectorStr -> node，现求一个方法 node -> selectorStr 
由于CSS选择字符串表达方式有很多，请尽可能写出能选出唯一 node 的选择器

## 社区答案（1 条评论）

### 答案 1（@zhaofeipeter，0 👍）

	document.queryNode = function(node){
		if(node.id){
			return '#'+ node.id;
		}
		if(node.className){
			return '.'+ node.id;
		}
		return node.nodeName; 
	};

---
