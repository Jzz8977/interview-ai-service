---
id: "fe-3347"
title: "给定下面伪代码，请说出程序运行多少秒后会输出“Hello World!”（不考虑其它干扰因素）？并解释下为什么？"
issue_number: 3347
issue_url: "https://github.com/haizlin/fe-interview/issues/3347"
labels: ["js"]
created_at: "2020-12-23T20:39:58Z"
direction: "frontend"
category: "js"
---

# 给定下面伪代码，请说出程序运行多少秒后会输出“Hello World!”（不考虑其它干扰因素）？并解释下为什么？

## 题目原文（来自 Issue #3347）

第618天 给定下面伪代码，请说出程序运行多少秒后会输出“Hello World!”（不考虑其它干扰因素）？并解释下为什么？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)
```
sleep(1秒) //运行1s

setTimout(function(){
    输出 "Hello World!"
}, 7秒)

sleep(3秒) //运行3s

```

## 社区答案（7 条评论）

### 答案 1（@wheatup，0 👍）

8秒

---

### 答案 2（@githubzml，0 👍）

答案是7s
```js
setTimeout(function () {
    console.log("Hello World1!")
}, 1000)
setTimeout(function () {
    console.log("Hello World2!")
}, 7000)
setTimeout(function () {
    console.log("Hello World3!")
}, 3000)
```
原因的话 应该是 异步执行 
欢迎指正 恩恩
出题老师 麻烦您把 setTimeout 打正确了 我还以为 我粘贴的不对呢  哈哈

---

### 答案 3（@yoyooyooo，0 👍）

@githubzml

> 答案是7s
> ```js
> setTimeout(function () {
>     console.log("Hello World1!")
> }, 1000)
> setTimeout(function () {
>     console.log("Hello World2!")
> }, 7000)
> setTimeout(function () {
>     console.log("Hello World3!")
> }, 3000)
> ```
> 原因的话 应该是 异步执行 
> 欢迎指正 恩恩
> 出题老师 麻烦您把 setTimeout 打正确了 我还以为 我粘贴的不对呢  哈哈

sleep 是卡主进程的代码，不是 setTimeout，应该是 8s

---

### 答案 4（@githubzml，0 👍）

> @githubzml
> 
> > 答案是7s
> > ```js
> > setTimeout(function () {
> >     console.log("Hello World1!")
> > }, 1000)
> > setTimeout(function () {
> >     console.log("Hello World2!")
> > }, 7000)
> > setTimeout(function () {
> >     console.log("Hello World3!")
> > }, 3000)
> > ```
> > 
> > 
> > 原因的话 应该是 异步执行
> > 欢迎指正 恩恩
> > 出题老师 麻烦您把 setTimeout 打正确了 我还以为 我粘贴的不对呢  哈哈
> 
> sleep 是卡主进程的代码，不是 setTimeout，应该是 8s

能否展示相关代码呢

---

### 答案 5（@wheatup，0 👍）

> > @githubzml
> > > 答案是7s
> > > ```js
> > > setTimeout(function () {
> > >     console.log("Hello World1!")
> > > }, 1000)
> > > setTimeout(function () {
> > >     console.log("Hello World2!")
> > > }, 7000)
> > > setTimeout(function () {
> > >     console.log("Hello World3!")
> > > }, 3000)
> > > ```
> > > 
> > > 
> > > 原因的话 应该是 异步执行
> > > 欢迎指正 恩恩
> > > 出题老师 麻烦您把 setTimeout 打正确了 我还以为 我粘贴的不对呢  哈哈
> > 
> > 
> > sleep 是卡主进程的代码，不是 setTimeout，应该是 8s
> 
> 能否展示相关代码呢

是8秒，题目中是伪代码，如果使用正常的js代码的话，题目应该是这样：
```javascript
console.time();

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

await sleep(1000);

setTimeout(function(){
    console.timeEnd();     // 输出 "default: 8000 ms" 或8000ms左右
    console.log("Hello World!");
}, 7000);

await sleep(3000);
```

---

### 答案 6（@wolichuang，0 👍）

1 主程序 和  setTimeout 都是宏任务
2 Promise 是微任务
3 顺序：主程序（宏任务）执行 -> Promise （微任务）执行 -> setTimeout( 宏任务) 执行
4 输出： 时间 -> sleep(1000) -> setTimeout -> sleep(3000)


---

### 答案 7（@NoBey，0 👍）

8s 
sleep 不说实现的话 不应该按照大多数语言的 sleep 默认逻辑来说就是阻塞主线

```js
let time = Date.now()
const sleep = (s, end = Date.now() + s * 1000) => {
  while(Date.now() <= end) {}
}

console.log(Date.now() - time)
sleep(1) //运行1s
console.log(Date.now() - time)
setTimeout(function(){
   console.log(Date.now() - time) // 8s
}, 7000)

sleep(3) //运行3s
```

---
