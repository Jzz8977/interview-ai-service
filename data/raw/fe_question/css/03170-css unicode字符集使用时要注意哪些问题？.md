---
id: "fe-3170"
title: "css unicode字符集使用时要注意哪些问题？"
issue_number: 3170
issue_url: "https://github.com/haizlin/fe-interview/issues/3170"
labels: ["css"]
created_at: "2020-11-10T20:38:19Z"
direction: "frontend"
category: "css"
---

# css unicode字符集使用时要注意哪些问题？

## 题目原文（来自 Issue #3170）

第575天 css unicode字符集使用时要注意哪些问题？
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@Taurues，0 👍）

1.文档需要声明为UTF-8
2.编号用在HTML中时，需要在前面加上&#符号
3.用于CSS文件中，但是需要用反斜杠\转义
4.用于JavaScript，和CSS用法一样，不过要用\u来转义
参考博客：https://blog.csdn.net/gyq04551/article/details/81975359

---
