---
id: "fe-3077"
title: "使用js实现一个数组flat()的方法"
issue_number: 3077
issue_url: "https://github.com/haizlin/fe-interview/issues/3077"
labels: ["js"]
created_at: "2020-10-18T20:39:34Z"
direction: "frontend"
category: "js"
---

# 使用js实现一个数组flat()的方法

## 题目原文（来自 Issue #3077）

第552天 使用js实现一个数组flat()的方法
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@canvay，0 👍）

```js
function flat(arr) {
  let res = [];
  for (let i = 0; i < arr.length; i++) {
    let item = arr[i];
    if (item instanceof Array) {
      item = flat(item);
      res = res.concat(item);
    } else {
      res.push(item)
    }
  }
  return res;
}
```

---

### 答案 2（@wolichuang，0 👍）

```
const listData = [[1, 2], 3, 4, [5, [6, 8]]];

function flat(listData) {
  let _array = [];
  for (let index = 0; index < listData.length; index++) {
    const element = listData[index];
    if (element instanceof Array) {
      _array = _array.concat(flat(element));
    } else {
      _array.push(element);
    }
  }
  return _array;
}

console.log(flat(listData));
```

---
