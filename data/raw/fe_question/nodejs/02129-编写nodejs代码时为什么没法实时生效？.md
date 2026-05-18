---
id: "fe-2129"
title: "编写nodejs代码时为什么没法实时生效？"
issue_number: 2129
issue_url: "https://github.com/haizlin/fe-interview/issues/2129"
labels: ["NodeJs"]
created_at: "2020-03-25T00:36:38Z"
direction: "frontend"
category: "nodejs"
---

# 编写nodejs代码时为什么没法实时生效？

## 题目原文（来自 Issue #2129）

编写nodejs代码时为什么没法实时生效？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（2 条评论）

### 答案 1（@zhaofeipeter，1 👍）

有缓存

---

### 答案 2（@zsasjy，1 👍）

node只能编译解释当前文件的代码，当文件代码发生改变时node并不会知道，因此需要重新用node执行

---
