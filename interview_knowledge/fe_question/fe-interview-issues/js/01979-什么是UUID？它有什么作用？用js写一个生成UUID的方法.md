---
id: "fe-1979"
title: "什么是UUID？它有什么作用？用js写一个生成UUID的方法"
issue_number: 1979
issue_url: "https://github.com/haizlin/fe-interview/issues/1979"
labels: ["js"]
created_at: "2020-02-28T21:17:25Z"
direction: "frontend"
category: "js"
---

# 什么是UUID？它有什么作用？用js写一个生成UUID的方法

## 题目原文（来自 Issue #1979）

第319天 什么是UUID？它有什么作用？用js写一个生成UUID的方法
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（5 条评论）

### 答案 1（@longhui520，0 👍）

- UUID含义是通用唯一识别码 (Universally Unique Identifier)，
  这 是一个软件建构的标准，也是被开源软件基金会 (Open Software Foundation, OSF) 
  的组织应用在分布式计算环境 (Distributed Computing Environment, DCE) 领域的一部分。
- Math.random().toString(32).slice(2)

---

### 答案 2（@why-debug，0 👍）

不知道什么是UUID，楼主能解答吗？


---

### 答案 3（@zhaofeipeter，0 👍）

UUID就是全局唯一标识符。通过同一种算法生成的UUID在任何情况下不允许重复。
https://www.cnblogs.com/zhou195/p/7498537.html

---

### 答案 4（@bozaigao，0 👍）

全局唯一标识符

---

### 答案 5（@xiaoqiangz，0 👍）

UUID是通用唯一识别码，UUID是一种由算法生成的二进制长度为128位的数字标识符。UUID的格式为“xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx”，其中的 x 是 0-9 或 a-f范围内的一个32位十六进制数。在理想情况下，任何计算机和计算机集群都不会生成两个相同的UUID。
function guid() {
    function S4() {
        return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
    }
    return (S4() + S4() + "-" + S4() + "-" + S4() + "-" + S4() + "-" + S4() + S4() + S4());
}




---
