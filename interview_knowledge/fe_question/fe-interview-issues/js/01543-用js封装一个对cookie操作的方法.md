---
id: "fe-1543"
title: "用js封装一个对cookie操作的方法"
issue_number: 1543
issue_url: "https://github.com/haizlin/fe-interview/issues/1543"
labels: ["js"]
created_at: "2019-11-19T20:40:08Z"
direction: "frontend"
category: "js"
---

# 用js封装一个对cookie操作的方法

## 题目原文（来自 Issue #1543）

第218天 用js封装一个对cookie操作的方法

[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@zeroone001，1 👍）

```javascript
// getCookie 两种方法，一种正则，一种for循环
function getCookie (name) {
    let cookieArr = document.cookie.split('; ');
    let len = cookieArr.length;

    for (let i = 0; i < len; i++) {
        let item = cookieArr[i].split('=');
        if (name === item[0]) {
            return decodeURIComponent(item[1]);
        }
    }
    return '';
}
function getCookie2 (name) {
    let reg = new RegExp('(^| )' + name + '=([^;]*)(;|$)');
    let arr = document.cookie.match(reg);
    if (arr) {
        return decodeURIComponent(arr[2]);
    } else {
        return '';
    }
}
```

---

### 答案 2（@Lanbasara，0 👍）

```
function cookieSetter(operate,name,value){
    switch(operate){
        case 'set':
            var exp = new Date();
            exp.setTime(exp.getTime()+30*24*60*60*1000);
            document.cookie = name + "=" + escape(value) + ";expires=" + exp.toUTCString();
            break;
        case 'get':
            var arr,reg=new RegExp("(^| )"+name+"=([^;]*)(;|$)");
            if(arr=document.cookie.match(reg)){
                return unescape(arr[2]); 
            } else {
                return null; 
            } 
    }
}
```

---

### 答案 3（@zeroone001，0 👍）

> ```
> function cookieSetter(operate,name,value){
>     switch(operate){
>         case 'set':
>             var exp = new Date();
>             exp.setTime(exp.getTime()+30*24*60*60*1000);
>             document.cookie = name + "=" + escape(value) + ";expires=" + exp.toUTCString();
>             break;
>         case 'get':
>             var arr,reg=new RegExp("(^| )"+name+"=([^;]*)(;|$)");
>             if(arr=document.cookie.match(reg)){
>                 return unescape(arr[2]); 
>             } else {
>                 return null; 
>             } 
>     }
> }
> ```

`unescape` 已经废弃，不建议使用

---
