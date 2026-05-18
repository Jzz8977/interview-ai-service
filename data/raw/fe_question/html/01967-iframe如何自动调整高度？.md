---
id: "fe-1967"
title: "iframe如何自动调整高度？"
issue_number: 1967
issue_url: "https://github.com/haizlin/fe-interview/issues/1967"
labels: ["html"]
created_at: "2020-02-26T21:04:14Z"
direction: "frontend"
category: "html"
---

# iframe如何自动调整高度？

## 题目原文（来自 Issue #1967）

第317天 iframe如何自动调整高度？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@longhui520，0 👍）

 - 未跨域时，在iframe中利用他的父窗口对象将本页面的滚动高度设置给iframe的height
 - 跨域时，在iframe中将自己的的滚动高设置在本页面内的一个隐藏于父页面不跨域的iframe的hash值，
      在隐藏的iframe中将值取出，同未跨域一样设置到要自动调节高度的iframe的height
- [iframe 自动调节](https://www.cnblogs.com/xp1056/p/5583021.html)

---

### 答案 2（@forever-z-133，0 👍）

其实并不推荐这么做，苹果机上 iframe 就设不了高度，所以 iframe 的高度最好由其外层 div 来调节。

---
