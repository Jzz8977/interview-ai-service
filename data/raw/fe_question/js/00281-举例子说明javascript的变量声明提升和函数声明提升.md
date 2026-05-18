---
id: "fe-281"
title: "举例子说明javascript的变量声明提升和函数声明提升"
issue_number: 281
issue_url: "https://github.com/haizlin/fe-interview/issues/281"
labels: ["js"]
created_at: "2019-06-17T20:37:27Z"
direction: "frontend"
category: "js"
---

# 举例子说明javascript的变量声明提升和函数声明提升

## 题目原文（来自 Issue #281）

第63天 举例子说明javascript的变量声明提升和函数声明提升

## 社区答案（9 条评论）

### 答案 1（@wenyejie，19 👍）

> ```js
> var getName = function(){
>   console.log(4)
> }
> 
> function getName() {
>   console.log(5)
> }
> 
> getName() // 4 函数声明优先级高于var声明,  故 4 覆盖了 5
> ```

不是4的优先级是高于5, 而是5的优先级高于4, 
5先声明, 但是后来它被4覆盖而已

---

### 答案 2（@xn213，11 👍）

```js
var getName = function(){
  console.log(4)
}

function getName() {
  console.log(5)
}

getName() // 4 函数声明优先级高于var声明,  故 4 覆盖了 5
```

---

### 答案 3（@AnsonZnl，6 👍）

## 变量声明
```
console.log(a);// undefinde
var a= "hello world";
console.log(a);//  "hello world"
```
## 函数声明
```
f()
function f(){
    console.log('hello world');// "hello world"
}
```
**变量声明只提升声明 不提升赋值操作，函数声明 函数体整体被提升。**

```
getName();
var  getName = function(){
    console.log("小明");
}
function getName(){
    console.log("大明");
}
getName();
```
提升之后变成：
```
var getName;
function getName(){
    console.log("大明");
}
getName();//”大明“
getName= function(){
    console.log("小明");
}
getName();//"小明"
```

---

### 答案 4（@forever-z-133，0 👍）

先声明函数名，再声明 var 变量名，然后按顺序从上到下赋值。
```
var a = 1;
function a() { }
console.log(a);  // 1
```

---

### 答案 5（@yxkhaha，0 👍）

```
console.log(a);//undefined 变量a提升
var a = 10;

fn();//666 函数能在声明之前调用说明函数声明提升了
function fn() {
   console.log('666')
}
```

---

### 答案 6（@Vi-jay，0 👍）

```js
console.log(a);//a会被提升到作用域最前面声明 var a = undefined
var a = 1;
```
```js
console.log(a);
var a = 1;

// 变量和函数都会被提升 函数优先
function a() {
  
}

```

---

### 答案 7（@smile-2008，0 👍）

> ```js
> var getName = function(){
>   console.log(4)
> }
> 
> function getName() {
>   console.log(5)
> }
> 
> getName() // 4 函数声明优先级高于var声明,  故 4 覆盖了 5
> ```



---

### 答案 8（@xiaoqiangz，0 👍）

 // 函数表达式   -- 匿名函数
    var sum = function() {
      console.log('sum2')
    }
    // 函数声明  --函数名 变量提升
    function sum() {
      console.log('sum')
    }
    sum()

    var name = 'xxx'
    function variable() {
      if (name == undefined) {
        var name = 'qqq'
        console.log(`hello ${name}`)
      } else {
        console.log(`hello ${name}`)
      }
    }
    variable()

---

### 答案 9（@Frontendnightmare，0 👍）

@AnsonZnl

> ## 变量声明
> ```
> console.log(a);// undefinde
> var a= "hello world";
> console.log(a);//  "hello world"
> ```
> ## 函数声明
> ```
> f()
> function f(){
>     console.log('hello world');// "hello world"
> }
> ```
> **变量声明只提升声明 不提升赋值操作，函数声明 函数体整体被提升。**
> 
> ```
> getName();
> var  getName = function(){
>     console.log("小明");
> }
> function getName(){
>     console.log("大明");
> }
> getName();
> ```
> 提升之后变成：
> ```
> var getName;
> function getName(){
>     console.log("大明");
> }
> getName();//”大明“
> getName= function(){
>     console.log("小明");
> }
> getName();//"小明"
> ```



---
