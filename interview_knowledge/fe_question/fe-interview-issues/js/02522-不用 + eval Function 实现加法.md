---
id: "fe-2522"
title: "不用 + eval Function 实现加法"
issue_number: 2522
issue_url: "https://github.com/haizlin/fe-interview/issues/2522"
labels: ["js"]
created_at: "2020-06-15T21:15:45Z"
direction: "frontend"
category: "js"
---

# 不用 + eval Function 实现加法

## 题目原文（来自 Issue #2522）

第427天 不用 + eval Function 实现加法
作者：gaoryrt
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（3 条评论）

### 答案 1（@zhiyual，1 👍）

```javascript
// 使用位运算符实现
function add (a, b) {
    if (a == 0 || b == 0) {
        return a || b;
    }
    while (b != 0) {
        let i = b;
        b = (a & b) << 1;
        a = a ^ i;
    }
    return a;
};
```

---

### 答案 2（@ferrinweb，0 👍）

5 + 5 === 5 - -5

---

### 答案 3（@mocker12345，0 👍）

```javascript
function Add(m, n){
    while(m){
        [m, n] = [(m & n) << 1, m ^ n];
    }
    return n;
}
```

---
