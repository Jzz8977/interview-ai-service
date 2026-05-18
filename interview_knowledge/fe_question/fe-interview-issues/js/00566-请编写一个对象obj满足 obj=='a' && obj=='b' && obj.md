---
id: "fe-566"
title: "请编写一个对象obj满足 obj=='a' && obj=='b' && obj=='c'"
issue_number: 566
issue_url: "https://github.com/haizlin/fe-interview/issues/566"
labels: ["js"]
created_at: "2019-07-03T02:03:13Z"
direction: "frontend"
category: "js"
---

# 请编写一个对象obj满足 obj=='a' && obj=='b' && obj=='c'

## 题目原文（来自 Issue #566）

（无）

## 社区答案（7 条评论）

### 答案 1（@leehf，1 👍）

var obj=["a","b","c"];
obj.join=obj.shift;
console.log(obj=='a'&&obj=='b'&&obj=='c')

---

### 答案 2（@bozaigao，1 👍）

```js
var obj=["a","b","c"];
obj.join=obj.shift;
console.log(obj=='a'&&obj=='b'&&obj=='c')
```
当数组与字符串进行比较的时候会调用join方法进行字符串转化（字符串转化为数组会调用split方法），重写join方法可以实现以上要求。

---

### 答案 3（@haizhilin2013，0 👍）

相似的题：#295 

---

### 答案 4（@Curitis，0 👍）

```javascript
var obj = {
 val: '',
 valueOf: function() {
    if (!this.val) {
      this.val = 'a'
      return 'a'
    } else if (this.val === 'a') {
      this.val = 'b'
      return 'b'
    } else if (this.val === 'b') {
      this.val = ''
      return 'c'
    }
  }}
```

---

### 答案 5（@wind8866，0 👍）

没有和我答案一样的，那我也回答一下
原理：== 两边如果有对象，会最终转化为数字，先调用valueOf，如果得不到对象，再调用toString（数组的toString会调用Array.prototype.join）

```js
const obj = {
  value: ['a', 'b', 'c'],
  valueOf() {// 或者toString
    return this.value.shift()
  }
}
console.log(obj=='a' && obj=='b' && obj=='c')
```



---

### 答案 6（@xiaoqiangz，0 👍）

var arr = ['a', 'b', 'c']
    Object.defineProperty(window, 'obj', {
      get() {
        return arr.shift()
      }
    })
    console.log(obj == 'a' && obj == 'b' && obj == 'c')

---

### 答案 7（@dragon-sing，0 👍）

```js

const obj = {
  value: ['a','b','c'],
  valueOf(){
    return this.value.shift();
  }
}

console.log("结果:", obj == 'a' && obj == 'b' && obj == 'c');

const obj2 = ['a','b','c'];
obj2.join = obj2.shift;
console.log("结果:", obj2 == 'a' && obj2 == 'b' && obj2 == 'c');

```

---
