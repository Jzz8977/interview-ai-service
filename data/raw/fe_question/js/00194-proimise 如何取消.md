---
id: "fe-194"
title: "proimise 如何取消"
issue_number: 194
issue_url: "https://github.com/haizlin/fe-interview/issues/194"
labels: ["js"]
created_at: "2019-06-05T17:24:53Z"
direction: "frontend"
category: "js"
---

# proimise 如何取消

## 题目原文（来自 Issue #194）

（无）

## 社区答案（6 条评论）

### 答案 1（@wenyejie，0 👍）

不是说, 不能逆转嘛? 如果真要取消, 只能设置状态然后判断执行

---

### 答案 2（@Ray-56，0 👍）

有个问题，即使是 promise 取消了，但是后台已经做了增、删、改等功能，只是没有返回，这样取消还有什么意义么？

---

### 答案 3（@Alex-Li2018，0 👍）

promise的状态一旦确定是不能被修改的


---

### 答案 4（@codelo-99，0 👍）

```js
function cancelPromise() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            throw new Error('取消promise')
        }, 0)
    })
}

cancelPromise().then(() => {
    console.log('success') //不执行
}).catch(() => {
    console.log('fail') ////不执行
})
```


---

### 答案 5（@OldSixLi，0 👍）

```
function canCancelPromise(p) {
  let sideReject;
  // 创建一个陪跑的promise
  let sidePromise = new Promise(function (_, reject) {
    sideReject = reject;
  });

  let racePromise = Promise.race([p, sidePromise]).then(
    val => val ,
    err => {throw err ? (err) : ("您已取消执行")}
  );

  // 添加取消方法
  racePromise.cancel = () => {
    sideReject(); // 调用陪跑的promise reject方法
  };
  return racePromise;
}

let pp = new Promise(function (resolve, reject) {
  setTimeout(() => {
    resolve("测试的Promise");
  }, 2000);
});

// 调用方法
let result = canCancelPromise(pp);

result.then(
  x => console.log(x),
  err => console.log(err)
);

setTimeout(() => {
  result.cancel();
}, 3000);
```

---

### 答案 6（@xiaoqiangz，0 👍）

promise 状态改变是不能再变的

---
