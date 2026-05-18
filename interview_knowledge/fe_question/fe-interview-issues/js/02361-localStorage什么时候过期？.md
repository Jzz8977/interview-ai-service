---
id: "fe-2361"
title: "localStorage什么时候过期？"
issue_number: 2361
issue_url: "https://github.com/haizlin/fe-interview/issues/2361"
labels: ["js"]
created_at: "2020-05-10T20:39:52Z"
direction: "frontend"
category: "js"
---

# localStorage什么时候过期？

## 题目原文（来自 Issue #2361）

第391天 localStorage什么时候过期？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（3 条评论）

### 答案 1（@summarychm，0 👍）

默认不会过期,只有手动清除或清除浏览器缓存才可以背清除掉,
如果想实现过期时间的功能,可在每条中存入过期时间,每次读取时看是否过期,过期就删除当前记录.

---

### 答案 2（@jsThin，0 👍）

localStorage的存储默认不会过期的，需要手动清理或者清除浏览器的缓存
也可以在缓存数据时设置过期时间

---

### 答案 3（@bozaigao，0 👍）

默认不会过期，除非清楚浏览器缓存或者手动删除，可以通过setItem里面缓存时间参数，取出来后做一个前后时间对比，如果超过时间限制的话就删除该缓存即可。

---
