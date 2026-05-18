---
id: "fe-1322"
title: "Reflect是什么，有什么应用场景？"
issue_number: 1322
issue_url: "https://github.com/haizlin/fe-interview/issues/1322"
labels: ["ECMAScript"]
created_at: "2019-10-07T10:33:20Z"
direction: "frontend"
category: "ECMAScript"
---

# Reflect是什么，有什么应用场景？

## 题目原文（来自 Issue #1322）

Reflect是什么，有什么应用场景？

## 社区答案（2 条评论）

### 答案 1（@zhaofeipeter，0 👍）

 1.将Object对象的一些明显属于语言内部的方法（比如Object.defineProperty），放到Reflect对象上。

 2. 修改某些Object方法的返回结果，让其变得更合理。比如，Object.defineProperty(obj, name, desc)在无法定义属性时，会抛出一个错误，而Reflect.defineProperty(obj, name, desc)则会返回false。

 3. 让Object操作都变成函数行为。某些Object操作是命令式，
比如name in obj和delete obj[name]，
而Reflect.has(obj, name)和Reflect.deleteProperty(obj, name)让它们变成了函数行为。

4.）Reflect对象的方法与Proxy对象的方法一一对应，只要是Proxy对象的方法，就能在Reflect对象上找到对应的方法。这就让Proxy对象可以方便地调用对应的Reflect方法，完成默认行为，作为修改行为的基础。也就是说，不管Proxy怎么修改默认行为，你总可以在Reflect上获取默认行为。

Proxy(target, {
  set: function(target, name, value, receiver) {
    var success = Reflect.set(target, name, value, receiver);
    if (success) {
      console.log('property ' + name + ' on ' + target + ' set to ' + value);
    }
    return success;
  }
});

---

### 答案 2（@Cai-zhiji，0 👍）

# 定义
Reflect是ES6中新增的一个内置对象，它提供了一组静态方法，用于操作对象。Reflect的方法和对应的Object方法具有一一对应的关系，并且大部分Reflect方法是作为函数调用的，而不是作为对象的方法调用。
# 方法
## 对象操作方法
如Reflect.get()、Reflect.set()、Reflect.has()等，用于获取、设置和检查对象的属性值。
## 函数操作方法
如Reflect.apply()、Reflect.construct()等，用于调用函数或构造函数。
## 原型操作方法
如Reflect.getPrototypeOf()、Reflect.setPrototypeOf()等，用于获取和设置对象的原型。
## 属性操作方法
如Reflect.defineProperty()、Reflect.deleteProperty()等，用于定义和删除对象的属性。
## 其他操作方法
如Reflect.isExtensible()、Reflect.ownKeys()等，用于判断对象的可扩展性和获取对象的自身属性键。

# 应用场景
代替Object方法：Reflect提供了一组对应Object方法的方法，可以使用Reflect方法替代相应的Object方法，使代码更加一致和可读。

属性操作和校验：Reflect方法可以用于对象属性的操作，如获取、设置、删除属性值，并可以进行更详细的校验和错误处理。

函数调用和构造：Reflect的apply()和construct()方法可以替代Function对象的apply()和new操作符，提供更灵活和统一的函数调用和构造方式。

原型链操作：通过Reflect方法可以获取和设置对象的原型，用于对原型链的操作和控制。

属性定义和删除：Reflect的defineProperty()和deleteProperty()方法提供了更丰富的属性操作功能，可以进行属性定义时的校验和扩展，以及更灵活的属性删除操作。

属性校验和元编程：Reflect方法提供了一些用于属性校验和元编程的功能，如判断对象的可扩展性、获取对象的自身属性键等。

---
