---
id: "fe-252"
title: "请实现一个flattenDeep函数，把多维数组扁平化"
issue_number: 252
issue_url: "https://github.com/haizlin/fe-interview/issues/252"
labels: ["js"]
created_at: "2019-06-14T20:40:52Z"
direction: "frontend"
category: "js"
---

# 请实现一个flattenDeep函数，把多维数组扁平化

## 题目原文（来自 Issue #252）

第60天 请实现一个flattenDeep函数，把多维数组扁平化

## 社区答案（22 条评论）

### 答案 1（@nusr，9 👍）

```js
// const newArray = arr.flat(depth)
const temp = [1,2,[1,2]];
console.log(temp.flat(Infinity));
// [1,2,1,2]
```

---

### 答案 2（@forever-z-133，2 👍）

```
function flattenDeep(arr, deepLevel = Infinity) {
  if (deepLevel < 1) return arr;
  var needMoreDeep = deepLevel > 0;
  return [].concat(...arr.map(item => {
    return  Array.isArray(item) && needMoreDeep ? flattenDeep(item, deepLevel - 1) : item;
  }));
}
console.log(flattenDeep([1,2,3,[4,[5,[6]]]], 2)); // [1, 2, 3, 4, 5, [6]]
```

---

### 答案 3（@tannnb，2 👍）

function flattenDeep(arr) {
 if(arr && arr.length == 0) {
   return arr
  }
  return arr.toString().split(',')
}
flattenDeep([1,2,3,[4,[5,[6]]]])   // ["1", "2", "3", "4", "5", "6"]

---

### 答案 4（@luobinhang，2 👍）

``` javascript
function flatten (arr) {
  return arr.reduce((pre, current) => {
    return pre.concat(Array.isArray(current) ? flatten(current) : current)
  }, [])
}
```

---

### 答案 5（@MY729，2 👍）

[数组扁平化多种方法实现](https://my729.github.io/blog/algorithm/%E6%95%B0%E7%BB%84%E6%89%81%E5%B9%B3%E5%8C%96.html#%E6%8B%93%E5%B1%95%E8%BF%90%E7%AE%97%E7%AC%A6)


---

### 答案 6（@rni-l，1 👍）

```javascript
function flattenDeep(arr) {
  return arr.reduce((acc, cur) => {
    const _val = Array.isArray(cur) ? flattenDeep(cur) : [cur]
    return [...acc, ..._val]
  }, [])
}


console.log(flattenDeep(
  [
    1, 2, 3, [4, 5, [6, 7, [8, 9]]]
  ]
))

```

---

### 答案 7（@Delicate-lee，0 👍）

function fn(arr) {
  let res = [];
  (function gn(arr) {
    arr.forEach(item => {
      if(Array.isArray(item)) {
        gn(item)
      } else res.push(item)
    })
  })(arr)
  
  return res
}


---

### 答案 8（@arronf2e，0 👍）

```
function flattenDeep(arr, result = []) {
    var len = arr.length
    for(var i = 0;  i < len; i++) {
        if(Array.isArray(arr[i])) {
            flattenDeep(arr[i], result)
        }else {
            result.push(arr[i])
        }
    }
    return result
}
```

---

### 答案 9（@HuaRongSAO，0 👍）

基础数据：arr.toString().split(",");
复杂数据：const flatten = arr => [].concat(... arr.map(ar => Array.isArray(ar)?flatten(arr): ar)

---

### 答案 10（@HuaRongSAO，0 👍）

```js
const flat = arrs => arrs.reduce((i,j) => Array.isArray(j)?[...i,...flat(j)]:[...i,j])
```

---
