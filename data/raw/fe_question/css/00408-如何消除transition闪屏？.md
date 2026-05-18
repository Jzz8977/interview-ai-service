---
id: "fe-408"
title: "如何消除transition闪屏？"
issue_number: 408
issue_url: "https://github.com/haizlin/fe-interview/issues/408"
labels: ["css"]
created_at: "2019-06-21T20:35:05Z"
direction: "frontend"
category: "css"
---

# 如何消除transition闪屏？

## 题目原文（来自 Issue #408）

第67天 如何消除transition闪屏？

## 社区答案（6 条评论）

### 答案 1（@xiangshuo1992，8 👍）

题目越简单越有含量。
看题意不知道在问什么，说明这个问题自己没注意或不熟悉，而不是去怀疑题目出的有问题。

这个问题自己没有遇到过，或者说没有注意过这个问题，网上搜索了下答案，不知道有没有效果，下次遇到这个问题就可以往这方面排查和思考了：

```
.css { 
    -webkit-transform-style: preserve-3d; 
    -webkit-backface-visibility: hidden; 
    -webkit-perspective: 1000; 
} 
```

---

### 答案 2（@KaijuanYuan，1 👍）

请问有遇到过css循环动画transform从100%过渡到0%的时候出现闪屏的问题吗？用了以上方法和GPU加速都没有解决～

---

### 答案 3（@yxkhaha，0 👍）


```
.css { 
    -webkit-transform-style: preserve-3d; 
    -webkit-backface-visibility: hidden; 
    -webkit-perspective: 1000; 
} 
```

---

### 答案 4（@Lucenova，0 👍）

补充一下，transition闪屏发生的情况，搜了一下是在IOS的Safari浏览器下，使用transition来进行动画变换时候就会出现

---

### 答案 5（@smile-2008，0 👍）

> ```
> .css { 
>     -webkit-transform-style: preserve-3d; 
>     -webkit-backface-visibility: hidden; 
>     -webkit-perspective: 1000; 
> } 
> ```



---

### 答案 6（@1078559858，0 👍）

overflow:hidden;可以解决。

---
