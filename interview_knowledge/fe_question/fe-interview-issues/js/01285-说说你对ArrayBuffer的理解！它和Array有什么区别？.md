---
id: "fe-1285"
title: "说说你对ArrayBuffer的理解！它和Array有什么区别？"
issue_number: 1285
issue_url: "https://github.com/haizlin/fe-interview/issues/1285"
labels: ["js"]
created_at: "2019-10-01T20:35:08Z"
direction: "frontend"
category: "js"
---

# 说说你对ArrayBuffer的理解！它和Array有什么区别？

## 题目原文（来自 Issue #1285）

第169天 说说你对ArrayBuffer的理解！它和Array有什么区别？

## 社区答案（3 条评论）

### 答案 1（@wwqin，0 👍）

ArrayBuffer就是制定一个不可直接修改的、通用的、二进制的数据缓冲区。
与Array最大的不同应该就是不能直接修改

---

### 答案 2（@vkboo，0 👍）

* ArrayBuffer: 表示通用的、固定长度的原始二进制数据缓冲区。ArrayBuffer 不能直接操作，而是要通过类型数组对象或 DataView 对象来操作
* Array: 是JavaScript数组，可直接修改


---

### 答案 3（@xiaoqiangz，0 👍）

ArrayBuffer对象用来表示通用的、固定长度的原始二进制数据缓冲区，它不能直接操作，而是需要通过类型数组对象或DataView对象来操作。
Array: 是js数组对象，可操作该对象。

---
