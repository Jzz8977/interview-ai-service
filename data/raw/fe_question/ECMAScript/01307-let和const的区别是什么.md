---
id: "fe-1307"
title: "let和const的区别是什么"
issue_number: 1307
issue_url: "https://github.com/haizlin/fe-interview/issues/1307"
labels: ["ECMAScript"]
created_at: "2019-10-05T04:09:16Z"
direction: "frontend"
category: "ECMAScript"
---

# let和const的区别是什么

## 题目原文（来自 Issue #1307）

let和const的区别是什么

## 社区答案（5 条评论）

### 答案 1（@zhaofeipeter，0 👍）

let定义局部变量，可更改
const 定义常量，不可更改

---

### 答案 2（@bozaigao，0 👍）

let和const都是es6引入的新的关键字，let主要解决的是var变量提升导致的全局变量污染问题，let是块级作用域，var是函数作用域，const和let功能一样只是多了一个不可更改的修饰，项目中我们应该多使用const，避免使用var。
```js
for(var i = 0; i<3; i++){
console.log(i);
}
//输出结果为2 2 2
//因为这里的i会被提升为函数全局变量，变量的值都是一样的为2如果用let就不会出现这种问题
```

---

### 答案 3（@sunnysyy，0 👍）

const: 用来声明常量,赋值之后不能更改,否则报错,有块级作用域
let: 定义变量之后可以更改,有块级作用域

---

### 答案 4（@yxllovewq，0 👍）

let：es新语法的定义变量的方式，初始化时可以不赋值。
const：es新语法的定义常量的方式，初始化时必须赋值。

---

### 答案 5（@Cai-zhiji，0 👍）

let声明的变量可以被重新赋值、const声明的变量是常量，不可被重新赋值

---
