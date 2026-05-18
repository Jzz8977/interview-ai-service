---
id: "fe-2739"
title: "请使用canvas画一个椭圆"
issue_number: 2739
issue_url: "https://github.com/haizlin/fe-interview/issues/2739"
labels: ["html"]
created_at: "2020-08-05T20:36:55Z"
direction: "frontend"
category: "html"
---

# 请使用canvas画一个椭圆

## 题目原文（来自 Issue #2739）

第478天 请使用canvas画一个椭圆
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@playboyzhang，0 👍）

<canvas id="myCanvas" width="200" height="100" style="border:1px solid #c3c3c3;"></canvas>
<script>
var c=document.getElementById("myCanvas");
var ctx=c.getContext("2d");
ctx.beginPath();
ctx.arc(95,50,40,0,2*Math.PI);
ctx.stroke();
</script>

---
