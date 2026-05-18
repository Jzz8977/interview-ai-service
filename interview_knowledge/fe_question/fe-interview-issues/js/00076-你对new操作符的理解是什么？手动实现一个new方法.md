---
id: "fe-76"
title: "你对new操作符的理解是什么？手动实现一个new方法"
issue_number: 76
issue_url: "https://github.com/haizlin/fe-interview/issues/76"
labels: ["js"]
created_at: "2019-05-07T20:37:53Z"
direction: "frontend"
category: "js"
---

# 你对new操作符的理解是什么？手动实现一个new方法

## 题目原文（来自 Issue #76）

第22天 你对new操作符的理解是什么？手动实现一个new方法

## 社区答案（32 条评论）

### 答案 1（@BeADre，27 👍）

function _new(Fn, ...arg) {
      const obj = Object.create(Fn.prototype);
      const obj1 = Fn.apply(obj, arg);
      return obj1 instanceof Object ? obj1 : obj;
 }

之前在github看另外一个人写的

---

### 答案 2（@AnsonZnl，13 👍）

## new 的理解
> new 运算符创建一个用户定义的对象类型的实例或具有构造函数的内置对象类型之一

## new步骤
模拟new操作前，要先知道new操作是发生了什么，就拿`new Object()`举例:    
1. 创建一个新对象
2. 把新对象的原型指向构造函数的prototype
3. 把构造函数里的this指向新对象
4. 返回这个新对象

## 构造函数：
先准备一个构造函数来`new`使用。
```
function constructorFunction(name, age){
  this.name = name;
  this.age = age;
}
constructorFunction.prototype.say = function(){
  return 'Hello '+ this.name
}
```
## 原生new：
```
var obj = new constructorFunction('willian', 18)
console.log(obj.name, obj.age);//'willian', 18
console.log(obj.say())//Hello willian
```
## 模拟new
模拟的`new `暂称为`newNew ` （囡..囡 哈哈~）
使用：`newNew(constructor, arg1, arg2, ..) `第0个参数传入构造函数，1~n个参数是构造函数的形参。
使用上面的构造函数试一下：
 ```
function newNew(){
  var newObj = {}
  // 1. 创建一个新对象
  var Con = [].shift.call(arguments)
  // 得到构造函数
  newObj.__proto__ = Con.prototype;
  // 2. 把新对象的原型指向构造函数的prototype
  var res = Con.apply(newObj, arguments)
  // 3. 把构造函数里的this指向新对象
  return typeof res === 'object' ? res : newObj;
  // 4. 返回新对象
}
var obj = newNew(constructorFunction, 'willian', 18)
console.log(obj.name, obj.age);//'willian', 18
console.log(obj.say())//Hello willian
```
得到和new 一样的答案，说明模拟成功。     
你也可以F12 打开控制台试一试。
以上参考：    
1. https://github.com/mqyqingfeng/Blog/issues/13
2. https://blog.csdn.net/liwenfei123/article/details/80580883

---

### 答案 3（@laixihong，2 👍）

```
function _new(Fn,...args){
    // 创建对象
    let obj = {};
    // 对象的原型指向其构造函数对应的原型
    obj.proto = Fn.prototype;
    // 运行函数，且修改this指向实例
    obj1= Fn.apply(obj,args)
    // 返回对象
    return obj1 instanceof Object ? obj1:obj
}
```

---

### 答案 4（@myprelude，1 👍）

```javascript
function myNew(fn){
  var obj = {};
  Object.setPrototypeOf(obj,fn.prototype)
  obj.apply(fn)
  return obj
}
```

---

### 答案 5（@0x3c，1 👍）

new 操作会执行以下几步:

- 创建一个对象
- 对象[[ProtoType]] 指向构造函数 prototype
- this 指向该对象
- 执行函数
- 如果函数没有返回一个引用值则返回该对象

```javascript
function newFn(C, ...args) {
  const o = Object.create(C.prototype);
  const o2 = C.apply(o, args);
  return o2 instanceof Object ? o2 : o;
}

---

### 答案 6（@tzjoke，0 👍）

1. 创建新对象
2. 新对象原型[[prototype]] = 构造函数prototype
3. this 指向新对象
4. 执行构造函数
5. 如果构造函数返回非空对象，就返回这个对象引用，不然返回创建的新对象

---

### 答案 7（@bWhirring，0 👍）

1. 创建一个空对象，作为要返回的对象实例
2. 将这个对象的原型，指向构造函数的prototype属性
3. 将这个空对象赋值给函数内部的this关键字
4. 开始执行构造函数内部的代码

```
function newF(obj) {
	const o = {},
		args = [].slice.call(arguments);
	o.__ptoto__ = obj.prototype;
	const res = obj.apply(o, args.slice(1));
	return typeof res === 'object' ? res : o
}
```

---

### 答案 8（@Vi-jay，0 👍）

```javascript
function customNew(fn) {
  const obj = {};
  return function (...args) {
    const res = fn.apply(obj, args);
    obj.__proto__ = Object.getPrototypeOf(fn);
    return typeof res === "object" ? res : obj
  }
}

function Foo(name) {
  this.name = name
}

console.log(customNew(Foo)(2));

```

---

### 答案 9（@NARUTOne，0 👍）

```js
/**
 * 模拟实现 new 操作符
 * @param  {Function} ctor [构造函数]
 * @return {Object|Function|Regex|Date|Error}      [返回结果]
 */
function newOperator(ctor){
    if(typeof ctor !== 'function'){
      throw 'newOperator function the first param must be a function';
    }
    // ES6 new.target 是指向构造函数
    newOperator.target = ctor;
    // 1.创建一个全新的对象，
    // 2.并且执行[[Prototype]]链接
    // 4.通过`new`创建的每个对象将最终被`[[Prototype]]`链接到这个函数的`prototype`对象上。
    var newObj = Object.create(ctor.prototype);
    // ES5 arguments转成数组 当然也可以用ES6 [...arguments], Aarry.from(arguments);
    // 除去ctor构造函数的其余参数
    var argsArr = [].slice.call(arguments, 1);
    // 3.生成的新对象会绑定到函数调用的`this`。
    // 获取到ctor函数返回结果
    var ctorReturnResult = ctor.apply(newObj, argsArr);
    // 小结4 中这些类型中合并起来只有Object和Function两种类型 typeof null 也是'object'所以要不等于null，排除null
    var isObject = typeof ctorReturnResult === 'object' && ctorReturnResult !== null;
    var isFunction = typeof ctorReturnResult === 'function';
    if(isObject || isFunction){
        return ctorReturnResult;
    }
    // 5.如果函数没有返回对象类型`Object`(包含`Functoin`, `Array`, `Date`, `RegExg`, `Error`)，那么`new`表达式中的函数调用会自动返回这个新的对象。
    return newObj;
}
```
参考 [https://juejin.im/post/5bde7c926fb9a049f66b8b52#heading-5](https://juejin.im/post/5bde7c926fb9a049f66b8b52#heading-5)

---

### 答案 10（@adi0754，0 👍）

```
function _new(target, ...res) {
    const obj = {};
    obj.__proto__ = target.prototype;
    const ret = target.apply(obj, res);
    return typeof ret === 'object' ? ret : obj;
}
```

---
