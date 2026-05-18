---
id: "fe-2556"
title: "for in 和 for of 的区别？"
issue_number: 2556
issue_url: "https://github.com/haizlin/fe-interview/issues/2556"
labels: ["js"]
created_at: "2020-06-23T20:56:39Z"
direction: "frontend"
category: "js"
---

# for in 和 for of 的区别？

## 题目原文（来自 Issue #2556）

第435天 for in 和 for of 的区别？
作者：webVueBlog
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（6 条评论）

### 答案 1（@xxld0125，1 👍）

for in 用于循环对象上可枚举的属性；
for of 用于循环具有iterate接口的对象，如：数组、字符串、arguments、标签、日期对象、时间对象等；

---

### 答案 2（@zhaofeipeter，0 👍）

for in得到对对象的key或数组,字符串的下标
for of和forEach一样,是直接得到值
for of不能对象用

---

### 答案 3（@yangyi1987，0 👍）

for of 用于遍历于数组和可迭代对象得到的是entity({key: value})， for in 用于遍历对象的得到的是对象的属性名
for in 不可用来遍历一个数组, for in 将会把数组中的 length 等不需要的属性给一并遍历出来
for of 不可用来遍历对象，对象是一个不可迭代对象。

---

### 答案 4（@wind8866，0 👍）

for in 返回object的key，for of返回object的value
for in 会遍历原型链上的属性
for of 不能直接遍历对象，必须转化为可迭代对象
for of支持两个字节以上的Unicode字符遍历

---

### 答案 5（@ZJingW，0 👍）

for in得到对对象的key或数组,字符串的下标
for of和forEach一样,是直接得到值
for of不能对象用，数组推荐用for of
对象推荐用for in

---

### 答案 6（@d4c-27，0 👍）

for..in 用于遍历对象，会遍历对象整个原型链，获取的是对象的键名key；如果for..in遍历数组的话，会把数组的属性以及数组原型上的属性遍历出来

for..of 用于遍历数组，类数组对象、字符串、Set、Map以及Generator对象；
如果for...of遍历对象获取的是对象的键值value

---
