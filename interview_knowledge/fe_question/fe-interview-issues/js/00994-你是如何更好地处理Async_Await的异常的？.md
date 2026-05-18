---
id: "fe-994"
title: "你是如何更好地处理Async/Await的异常的？"
issue_number: 994
issue_url: "https://github.com/haizlin/fe-interview/issues/994"
labels: ["js"]
created_at: "2019-07-27T20:35:05Z"
direction: "frontend"
category: "js"
---

# 你是如何更好地处理Async/Await的异常的？

## 题目原文（来自 Issue #994）

第103天 你是如何更好地处理Async/Await的异常的？

## 社区答案（14 条评论）

### 答案 1（@xxf1996，6 👍）

我一般直接在`await`后面的`Promise`对象上使用`catch`方法；不过更优雅的方式应该是对`promise`对象进行一层包装，通过返回值判断是否有异常，如：

```js
// 对Promise对象进行一层包装，将异常值和成功结果一起返回
function wrapper(promise) {
  return promise
    .then(res => [null, res])
    .catch(err => [err, null])
}

function sleep(t) {
  return new Promise((resolve, reject) => {
    if (t < 1000) {
      reject('123')
    } else {
      setTimeout(() => {
        resolve()
      }, t)
    }
  })
}

async function delay() {
  let [err, res] = await wrapper(sleep(100))
  if (err) {
    console.log(`error: ${err}`)
  }
}

delay()
```

参考文档：[async/await 优雅的错误处理方法 - 掘金](https://juejin.im/post/5c49eb28f265da613a545a4b)

---

### 答案 2（@ghost，0 👍）

@xxf1996 你好，
关于你描述的错误处理方法，我并没有发现它的优雅之处。
考虑以下两份代码，我认为上面的代码更为优雅一些。
```js
try {
    const data = await asyncFn()
    /* do sth w/ data */
} catch (err) {
    /* handle err */
}
```
```js
const [data, err] = await asyncFn()
if (data) {
    /* do sth w/ data */
} else {
    /* handle err */
}
```

---

### 答案 3（@xxf1996，0 👍）

> @xxf1996 你好，
> 关于你描述的错误处理方法，我并没有发现它的优雅之处。
> 考虑以下两份代码，我认为上面的代码更为优雅一些。
> 
> ```js
> try {
>     const data = await asyncFn()
>     /* do sth w/ data */
> } catch (err) {
>     /* handle err */
> }
> ```
> 
> ```js
> const [data, err] = await asyncFn()
> if (data) {
>     /* do sth w/ data */
> } else {
>     /* handle err */
> }
> ```

嗯，确实没啥特别优雅的，都需要套一层；一般情况用`try/catch`就够用了。

---

### 答案 4（@HCLQ，0 👍）

> @xxf1996 你好，
> 关于你描述的错误处理方法，我并没有发现它的优雅之处。
> 考虑以下两份代码，我认为上面的代码更为优雅一些。
> 
> ```js
> try {
>     const data = await asyncFn()
>     /* do sth w/ data */
> } catch (err) {
>     /* handle err */
> }
> ```
> 
> ```js
> const [data, err] = await asyncFn()
> if (data) {
>     /* do sth w/ data */
> } else {
>     /* handle err */
> }
> ```

玩node时。。他那么写还是比较常见的。。

---

### 答案 5（@ghost，0 👍）

@HCLQ 
> 
> 玩node时。。他那么写还是比较常见的。。

你是指 callback 中使用的 error-first 的错误处理方式吗？
```js
functionWithCallback(..., function (err, data) {
    if (err) ...
    else ...
})
```
这种的确是常见，但是返回 `Promise<[Error?, any?]>` 的 `async function` 我真的没见过。或许可以给些例子？

---

### 答案 6（@johnsoncheg，0 👍）

@t532 包装写法可以省去你每次都需要再具体位置使用`try ... catch`或者`.catch`

---

### 答案 7（@jialinhome，0 👍）

1. 给`await`加`try...catch`
```javascript
async function f() {
  try {
    let response = await fetch('http://no-such-url');
  } catch(err) {
    alert(err); 
  }
}
f();
```
2. 由于`async`函数必然返回一个`Promose`，所以可以在执行`async`函数后加入`.catch`
```javascript
async function f() {
  let response = await fetch('http://no-such-url');
}
f().catch(alert); 
```
3. 如果前两种错误捕获方式都忘记了，可以监听`unhandledrejection `进行捕获
```javascript
window.addEventListener('unhandledrejection', function(event) {
  // the event object has two special properties:
  alert(event.promise); // [object Promise] - the promise that generated the error
  alert(event.reason); // Error: Whoops! - the unhandled error object
});
```
参考：
[Async/await](https://javascript.info/async-await)

---

### 答案 8（@EmiyaYang，0 👍）

关于两种写法优劣的，可以看看一下这篇外网文章[How to write async await without try-catch blocks in Javascript](https://blog.grossman.io/how-to-write-async-await-without-try-catch-blocks-in-javascript/)。文章作者可能也是这种写法的创始者，他从go-lang编程中获得灵感，使用ts造了相应的轮子：[await-to-js](https://github.com/scopsy/await-to-js)。

---

### 答案 9（@ghost，0 👍）

@EmiyaYang
> 关于两种写法优劣的，可以看看一下这篇外网文章[How to write async await without try-catch blocks in Javascript](https://blog.grossman.io/how-to-write-async-await-without-try-catch-blocks-in-javascript/)。文章作者可能也是这种写法的创始者，他从go-lang编程中获得灵感，使用ts造了相应的轮子：[await-to-js](https://github.com/scopsy/await-to-js)。

Golang 的错误处理方式好处是可以不用被强迫在错误发生时即进行处理，然而却无法在同一个地方 handle 多个错误（除了 `ErrorGroup` 这种丑陋的方式）。所以两种方式都各有优劣，还是看需求用吧。这篇博客的作者也写了：

> This post is just a different way of looking on async/await error handling. It should not be used as a goto for every async/await function you write and in a lot cases having a single catch at the top will do just fine. Sometimes we don't want to expose the error object of the implementation of the model and want instead to provide a custom error object masking the underlying mongoose error implementation.


---

### 答案 10（@EragonBubble，0 👍）

try-catch

---
