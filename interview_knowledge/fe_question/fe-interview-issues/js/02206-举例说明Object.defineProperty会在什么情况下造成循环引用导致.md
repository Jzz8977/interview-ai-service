---
id: "fe-2206"
title: "举例说明Object.defineProperty会在什么情况下造成循环引用导致栈溢出？"
issue_number: 2206
issue_url: "https://github.com/haizlin/fe-interview/issues/2206"
labels: ["js"]
created_at: "2020-04-07T20:40:11Z"
direction: "frontend"
category: "js"
---

# 举例说明Object.defineProperty会在什么情况下造成循环引用导致栈溢出？

## 题目原文（来自 Issue #2206）

第358天 举例说明Object.defineProperty会在什么情况下造成循环引用导致栈溢出？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@xxx135261，2 👍）

```
var person = {
	age:1
}
Object.defineProperty(person,'age',{
	get(){
		return this.age
	},
	set(val){
		this.age = val
	}
})

person.age   报错：Maximum call stack size exceeded，循环引用导致栈溢出

person.age --> get.call(person) -->this.age --> person.age --> get.call(person) --> this.age --> .......
```

---

### 答案 2（@a298003154，0 👍）

```js
var data = {
    count: 1,
    value: 2
}
Object.defineProperty(data, 'count', {
    enumerable: true,
    configurable: true,
    get: function () {
        console.log('你访问了count', this.count); // 循环读取data.count 导致报错
        return this.value
    },
    set: function (newVal) {
        console.log('你设置了count');
    }
})
console.log(data.count) // 报错 Maximum call stack size exceeded
```

---
