---
id: "fe-56"
title: "typeof('abc')和typeof 'abc'都是string, 那么typeof是操作符还是函数？"
issue_number: 56
issue_url: "https://github.com/haizlin/fe-interview/issues/56"
labels: ["js"]
created_at: "2019-05-02T21:07:15Z"
direction: "frontend"
category: "js"
---

# typeof('abc')和typeof 'abc'都是string, 那么typeof是操作符还是函数？

## 题目原文（来自 Issue #56）

第17天 typeof('abc')和typeof 'abc'都是string, 那么typeof是操作符还是函数？

## 社区答案（26 条评论）

### 答案 1（@Konata9，9 👍）

`typeof` 是**操作符**，不是函数。可以添加括号，但是括号的作用是进行分组而非函数的调用。

> 参考自 <JavaScript 高级程序设计>


---

### 答案 2（@myprelude，8 👍）

不清楚

---

### 答案 3（@zhangkuibao，3 👍）

假设typeof是函数
则调用typeof(typeof)应该返回一个字符串'function'
但是实际操作会报错
所以typeof不是函数

---

### 答案 4（@xcLtw，3 👍）

typeof 是操作符，明确定义在**MDN**当中,作用是对后方表达式的返回做类型定义。
在后面添加括号其实是改变计算优先级，和四则运算中的括号可以等效理解。
简单举例
```jacaScript
typeof 123 //"number"
typeof 123+'abc'// "numberabc"
typeof(123+'abc') // "string"
```

---

### 答案 5（@blueRoach，2 👍）

typeof Number // function
typeof typeof // error
所以typeof是操作符

---

### 答案 6（@crown3，1 👍）

MDN 的截图, typeof 是操作符
![image](https://user-images.githubusercontent.com/19649900/61057215-6663b100-a427-11e9-9d72-cf5e7b3b612e.png)


---

### 答案 7（@Aprilday，0 👍）

括号只是包一个表达式，而且括号是可选的。所以肯定不是函数啦

---

### 答案 8（@daodaolee，0 👍）

https://codeday.me/bug/20170805/49907.html

---

### 答案 9（@DarthVaderrr，0 👍）

这里的括号是单目运算符，不是函数的那个括号  

---

### 答案 10（@690797590，0 👍）

> 这里的括号是单目运算符，不是函数的那个括号

是的，tyepeof()后面的这个括号是改变运算优先级，跟小学时学的“先算括号内，再算括号外乘法”是一样的

---
