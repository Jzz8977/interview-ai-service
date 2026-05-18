---
id: "fe-2003"
title: "在两个iframe之间传递参数的方法有哪些？"
issue_number: 2003
issue_url: "https://github.com/haizlin/fe-interview/issues/2003"
labels: ["html"]
created_at: "2020-03-03T20:37:00Z"
direction: "frontend"
category: "html"
---

# 在两个iframe之间传递参数的方法有哪些？

## 题目原文（来自 Issue #2003）

第323天 在两个iframe之间传递参数的方法有哪些？
#1428
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（5 条评论）

### 答案 1（@ERIRJINQIAO，0 👍）

fdsf

---

### 答案 2（@longhui520，0 👍）

 - parent.frames['name'] 通过父级拿到另一iframe即可操作

---

### 答案 3（@forever-z-133，0 👍）

postMessage

---

### 答案 4（@omitchen，0 👍）

1. 通过postMessage与父级通过，父级传递消息
2. 通过websocket通信
3. 如果是同一个域名下
- 可用stroage，监听storageChange事件通信
- 通过web worker也可通信

---

### 答案 5（@zhaofeipeter，0 👍）

document.name

---
