---
id: "fe-3550"
title: "请通过reduce函数实现一维数组的求和"
issue_number: 3550
issue_url: "https://github.com/haizlin/fe-interview/issues/3550"
labels: ["js"]
created_at: "2021-02-10T20:40:25Z"
direction: "frontend"
category: "js"
---

# 请通过reduce函数实现一维数组的求和

## 题目原文（来自 Issue #3550）

第667天 请通过reduce函数实现一维数组的求和
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（7 条评论）

### 答案 1（@YalongLv，0 👍）

let b = [1,2,3,4,5,6].reduce(function(prev, cur) {
      console.log(prev+"---->"+cur)
      return prev + cur;
  })

console.log(b)

---

### 答案 2（@githubzml，0 👍）

```js
let arr = [3, 4, 5, 2, 1];
let sum = arr.reduce((pre, next) => {
  pre += next;
  return pre;
}, 0)
console.log('结果:', sum);
```

---

### 答案 3（@playwolsey，0 👍）

```javascript
const array1 = [1, 2, 3, 4,5];
const reducer = (accumulator, currentValue) => accumulator + currentValue;

console.log(array1.reduce(reducer， 0));  // output 15
```



---

### 答案 4（@zxs3355244，0 👍）

let arr = [3,4,5,7,8];
const sum = arr.reduce((pre, next) => pre + next, 0);
console.log(sum);

---

### 答案 5（@hongtaoHu，0 👍）

        let arr = [6, 4, 7, 1, 1];
        let sum = arr.reduce((item, next) => {
            item += next;
            return item;
        }, 0)
        console.log('结果:', sum);

---

### 答案 6（@mous123，0 👍）

 const arr = [1, 2, 3]
        const res = arr.reduce((cur, pre) => {
            return cur + pre
        }, 0)
        console.log(res)

---

### 答案 7（@Ghaining，0 👍）

function sum(arr) {
  return arr.reduce((pre, cur) => pre + cur);
}


---
