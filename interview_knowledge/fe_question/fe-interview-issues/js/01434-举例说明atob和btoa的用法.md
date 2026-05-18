---
id: "fe-1434"
title: "举例说明atob和btoa的用法"
issue_number: 1434
issue_url: "https://github.com/haizlin/fe-interview/issues/1434"
labels: ["js"]
created_at: "2019-10-23T20:39:11Z"
direction: "frontend"
category: "js"
---

# 举例说明atob和btoa的用法

## 题目原文（来自 Issue #1434）

第191天 举例说明atob和btoa的用法

## 社区答案（5 条评论）

### 答案 1（@ghost，6 👍）

#### 是window的两个对象，btoa：binary to ascii；(base64的编码) atob：ascii to binary;（base64的解码） **无法用于Unicode字符**
## 示例
 ```javascript
// Define the string
var string = 'Hello World!';

// Encode the String
var encodedString = btoa(string);
console.log(encodedString); // Outputs: "SGVsbG8gV29ybGQh"

// Decode the String
var decodedString = atob(encodedString);
console.log(decodedString); // Outputs: "Hello World!"
```

---

### 答案 2（@xgqfrms，1 👍）

# bug

![image](https://user-images.githubusercontent.com/7291672/68935331-6d367200-07d3-11ea-9894-a4ea59116e65.png)


---

### 答案 3（@nowherebutup，0 👍）

- btoa: 字符串转base64编码
- atob: base64编码转字符串

---

### 答案 4（@canwdev，0 👍）

将字符串转换成base64编码、或者解码。

```js
btoa('hello') //"aGVsbG8="
atob('aGVsbG8') //"hello"

// 对于超过 Latin1 范畴的字符，可以使用 encodeURI/decodeURI 进行转换：
btoa(encodeURI('字')) // "JUU1JUFEJTk3"
decodeURI(atob('JUU1JUFEJTk3')) // "字"
```

---

### 答案 5（@xiaoqiangz，0 👍）

btoa  Base64编码
atob 解码

---
