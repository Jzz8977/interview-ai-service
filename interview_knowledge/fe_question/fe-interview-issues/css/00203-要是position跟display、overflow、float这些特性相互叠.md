---
id: "fe-203"
title: "要是position跟display、overflow、float这些特性相互叠加后会怎么样？"
issue_number: 203
issue_url: "https://github.com/haizlin/fe-interview/issues/203"
labels: ["css"]
created_at: "2019-06-06T21:05:15Z"
direction: "frontend"
category: "css"
---

# 要是position跟display、overflow、float这些特性相互叠加后会怎么样？

## 题目原文（来自 Issue #203）

第52天 要是position跟display、overflow、float这些特性相互叠加后会怎么样？

## 社区答案（6 条评论）

### 答案 1（@rocky-191，7 👍）

display:none之后别的样式设置成什么都不管用了，dom元素不可见了。position:absolute之后float应该就不起作用了

---

### 答案 2（@smile-2008，2 👍）

> display:none之后别的样式设置成什么都不管用了，dom元素不可见了。position:absolute之后float应该就不起作用了



---

### 答案 3（@seho-dev，0 👍）

楼上是对的

---

### 答案 4（@gostfather，0 👍）

有些生成BFC

---

### 答案 5（@censek，0 👍）

https://www.cnblogs.com/jiangtuzi/p/4128962.html


---

### 答案 6（@haizhilin2013，0 👍）

> https://www.cnblogs.com/jiangtuzi/p/4128962.html

建议不要直接放链接，最好用自己的话来总结！

---
