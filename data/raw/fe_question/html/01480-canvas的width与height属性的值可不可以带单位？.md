---
id: "fe-1480"
title: "canvas的width与height属性的值可不可以带单位？"
issue_number: 1480
issue_url: "https://github.com/haizlin/fe-interview/issues/1480"
labels: ["html"]
created_at: "2019-11-04T20:36:48Z"
direction: "frontend"
category: "html"
---

# canvas的width与height属性的值可不可以带单位？

## 题目原文（来自 Issue #1480）

第203天 canvas的width与height属性的值可不可以带单位？

## 社区答案（2 条评论）

### 答案 1（@scoteryl，0 👍）

canvas本身有属性width和height，应该是不带单位赋值的
他也可以通过css进行设置，但会把画布进行拉伸

---

### 答案 2（@vkboo，0 👍）

经测试，width/height的属性值可以带单位且不会报错，但是无论是px还是em、rem，表现都和px一致，所以带单位没什么意义。

---
