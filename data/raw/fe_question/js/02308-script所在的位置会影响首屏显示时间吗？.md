---
id: "fe-2308"
title: "script所在的位置会影响首屏显示时间吗？"
issue_number: 2308
issue_url: "https://github.com/haizlin/fe-interview/issues/2308"
labels: ["js"]
created_at: "2020-04-28T20:40:38Z"
direction: "frontend"
category: "js"
---

# script所在的位置会影响首屏显示时间吗？

## 题目原文（来自 Issue #2308）

第379天 script所在的位置会影响首屏显示时间吗？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@jsThin，0 👍）

会，如果script放在头部，js的执行会阻塞dom树的构建

---
