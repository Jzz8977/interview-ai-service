---
id: "fe-1118"
title: "写一个方法，将字符串中的单词倒转后输出，如：`my love` -> `ym evol`"
issue_number: 1118
issue_url: "https://github.com/haizlin/fe-interview/issues/1118"
labels: ["js"]
created_at: "2019-08-26T20:35:32Z"
direction: "frontend"
category: "js"
---

# 写一个方法，将字符串中的单词倒转后输出，如：`my love` -> `ym evol`

## 题目原文（来自 Issue #1118）

第133天 写一个方法，将字符串中的单词倒转后输出，如：`my love` -> `ym evol`

## 社区答案（16 条评论）

### 答案 1（@qhdxwdm，9 👍）

`(text)=>{
let arr= [...text];
return arr.reverse().join('');
}`

---

### 答案 2（@Clearives，2 👍）

```js
const reverseStr = str => {
  if (typeof str !== "string") throw new Error("The argument must be a string");
  return str
    .split(" ")
    .map(v =>
      v
        .split("")
        .reverse()
        .join("")
    )
    .join(" ");
};

console.log(reverseStr("my love"));
console.log(reverseStr("js upupup"));
console.log(reverseStr(123));
```
![image](https://user-images.githubusercontent.com/8925862/63736239-0630ad80-c8b5-11e9-8416-bdfc7928f745.png)


---

### 答案 3（@chenweihuan，1 👍）

```js
let b = "my love"
function fn(b){
	return b.split(" ").map(val => val.split("").reverse().join("")).join(" ")
}
console.log(fn(b)) //ym evol
```

---

### 答案 4（@Konata9，1 👍）


```javascript
const reverseStr = (str) =>
  str
    ? str
        .split("")
        .reverse()
        .join("")
    : str;


console.log(reverseStr('my love'));
console.log(reverseStr('abc cba abc'));
```


---

### 答案 5（@NicholasBaiYa，0 👍）

```javascript
let wordReversal = str => 
    str
        .split(' ')
        .map(e => e.split('').reverse().join(''))
        .join(' ')
```

---

### 答案 6（@LinStan，0 👍）

```
let str = 'my love'
str.split(' ').map((v)=>{v.split('').reverse().join('')}).join(' ')
```

---

### 答案 7（@whitesky1225，0 👍）

> ```js
> const reverseStr = (str) =>
>   str
>     ? str
>         .split("")
>         .reverse()
>         .join("")
>     : str;
> 
> 
> console.log(reverseStr('my love'));
> console.log(reverseStr('abc cba abc'));
> ```

我最先想到的也是用Array.reverse()

---

### 答案 8（@xxf1996，0 👍）

```js
function reverseStr (str) {
  return str.split('').reverse().join('')
}
```

---

### 答案 9（@ajycc20，0 👍）

```
return str.split('').reverse().join('').split(' ').reverse().join(' ')
```

---

### 答案 10（@viccowang，0 👍）

```
function reverseString (str) {
   if( typeof str !== "string") throw new Error('The param must be a string.')
    return str.split(' ')
      .map( splitStr => splitStr.split('').reverse().join('') )
      .join(' ')
}

console.log( reverseString('my love') )
console.log( reverseString('hello world') )
console.log( reverseString(123) )
```

---
