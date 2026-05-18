---
id: "fe-2120"
title: "require和import有什么区别？"
issue_number: 2120
issue_url: "https://github.com/haizlin/fe-interview/issues/2120"
labels: ["NodeJs"]
created_at: "2020-03-23T00:56:59Z"
direction: "frontend"
category: "nodejs"
---

# require和import有什么区别？

## 题目原文（来自 Issue #2120）

require和import有什么区别？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@zhaofeipeter，0 👍）

1.CommonJS 还是 ES6 Module 输出都可以看成是一个具备多个属性或者方法的对象；default 是 ES6 Module 所独有的关键字

2.export default fs 输出默认的接口对象，import fs from 'fs' 可直接导入这个对象；
ES6 Module 中导入模块的属性或者方法是强绑定的，包括基础类型；而 CommonJS 则是普通的值传递或者引用传递
 

---
