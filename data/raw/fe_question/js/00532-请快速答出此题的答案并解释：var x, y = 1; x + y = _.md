---
id: "fe-532"
title: "请快速答出此题的答案并解释：var x, y = 1; x + y = ?"
issue_number: 532
issue_url: "https://github.com/haizlin/fe-interview/issues/532"
labels: ["js"]
created_at: "2019-07-01T20:35:20Z"
direction: "frontend"
category: "js"
---

# 请快速答出此题的答案并解释：var x, y = 1; x + y = ?

## 题目原文（来自 Issue #532）

第77天 请快速答出此题的答案并解释：var x, y = 1; x + y = ?

## 社区答案（15 条评论）

### 答案 1（@maczyt，13 👍）

@t532 第一条规则 >若任何一侧是 string 或 object 则两边转换为 string 进行连接
关于object不是准确的。

举例：
``` js
const obj = {
  [Symbol.toPrimitive](hint) {
    console.log('hint', hint)
  }
};

'12' + obj; // 此时hint为default
12 + obj; // hint也为default
```
按照ES标准规则，hint为default则会依次调用valueOf和toString

所以不一定是两边转换为string进行连接

eg:
```` js
const obj = {
valueOf() {
  return 12;
},
toString() {
  return '21';
}
}

obj + 1; // 13
```



---

### 答案 2（@ghost，2 👍）

```js
x // => undefined
y // => 1
x + y // => undefined + 1 => NaN
```
运算符 `+` 的implicit type conversion规则：
- 若任何一侧是 `string` 或 object 则两边转换为 `string` 进行连接
- 否则均转换为 `number` 并进行相加
- 注意`symbol` 相加会 throw `TypeError`

---

### 答案 3（@smile-2008，1 👍）

> ```js
> x // => undefined
> y // => 1
> x + y // => undefined + 1 => NaN
> ```
> 
> 运算符 `+` 的implicit type conversion规则：
> 
> * 若任何一侧是 `string` 或 object 则两边转换为 `string` 进行连接
> * 否则均转换为 `number` 并进行相加
> * 注意`symbol` 相加会 throw `TypeError`



---

### 答案 4（@haizhilin2013，0 👍）

@t532 题目出的有问题，修改了下，应该是 x + y

---

### 答案 5（@uuuutiger，0 👍）

NaN

---

### 答案 6（@Konata9，0 👍）

在 chrome 试了下，答案：NaN

var x, y=1 是赋值操作。x 没有给值仅给出了定义，那么 x = undefined，而 y=1

undefined+1 = NaN

---

### 答案 7（@marspal，0 👍）

@maczyt 正解

---

### 答案 8（@yxkhaha，0 👍）

* NaN
* 原因：x只是声明了并未赋值，默认值为undefined, x+y ==> undefined + 1 = NaN

---

### 答案 9（@lookguy，0 👍）

我居然以为会报错，undefined居然还能加一

---

### 答案 10（@xiangshuo1992，0 👍）

居然改题目了，害我昨天想好久，总觉得x=y=?这不是赋值操作吗，有啥答案

---
