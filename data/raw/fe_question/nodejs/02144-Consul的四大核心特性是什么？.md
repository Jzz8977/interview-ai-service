---
id: "fe-2144"
title: "Consul的四大核心特性是什么？"
issue_number: 2144
issue_url: "https://github.com/haizlin/fe-interview/issues/2144"
labels: ["NodeJs"]
created_at: "2020-03-26T03:00:14Z"
direction: "frontend"
category: "nodejs"
---

# Consul的四大核心特性是什么？

## 题目原文（来自 Issue #2144）

Consul的四大核心特性是什么？
作者：五月君
来源：https://github.com/Q-Angelo/Nodejs-Roadmap
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@zhaofeipeter，0 👍）

1.服务发现：可以方便的实现服务注册，通过DNS或者HTTP应用程序可以很容易的找到他所依赖的服务.

2.Key/Value存储：使用Key/Value进行数据存储。

3.多数据中心：Consul支持开箱即用的多数据中心。这意味着用户不需要担心建立额外的抽象层让业务扩展到多个区域

4.健康检查：可以对指定服务进行健康。检查例如，Response Status是否为200，避免将流量转发到不健康的服务上。

 

---
