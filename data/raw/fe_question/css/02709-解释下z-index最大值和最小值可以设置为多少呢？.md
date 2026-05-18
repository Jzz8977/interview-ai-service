---
id: "fe-2709"
title: "解释下z-index最大值和最小值可以设置为多少呢？"
issue_number: 2709
issue_url: "https://github.com/haizlin/fe-interview/issues/2709"
labels: ["css"]
created_at: "2020-07-29T20:38:02Z"
direction: "frontend"
category: "css"
---

# 解释下z-index最大值和最小值可以设置为多少呢？

## 题目原文（来自 Issue #2709）

第471天 解释下z-index最大值和最小值可以设置为多少呢？
#91，#1133
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@jianghurong，0 👍）

范围：-2147483648 ~ 2147483647。
解释:：js中数字最大范围是-2^53 ~ 2^53，预留最高一位作为符号位，所以可表示整型数字的范围是 -2^31 ~ 2^31 - 1。

---

### 答案 2（@Lokya，0 👍）

-2^53 到 2^53 -1 吧 

---
