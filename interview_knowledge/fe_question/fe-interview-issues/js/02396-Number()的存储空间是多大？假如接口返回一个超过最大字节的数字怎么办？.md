---
id: "fe-2396"
title: "Number()的存储空间是多大？假如接口返回一个超过最大字节的数字怎么办？"
issue_number: 2396
issue_url: "https://github.com/haizlin/fe-interview/issues/2396"
labels: ["js"]
created_at: "2020-05-18T20:40:20Z"
direction: "frontend"
category: "js"
---

# Number()的存储空间是多大？假如接口返回一个超过最大字节的数字怎么办？

## 题目原文（来自 Issue #2396）

第399天 Number()的存储空间是多大？假如接口返回一个超过最大字节的数字怎么办？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（1 条评论）

### 答案 1（@jsThin，2 👍）

Number类型的最大值为2的53次方，即9007199254740992，如果超过这个值，比如900719925474099222，那么得到的值会不精确，也就是900719925474099200

---
