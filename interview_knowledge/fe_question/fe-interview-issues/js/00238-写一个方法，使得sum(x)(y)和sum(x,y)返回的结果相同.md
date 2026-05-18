---
id: "fe-238"
title: "写一个方法，使得sum(x)(y)和sum(x,y)返回的结果相同"
issue_number: 238
issue_url: "https://github.com/haizlin/fe-interview/issues/238"
labels: ["js"]
created_at: "2019-06-11T20:37:36Z"
direction: "frontend"
category: "js"
---

# 写一个方法，使得sum(x)(y)和sum(x,y)返回的结果相同

## 题目原文（来自 Issue #238）

第57天 写一个方法，使得sum(x)(y)和sum(x,y)返回的结果相同

## 社区答案（24 条评论）

### 答案 1（@AnsonZnl，8 👍）

- 写一个方法，使得sum(x)(y)和sum(x,y)返回的结果相同
```
var sum= function(x){
    if(arguments[1]){
        return x + arguments[1];
    }else{
        return function (y){
            return x + y
        }
    }
}
console.log(sum(1)(2))//3
console.log(sum(1,2))//3
```
- 群里的提议 增加点难度 使得sum(x)(y)(z)(...)(a)和sum(x,y,z,... a)返回的结果相同
```
function sum(x){
    if(arguments[1]){
        var arr = Array.prototype.slice.apply(arguments);
            x = arr.reduce((a, c)=> a+ c)
        return x;
    }else{
        function add(b) { 
            x = x + b; 
            return add;
        }
        add.toString = function() { 
            return x;
        }
        return add; 
    }
}
var res1 = sum(1)(2)(3)(4)(5)(6);
var res2 = sum(1,2,3,4,5,6);
console.log(res1)//21
console.log(res2)//21
```
在 [JavaScript 高阶函数浅析](https://github.com/yygmind/blog/issues/36) 获取的灵感

---

### 答案 2（@hn-failte，2 👍）

此题考函数式编程：
const sum = (x, y) => (typeof y === "undefined") ? (y)=> x+y : x+y

console.log(sum(1,3));

console.log(sum(1)(3));

---

### 答案 3（@smile-2008，1 👍）

> * 写一个方法，使得sum(x)(y)和sum(x,y)返回的结果相同
> 
> ```
> var sum= function(x){
>     if(arguments[1]){
>         return x + arguments[1];
>     }else{
>         return function (y){
>             return x + y
>         }
>     }
> }
> console.log(sum(1)(2))//3
> console.log(sum(1,2))//3
> ```
> 
> * 群里的提议 增加点难度 使得sum(x)(y)(z)(...)(a)和sum(x,y,z,... a)返回的结果相同
> 
> ```
> function sum(x){
>     if(arguments[1]){
>         var arr = Array.prototype.slice.apply(arguments);
>             x = arr.reduce((a, c)=> a+ c)
>         return x;
>     }else{
>         function add(b) { 
>             x = x + b; 
>             return add;
>         }
>         add.toString = function() { 
>             return x;
>         }
>         return add; 
>     }
> }
> var res1 = sum(1)(2)(3)(4)(5)(6);
> var res2 = sum(1,2,3,4,5,6);
> console.log(res1)//21
> console.log(res2)//21
> ```
> 
> 在 [JavaScript 高阶函数浅析](https://github.com/yygmind/blog/issues/36) 获取的灵感



---

### 答案 4（@thisisandy，0 👍）

```javascript
function sum(...args) {
  function curriedSum(...rest) {
    args.push(...rest);
    return curriedSum;
  }
  curriedSum.toString = () => args.reduce((prev, curr) => curr + prev);

  curriedSum.toNumber = () => args.reduce((prev, curr) => curr + prev);
  return curriedSum;
}
```


---

### 答案 5（@thisisandy，0 👍）

类似于python元编程，修改toString 和toNumber 方法，使其既可以当做数字也可以当做函数调用

---

### 答案 6（@SCLeoX，0 👍）

> function sum(x){
>     if(arguments[1]){
>         var arr = Array.prototype.slice.apply(arguments);
>             x = arr.reduce((a, c)=> a+ c)
>         return x;
>     }else{
>         function add(b) { 
>             x = x + b; 
>             return add;
>         }
>         add.toString = function() { 
>             return x;
>         }
>         return add; 
>     }
> }
> var res1 = sum(1)(2)(3)(4)(5)(6);
> var res2 = sum(1,2,3,4,5,6);
> console.log(res1)//21
> console.log(res2)//21

虽然我一时半会没想出什么解决方案但是你这个无限 curry 的不太行啊，除了显然的 typeof 结果不一样以外，还有这种，所以得到的值并不能放心用：

```javascript
sum(1,2,3).toExponential(3);
// "6.000e+0"

sum(1)(2)(3).toExponential(3);
// VM1727:1 Uncaught TypeError: sum(...)(...)(...).toExponential is not a function
//    at <anonymous>:1:14
```

---

### 答案 7（@Gxmg，0 👍）

作者 怎么也不最后给个答案呀

---

### 答案 8（@forever-z-133，0 👍）

```
Function.prototype.currying = function() {
  var fn = this, _args = [];
  var _temp = function() {
    _args = _args.concat([].slice.call(arguments));
    return _temp;
  }
  _temp.toString = _temp.valueOf =function(){
    return fn.apply(fn, _args);
  }
  return _temp;
}
function adder() {
  return [].slice.call(arguments).reduce(function(a,b){return a+b});
}
var sum = adder.currying();
console.log(sum(2,4)(3));  // ƒ 9
```

---

### 答案 9（@haizhilin2013，0 👍）

@Gxmg 没有最后的答案

---

### 答案 10（@yuqingc，0 👍）

Lodash [_.curry()](https://lodash.com/docs/4.17.11#curry)
可以看人家实现

---
