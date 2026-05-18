---
id: "fe-2059"
title: "用js实现typeof的功能"
issue_number: 2059
issue_url: "https://github.com/haizlin/fe-interview/issues/2059"
labels: ["js"]
created_at: "2020-03-13T21:04:23Z"
direction: "frontend"
category: "js"
---

# 用js实现typeof的功能

## 题目原文（来自 Issue #2059）

第333天 用js实现typeof的功能
作者：Indomi
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（5 条评论）

### 答案 1（@longhui520，6 👍）

```js
        function getType(obj){
            return Object.prototype.toString.call(obj).slice(8,-1).toLowerCase()
        }
 ```

---

### 答案 2（@vizoy，0 👍）

``` js
function getType(v) {
  return v === undefined ? 'undefined' : v === null ? 'null' : v.constructor.name
}
```

---

### 答案 3（@wind8866，0 👍）

```js
const typeofFun = (value) => {
  const type = Object.prototype.toString.call(value).replace(/\[object |]/g, '').toLowerCase()
  const dic = ['undefined', 'number', 'boolean', 'symbol', 'string', 'function', 'bigint']
  if (dic.includes(type)) return type
  return 'object'
}
```

---

### 答案 4（@mohaixiao，0 👍）

```js
function typeOf(value) {
    let type = Object.prototype.toString.call(value).slice(8,-1).toLowerCase()
    if(type.match(/^(function | undefined | number | symbol | string | bigint)$/)) return type
    return 'object'
}
```

---

### 答案 5（@xiaoqiangz，0 👍）

function myTypeOf(params) {
      const result = Object.prototype.toString.call(params).slice(8, -1).toLowerCase()
      let map = {
        number: 'number',
        array: 'Array',
        function: 'Function',
        undefined: 'undefined',
        string: 'String',
        object: 'Object',
        symbol: 'Symbol',
        null: 'Null',
        boolean: 'Boolean'
      }
      return map[result]
    }

---
