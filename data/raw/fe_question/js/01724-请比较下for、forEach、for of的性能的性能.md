---
id: "fe-1724"
title: "请比较下for、forEach、for of的性能的性能"
issue_number: 1724
issue_url: "https://github.com/haizlin/fe-interview/issues/1724"
labels: ["js"]
created_at: "2020-01-01T20:39:36Z"
direction: "frontend"
category: "js"
---

# 请比较下for、forEach、for of的性能的性能

## 题目原文（来自 Issue #1724）

第261天 请比较下for、forEach、for of的性能的性能
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（4 条评论）

### 答案 1（@NicholasBaiYa，0 👍）

for 循环是性能最好的，没有之一！之前专门测过。
for of 次之，forEach 最差的。

---

### 答案 2（@xuyuanhai123，0 👍）

1.for 最好 
2.forEach与for of 相差无几 平均测试下来forEach略高for of
3.forEach 无法通过 break跳出 for of内存占用上有一定的优势 

---

### 答案 3（@xiaoqiangz，0 👍）

var array = Array.from(Array(1000000))
  console.time()
  for( let i= 0; i< array.length; i++){}
  console.timeEnd()
  console.time()
  array.forEach(item => {})
  console.timeEnd()
  console.time()
  for(let ite of array){}
  console.timeEnd()
for----default: 2.057861328125 ms
foreach ---default: 13.662841796875 ms
for of ---default: 18.380126953125 ms

---

### 答案 4（@Wyt-GitHub8000，0 👍）

在 JavaScript 中，for、forEach 和 for of 都是常用的迭代循环语句。它们的性能表现可能会因使用场景和浏览器的差异而有所不同。

for 循环是 JavaScript 中最基本的循环结构，性能最好，它的工作原理是在一定条件下重复执行指定的代码块。如果需要对一个数组进行遍历，使用 for 循环的性能要优于 forEach 和 for of 循环。

forEach 循环是 Array.prototype 的方法之一，它接受一个回调函数，该函数会在数组中的每个元素上被调用一次，可以用于对数组中的元素进行遍历和操作。forEach 循环会自动遍历整个数组，不需要手动设置循环条件，可读性较好。但是，forEach 循环的性能要稍差于 for 循环，尤其是对于大型数组。

for of 循环是 ES6 引入的新特性，可以用于遍历所有可迭代对象，例如数组、字符串、Map 和 Set。for of 循环在性能上略逊于 for 循环，但它可以更加方便地遍历可迭代对象。

需要注意的是，不同的循环结构的适用场景不同，应根据实际情况选择合适的循环语句。

---
