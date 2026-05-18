---
id: "fe-2002"
title: "nodejs中require方法是同步还是异步操作？为什么？"
issue_number: 2002
issue_url: "https://github.com/haizlin/fe-interview/issues/2002"
labels: ["NodeJs"]
created_at: "2020-03-03T02:34:59Z"
direction: "frontend"
category: "nodejs"
---

# nodejs中require方法是同步还是异步操作？为什么？

## 题目原文（来自 Issue #2002）

nodejs中require方法是同步还是异步操作？为什么？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@zhaofeipeter，0 👍）

同步
因为经常用到模块，并且一般都在模块顶端引入，所以把require做成同步，有助于代码整洁有序，增强可读性。
但是，I/O密集的地方尽量不要用require。所有的同步，都会阻塞Node，直到调用完才能做其他事。
比如，在运行一个http服务，如果在每个请求上都用到require，就会遇到性能问题。
所以，require和其他同步操作通常放在程序最初加载的位置。

---

### 答案 2（@zsasjy，0 👍）

require是同步请求，require支持条件导入、动态导入等，因为require获取得到的是对应路径的module导出的内容。当导出内容发生变化时，再次导入得到的内容是最新的。读取文件采取的也是同步读取

---
