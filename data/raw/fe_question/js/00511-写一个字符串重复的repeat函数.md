---
id: "fe-511"
title: "写一个字符串重复的repeat函数"
issue_number: 511
issue_url: "https://github.com/haizlin/fe-interview/issues/511"
labels: ["js"]
created_at: "2019-06-26T20:35:12Z"
direction: "frontend"
category: "js"
---

# 写一个字符串重复的repeat函数

## 题目原文（来自 Issue #511）

第72天 写一个字符串重复的repeat函数

## 社区答案（19 条评论）

### 答案 1（@thisisandy，5 👍）

```javascript
const repeat = (str, n)=>str.repeat(n)
```

---

### 答案 2（@maoqxxmm，3 👍）

```javascript
const repeatStr = (str, num) => {
  return Array(num + 1).fill(str).join('')
}
```

---

### 答案 3（@AnsonZnl，2 👍）

> @AnsonZnl 不错，还有别的方法吗？

```
var str='abcd';
function repeat(str,n){
    if((typeof str) === 'string'){
       return (new Array(n+1)).join(str)
    }
    return 'Type Error'
 }
 repeat(str,3)//abcdabcdabcd

```
百度看到的哈哈

---

### 答案 4（@woodPeckerAnos，1 👍）

ES6本身提供了String实例的repeat方法，如果还要手写，一般是考虑兼容性问题，得用旧的语法

```
function repeat (str, times) {
    if (typeof String.prototype.repeat === 'function') {
      return str.repeat(times)
    } else {
      var arr = new Array(times)
      for (var i = 0; i < times; i++) {
        arr[i] = str
      }
      return arr.join('')
    }
  }
```

---

### 答案 5（@smile-2008，1 👍）

> > @AnsonZnl 不错，还有别的方法吗？
> 
> ```
> var str='abcd';
> function repeat(str,n){
>     if((typeof str) === 'string'){
>        return (new Array(n+1)).join(str)
>     }
>     return 'Type Error'
>  }
>  repeat(str,3)//abcdabcdabcd
> ```
> 
> 百度看到的哈哈



---

### 答案 6（@AnsonZnl，0 👍）

```
var str='abcd';
function repeat(str,n){
    var type = typeof(str) === 'string';
    var result='';
    if(!type){
        return 'Type Error';
    }
    for(var i=0;i<n;i++){
        result += str;
    }
    return result;
}
repeat(str,2);//'abcdabcd'
```

---

### 答案 7（@haizhilin2013，0 👍）

@AnsonZnl 不错，还有别的方法吗？

---

### 答案 8（@haizhilin2013，0 👍）

@AnsonZnl 也不错，还有别的方法吗？

---

### 答案 9（@thisisandy，0 👍）

```javascript
const repeat = (str,n)=>str.padEnd(((n+1)*str.length,str)
```

---

### 答案 10（@leehf，0 👍）

	const repeat = (str) => {return typeof(str) === 'string' ?str+str:'type error';}

---
