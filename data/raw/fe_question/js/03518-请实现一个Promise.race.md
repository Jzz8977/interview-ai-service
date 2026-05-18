---
id: "fe-3518"
title: "请实现一个Promise.race"
issue_number: 3518
issue_url: "https://github.com/haizlin/fe-interview/issues/3518"
labels: ["js"]
created_at: "2021-02-02T20:39:02Z"
direction: "frontend"
category: "js"
---

# 请实现一个Promise.race

## 题目原文（来自 Issue #3518）

第659天 请实现一个Promise.race
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@HJZzzzz，0 👍）

`static race = function (promises){
	return new Promise((resolve,reject)=>{
		promises.forEach((p,index)=>{
			Promise.resolve(p).then(
				value => {
					resolve(value)
				},
				reason => {
					reject(reason)
				}
			)
		})
	})
}`

---
