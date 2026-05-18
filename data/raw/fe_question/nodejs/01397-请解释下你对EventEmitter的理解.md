---
id: "fe-1397"
title: "请解释下你对EventEmitter的理解"
issue_number: 1397
issue_url: "https://github.com/haizlin/fe-interview/issues/1397"
labels: ["NodeJs"]
created_at: "2019-10-18T02:30:36Z"
direction: "frontend"
category: "nodejs"
---

# 请解释下你对EventEmitter的理解

## 题目原文（来自 Issue #1397）

请解释下你对EventEmitter的理解

## 社区答案（2 条评论）

### 答案 1（@zhaofeipeter，0 👍）

事件触发与事件监听功能的封装

---

### 答案 2（@zsasjy，0 👍）

- EventEmitter是Node基于发布订阅模式实现的第三方库events
- EventEmitter多用于被继承，而并非直接使用
- EventEmitter中实现了on、emit、once、off、listen等其他功能
- 当on中监听newListener事件时，对应的回调会被自动派发

---
