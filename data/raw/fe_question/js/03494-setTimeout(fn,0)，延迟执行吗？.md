---
id: "fe-3494"
title: "setTimeout(fn,0)，延迟执行吗？"
issue_number: 3494
issue_url: "https://github.com/haizlin/fe-interview/issues/3494"
labels: ["js"]
created_at: "2021-01-27T20:38:50Z"
direction: "frontend"
category: "js"
---

# setTimeout(fn,0)，延迟执行吗？

## 题目原文（来自 Issue #3494）

第653天 setTimeout(fn,0)，延迟执行吗？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（7 条评论）

### 答案 1（@xujs0813，0 👍）

会延迟的

主线程任务执行完毕后才会执行任务队列中的待执行任务；
setTimeout(fn, 0) 至少也会延迟 4ms 

---

### 答案 2（@crush2020，0 👍）

这的看你主线进程有没有程序正在执行，如果有就会延时。如果在这个时间点上，队列中没有其他东西，那么这定时器就会触发。

---

### 答案 3（@fuxuewei，0 👍）

会延迟

js是单线程的，所有任务按照任务队列（evenLoop ）顺序执行。
任务队列分为宏任务队列（macrotask）和微任务队列（microtask）

evenLoop 的执行顺序：script主线程任务（属于宏任务）-> 微任务（microtask）-> 下一个宏任务（macrotask）
setTimeout 属于宏任务
setTimeout(fn,0)的含义是，指定某个任务在主线程最早可得的空闲时间执行，也就是说，尽可能早得执行
HTML5标准规定了setTimeout()的第二个参数的最小值（最短间隔），不得低于4毫秒，如果低于这个值，就会自动增加

---

### 答案 4（@my-csl，0 👍）

会延迟

如果有同步任务代码，则会运行完同步任务代码再执行setTimeout里面的代码。
如果只有setTimeout，那最快也得＞＝4ms，html5标准明确指出setTimeout最小延迟会＞＝4ms
在浏览器中，setTimeout()/setInterval()的每调用一次计时器的最小间隔是4ms，这通常是由于函数嵌套导致（嵌套层级达到一定深度），或者是由于已经执行的setInterval的函数导致的原因。
所以定时和延时函数总是会比预期设定的时间慢

---

### 答案 5（@Suiyue96，0 👍）

会延迟执行，js在执行时首先按照代码顺序执行同步任务，一旦遇到异步任务会将其先放到任务队列中，等待所有的同步代码都执行完毕的时候才取执行异步队列中的任务。html5也规定了setTimeout最短执行时间为4ms，所以setTimeout会在>=4ms后才执行。

---

### 答案 6（@h503031807，0 👍）

会延迟

---

### 答案 7（@hyj443，0 👍）

第二个参数设为0，也不会立刻执行fn
js是单线程的，setTimeout执行，将fn加入宏任务队列，等0s后，如果此时执行栈中还有未执行的同步代码，会先等他们执行完了，所以时间是估不准的
而且，就算执行栈中没有同步代码要执行了，那也得看看微任务队列里有没有事件回调要执行，然后再从宏任务队列中拿出事件回调执行
而且，浏览器有4ms的最小延时时间，到你fn执行了害得等4ms

所以设置0作为参数只是为了插队，插同是setTimeout设立的定时器的队


---
