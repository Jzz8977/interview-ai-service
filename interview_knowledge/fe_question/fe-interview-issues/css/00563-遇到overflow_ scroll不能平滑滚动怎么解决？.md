---
id: "fe-563"
title: "遇到overflow: scroll不能平滑滚动怎么解决？"
issue_number: 563
issue_url: "https://github.com/haizlin/fe-interview/issues/563"
labels: ["css"]
created_at: "2019-07-02T20:50:06Z"
direction: "frontend"
category: "css"
---

# 遇到overflow: scroll不能平滑滚动怎么解决？

## 题目原文（来自 Issue #563）

第78天 遇到overflow: scroll不能平滑滚动怎么解决？

## 社区答案（9 条评论）

### 答案 1（@qipeijun，4 👍）

-webkit-overflow-scrolling: touch;

---

### 答案 2（@tongshoutongjiao，0 👍）

ipone 上解决方法是这样的，
  -webkit-overflow-scrolling: touch;

---

### 答案 3（@hzfvictory，0 👍）

-webkit-overflow-scrolling: touch;   一般滚动是可以解决的，想要做的更加彻底只能使用滚动的事件了

---

### 答案 4（@yxkhaha，0 👍）

-webkit-overflow-scrolling: touch;

---

### 答案 5（@shuai4983958，0 👍）

则个问题，原谅没看懂，
是考兼容问题还是 考overflow失效呢

---

### 答案 6（@haizhilin2013，0 👍）

@shuai4983958 主要是在移动端

---

### 答案 7（@forever-z-133，0 👍）

如果加上 transform: translate3d(0, 0, 0) 会更好，
但会出现层叠上下文造成部分元素覆盖关系的差异。

---

### 答案 8（@Kntt，0 👍）

> 如果加上 transform: translate3d(0, 0, 0) 会更好，
> 但会出现层叠上下文造成部分元素覆盖关系的差异。

这个会启动硬件加速，会更流畅～

---

### 答案 9（@smile-2008，0 👍）

> ipone 上解决方法是这样的，
> -webkit-overflow-scrolling: touch;



---
