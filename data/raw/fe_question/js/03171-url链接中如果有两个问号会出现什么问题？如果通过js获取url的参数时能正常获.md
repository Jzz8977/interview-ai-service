---
id: "fe-3171"
title: "url链接中如果有两个问号会出现什么问题？如果通过js获取url的参数时能正常获取到吗？"
issue_number: 3171
issue_url: "https://github.com/haizlin/fe-interview/issues/3171"
labels: ["js"]
created_at: "2020-11-10T20:39:55Z"
direction: "frontend"
category: "js"
---

# url链接中如果有两个问号会出现什么问题？如果通过js获取url的参数时能正常获取到吗？

## 题目原文（来自 Issue #3171）

第575天 url链接中如果有两个问号会出现什么问题？如果通过js获取url的参数时能正常获取到吗？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@ferrinweb，0 👍）

测试地址
`https://github.com/haizlin/fe-interview/issues/3171?a=1&b=2?c=3`
获取参数
`console.info(location.search) // ?a=1&b=2?c=3`

---
