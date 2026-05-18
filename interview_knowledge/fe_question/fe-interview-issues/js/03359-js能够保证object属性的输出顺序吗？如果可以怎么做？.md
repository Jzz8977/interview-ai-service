---
id: "fe-3359"
title: "js能够保证object属性的输出顺序吗？如果可以怎么做？"
issue_number: 3359
issue_url: "https://github.com/haizlin/fe-interview/issues/3359"
labels: ["js"]
created_at: "2020-12-26T23:12:40Z"
direction: "frontend"
category: "js"
---

# js能够保证object属性的输出顺序吗？如果可以怎么做？

## 题目原文（来自 Issue #3359）

第621天 js能够保证object属性的输出顺序吗？如果可以怎么做？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@AlanNgaiJX，0 👍）

不能保证，若需要顺序输出object属性：需要先转为数组，进行排序后再输出，这样是最安全可靠的做法。另外如果非得使用对象来保存顺序，可以考虑调整对象的数据结构如 key: value，可变为key:{value, index} 的形式。此外还可以使用另外一个对象来构建索引顺序，如dict:{ key0: 0, key1: 1...keyN: index}。

---

### 答案 2（@NicholasJupiter，0 👍）

我的解决方法是:
```javascript
let obj  = {item1:1, item0:0, item4:4, item3:3};
Object.keys(obj).sort((a, b)=>{
    // 获取到key最后的数字 然后进行匹配
    a = a.match(/\d*$/)[0];
    b = b.match(/\d*$/)[0];
    return a - b;
})
```

---
