---
id: "fe-1261"
title: "怎样在JavaScript中创建一个worker线程？"
issue_number: 1261
issue_url: "https://github.com/haizlin/fe-interview/issues/1261"
labels: ["js"]
created_at: "2019-09-25T20:48:24Z"
direction: "frontend"
category: "js"
---

# 怎样在JavaScript中创建一个worker线程？

## 题目原文（来自 Issue #1261）

第163天 怎样在JavaScript中创建一个worker线程？

## 社区答案（4 条评论）

### 答案 1（@LinStan，0 👍）

webworker基本流程，新建一个worker，然后postMessage来传递数据，onmessage接收数据并执行函数。
```
var worker = new Worker('a.js');
worker.postMessage('Hello World');
worker.onmessage = function (e) {
  console.log(e.data);
}
```

---

### 答案 2（@vkboo，0 👍）

```JavaScript
var worker = new Worker('./js/worker.js') // 在主线程中执行
```

---

### 答案 3（@nowkizzz，0 👍）

建立多一个线程
var worker = new Worker()

---

### 答案 4（@xiaoqiangz，0 👍）

var w = new Worker("demo_workers.js");
// postMessage传递消息
w.postMessage('aaa')
// 接收数据
w.onmessage = function (e){}

---
