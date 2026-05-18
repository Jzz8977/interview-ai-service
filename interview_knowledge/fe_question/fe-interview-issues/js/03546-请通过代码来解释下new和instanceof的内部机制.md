---
id: "fe-3546"
title: "请通过代码来解释下new和instanceof的内部机制"
issue_number: 3546
issue_url: "https://github.com/haizlin/fe-interview/issues/3546"
labels: ["js"]
created_at: "2021-02-09T20:38:58Z"
direction: "frontend"
category: "js"
---

# 请通过代码来解释下new和instanceof的内部机制

## 题目原文（来自 Issue #3546）

第666天 请通过代码来解释下new和instanceof的内部机制
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@mohaixiao，2 👍）

### new

1. 手写new
```javascript
function myNew(func, ...args) {
    // 创建一个新对象
    const obj = {};
    // 新对象原型指向构造函数原型对象
    obj.__proto__ = func.prototype;
    // 将构造函数的this指向新函数
    let result = func.apply(obj, args);
    // 根据返回值判断
    return result instanceof Object ? result : obj;
}
```

2. 解释new 的运行机制

使用 new 调用类的构造函数会执行如下操作。 
(1) 在内存中创建一个新对象。 
(2) 这个新对象内部的[[Prototype]]指针被赋值为构造函数的 prototype 属性。 
(3) 构造函数内部的 this 被赋值为这个新对象（即 this 指向新对象）。 
(4) 执行构造函数内部的代码（给新对象添加属性）。 
(5) 如果构造函数返回非空对象，则返回该对象；否则，返回刚创建的新对象。
```javascript
function _new() {
  let obj = {};
  let Con = [].shift.call(arguments);
  obj.__proto__ = Con.prototype;
  let result = Con.apply(obj, arguments);
  return typeof obj === "object" ? obj : {};
}
```

### instanceof

1. 手写instanceof
```javascript
function instanceOf(object, constructor) {
     // 这里先用typeof来判断基础数据类型，如果是，直接返回false
    if(typeof object !== 'object' || object === null) return false;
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

2. 解释instanceof的运行机制

①先用typeof来判断object是不是基本数据类型，如果是，直接返回false
②使用Object.getPrototypeOf()获取object的原型对象
③判断是否和constructor构造函数的prototype属性值相等
④如果是就返回true，不是就使用Object.getPrototypeOf()向上继续获取原型对象
⑤直到查找到根对象null就返回false


---

### 答案 2（@soraer，0 👍）

`function instance_of(L, R) {
    //L 表示左表达式，R 表示右表达式
    var O = R.prototype;
        L = L.__proto__;
    while (true) { 
        if (L === null) 
            return false; 
        if (O === L)  
            return true; 
        L = L.__proto__; 
    } 
}

function _new() {

    var obj = new Object(),

    Constructor = [].shift.call(arguments);

    obj.__proto__ = Constructor.prototype;
   
    var ret = Constructor.apply(obj, arguments);

    return typeof ret === 'object' ? ret : obj;

};

`

---
