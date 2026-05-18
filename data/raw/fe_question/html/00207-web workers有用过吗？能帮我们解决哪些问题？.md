---
id: "fe-207"
title: "web workers有用过吗？能帮我们解决哪些问题？"
issue_number: 207
issue_url: "https://github.com/haizlin/fe-interview/issues/207"
labels: ["html"]
created_at: "2019-06-07T17:11:58Z"
direction: "frontend"
category: "html"
---

# web workers有用过吗？能帮我们解决哪些问题？

## 题目原文（来自 Issue #207）

第53天 web workers有用过吗？能帮我们解决哪些问题？

## 社区答案（6 条评论）

### 答案 1（@smile-2008，3 👍）

> 提供协程能力，如果有一个比较密集的计算任务，可以放到另一个进程中处理，等处理好了再把结果传回主程，这样主要进程就不会阻塞，页面可以正常渲染和响应



---

### 答案 2（@censek，2 👍）

为 JavaScript 创造多线程环境，允许主线程创建 Worker 线程，将一些任务分配给后者运行。
http://www.ruanyifeng.com/blog/2018/07/web-worker.html

---

### 答案 3（@DarthVaderrr，0 👍）

提供协程能力，如果有一个比较密集的计算任务，可以放到另一个进程中处理，等处理好了再把结果传回主程，这样主要进程就不会阻塞，页面可以正常渲染和响应

---

### 答案 4（@justfn，0 👍）

> 提供协程能力，如果有一个比较密集的计算任务，可以放到另一个进程中处理，等处理好了再把结果传回主程，这样主要进程就不会阻塞，页面可以正常渲染和响应

补充一点: 可充分利用多核的CPU 

---

### 答案 5（@d4c-27，0 👍）

Js是单线程执行的，H5提出实现多线程：Web Workers（内部代码不能操作DOM因为this不是window）、不能跨域加载js、不是所有浏览器都能支持
Worker.prototype.onmessage:用于接收另一个线程的回调函数
Worker.prototype.postMessage:向另一个线程发送消息

---

### 答案 6（@xiaoxiaozhiya，0 👍）

- Web Socket提供多线程
- 缺点：慢
- 不能跨域访问Dom(涉及死锁和同步)
- 域名是虚拟路径
- 不是每个浏览器都支持
`
      //首先创建一个对象
       var worker=new  Worker('worker.js')

//绑定接收消息的监听
      worker.onmessage=function(event){
         console.log(event.data) 
}

//发送消息
worker.postmessage(number)

`

> 在分线程的文件中
`
//     接收消息：用表达式声明一个函数
        var msg=function(event){
        var number =event.data
        //发送消息
           postMessage(result)
}
`

> 总结：在worker中，接收消息的监听  ，worker.onmessage

> 发送数据：worker.postmessage

> 在分线程的文件：接收数据用表达式声明一个函数

> 发送数据：postMessage



---
