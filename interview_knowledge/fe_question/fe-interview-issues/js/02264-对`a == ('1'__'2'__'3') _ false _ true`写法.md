---
id: "fe-2264"
title: "对`a == ('1'||'2'||'3') ? false : true`写法进行改进，写出你优化后的方法"
issue_number: 2264
issue_url: "https://github.com/haizlin/fe-interview/issues/2264"
labels: ["js"]
created_at: "2020-04-19T20:39:28Z"
direction: "frontend"
category: "js"
---

# 对`a == ('1'||'2'||'3') ? false : true`写法进行改进，写出你优化后的方法

## 题目原文（来自 Issue #2264）

第370天 对`a == ('1'||'2'||'3') ? false : true`写法进行改进，写出你优化后的方法
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（4 条评论）

### 答案 1（@ferrinweb，4 👍）

`![1,2,3].includes(+a)`<br>or<br>`!['1', '2', '3'].includes(a + '')`<br>or<br>`!{1: true, 2: true, 3: true}[a]`


---

### 答案 2（@BeanYD，3 👍）

1. a == ('1' || '2' || '3')
2. ![1, 2, 3].includes(Number(a)) or !['1', '2', '3'].includes(String(a))

---

### 答案 3（@hywilliam，1 👍）

!/^[1|2|3]$/.test(a)

---

### 答案 4（@haizhilin2013，0 👍）

@ferrinweb

> `![1,2,3].includes(+a)`<br>or<br>`!['1', '2', '3'].includes(a + '')`<br>or<br>`!{1: true, 2: true, 3: true}[a]`
> 

三种写法！

---
