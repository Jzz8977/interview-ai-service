---
id: "fe-528"
title: "说说instanceof和typeof的实现原理并自己模拟实现一个instanceof"
issue_number: 528
issue_url: "https://github.com/haizlin/fe-interview/issues/528"
labels: ["js"]
created_at: "2019-06-30T20:36:07Z"
direction: "frontend"
category: "js"
---

# 说说instanceof和typeof的实现原理并自己模拟实现一个instanceof

## 题目原文（来自 Issue #528）

第76天 说说instanceof和typeof的实现原理并自己模拟实现一个instanceof

## 社区答案（10 条评论）

### 答案 1（@ghost，11 👍）

- `instanceof`
  - 返回 `boolean`
  - 通过调用 class 的 `[Symbol.hasInstance]` static method 来判断一个 object 是否是一个 class 的 instance
  - 缺省行为：判断 object 的 prototype chain 中是否有任意一个 prototype 与 class 的 prototype 相等
  - polyfill:
    ```ts
    interface IConstructor<T> {
      new(...args: any[]): T
    }

    function isObject(o: any) {
      return (typeof o === 'object' || typeof o === 'function') && o !== null
    }

    function instanceOf<T>(obj: any, cls: IConstructor<T>): obj is T {
      if (isObject(cls)) {
        if (typeof cls[Symbol.hasInstance] === 'function')
          return cls[Symbol.hasInstance](obj)
        else if (typeof cls === 'function') {
          if (isObject(cls.prototype))
            return cls.prototype.isPrototypeOf(obj)
          else return false
        } else throw new TypeError('cls is not callable')
      } else throw new TypeError('cls is not an object')
    }
    ```
- `typeof`
  - 返回 `'string', 'number', 'undefined', 'boolean', 'object', 'function', 'symbol'`
  - 获取数据底层的类型标签。

---

### 答案 2（@yxkhaha，3 👍）

* typeof 一般用来判断 number、string、boolean、undefined、object、function、symbol这七中类型。
js 在底层存储变量的时候，会在变量的机器码的低位1-3位存储其类型信息：
* 000：对象
* 010：浮点数
* 100：字符串
* 110：布尔
* 1：整数

* instanceof运算符用于测试构造函数的prototype属性是否出现在对象的原型链中的任何位置
```
function new_instance_of(leftVaule, rightVaule) { 
    let rightProto = rightVaule.prototype; // 取右表达式的 prototype 值
    leftVaule = leftVaule.__proto__; // 取左表达式的__proto__值
    while (true) {
    	if (leftVaule === null) {
            return false;	
        }
        if (leftVaule === rightProto) {
            return true;	
        } 
        leftVaule = leftVaule.__proto__ 
    }
}
```

---

### 答案 3（@ZindexYG，1 👍）

  instanceof 运算符用于检测构造函数的 prototype 属性是否出现在某个实例对象的原型链上。

```JavaScript
function instance_of(left, right) {
  const RP = right.prototype; // 构造函数的原型
  while(true) {
    if (left === null) {
      return false;
    }
    if (left === RP) { // 一定要严格比较
      return true;
    }
    left = left.__proto__; // 沿着原型链重新赋值
  }
}
```

---

### 答案 4（@smile-2008，1 👍）

> * typeof 一般用来判断 number、string、boolean、undefined、object、function、symbol这七中类型。
>   js 在底层存储变量的时候，会在变量的机器码的低位1-3位存储其类型信息：
> * 000：对象
> * 010：浮点数
> * 100：字符串
> * 110：布尔
> * 1：整数
> * instanceof运算符用于测试构造函数的prototype属性是否出现在对象的原型链中的任何位置
> 
> ```
> function new_instance_of(leftVaule, rightVaule) { 
>     let rightProto = rightVaule.prototype; // 取右表达式的 prototype 值
>     leftVaule = leftVaule.__proto__; // 取左表达式的__proto__值
>     while (true) {
>     	if (leftVaule === null) {
>             return false;	
>         }
>         if (leftVaule === rightProto) {
>             return true;	
>         } 
>         leftVaule = leftVaule.__proto__ 
>     }
> }
> ```



---

### 答案 5（@xxf1996，0 👍）

- `instanceof`：利用原型链判断“父级”的原型（`prototype`）对象是否在“实例”的原型链上；
- `typeof`：直接根据变量值得内存标识符进行判断；

---

### 答案 6（@ooo1l，0 👍）

> ```ts
>   else if (typeof cls === 'function') {
>       if (isObject(cls.prototype))
>         return cls.prototype.isPrototypeOf(obj)
>       else return false
>     }
> ```

@t532  请问能举个命中这个 if 的例子么

---

### 答案 7（@xiaoqiangz，0 👍）

typeof: 一般用来判断基本类型数据类型
instanceof: 运算符用于检测构造函数的 prototype 属性是否出现在某个实例对象的原型链上
function new_instanceof(oldP, newP) {
      let protype = newP.prototype
      let left = oldP.__proto__
      while(left) {
        if (left === protype) {
          return true
        } else {
          left = left.__proto__
        }
      }
      return false
    }

---

### 答案 8（@mohaixiao，0 👍）

instanceof原理
1.instanceof作用
instanceof 运算符用于检测构造函数的 prototype 属性是否出现在某个实例对象的原型链上。是就返回true，不是就返回false。
2.实现原理
当使用instanceof时，如果class上有静态方法 Symbol.hasInstance，那就直接调用这个方法，如果没有就使用 obj instanceOf Class 检查 Class.prototype 是否等于 obj 的原型链中的原型之一。
手写instanceof
```js
function instanceOf(object, constructor) {
  let curProto = Object.getPrototypeOf(object);

  // 每一层原型区检查，若相等就直接返回 true，退出
  while(curProto) {
    if(curProto === constructor.prototype) return true; 
    curProto = Object.getPrototypeOf(curProto);
  }

  // 没有退出，坚持到这的就是 false 了
  return false;
}
```
typeof原理
 js 在底层存储变量的时候,会在变量的机器码的低位1-3位存储其类型信息: 对象:000 浮点数:010 字符串:100 布尔:110 ”。typeof直接根据变量值得内存标识符进行判断并返回的是对应字符串形式的值。

---

### 答案 9（@ytdxxt10，0 👍）

instanceof: 运算符用于检测构造函数的 prototype 属性是否出现在某个实例对象的原型链上
可以用链表思想实现

```
function intanceof(A,B){
     let p = A
     while(p){
          if(p === B.prototype){ 
               return true
          }
          p = p.__proto__
    }
    retrun false 
}

```

---

### 答案 10（@panpanxuebing，0 👍）

```js
function myIntanceof (obj, fn) {
  if (obj === null) return false
  let proto = Object.getPrototypeOf(obj)
  if (proto === fn.prototype) {
    return true
  }
  return myIntanceof(proto, fn)
}
```

---
