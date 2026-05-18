---
id: "fe-2743"
title: "请使用canvas画一个渐变的长方形"
issue_number: 2743
issue_url: "https://github.com/haizlin/fe-interview/issues/2743"
labels: ["html"]
created_at: "2020-08-06T20:37:25Z"
direction: "frontend"
category: "html"
---

# 请使用canvas画一个渐变的长方形

## 题目原文（来自 Issue #2743）

第479天 请使用canvas画一个渐变的长方形
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（2 条评论）

### 答案 1（@Alex-Li2018，0 👍）

[这里有一篇canvas封装的库](https://github.com/Alex-Li2018/wx-canvas-tool/blob/master/src/canvasTools.js)

---

### 答案 2（@Supremeyh，0 👍）

```
  <div class="wrap">
    <canvas class="myCanvas" id="myCanvas" width="200" height="200">canvas</canvas>
  </div>

  <script>
    const canvas = document.getElementById('myCanvas');
    const ctx = canvas.getContext('2d');

    const grd = ctx.createLinearGradient(0, 10, 100, 100);
    grd.addColorStop(0, 'red');
    grd.addColorStop(1, 'yellow');
    ctx.fillStyle = grd;
    ctx.fillRect(20, 20, 150 , 120);
  </script>
```

---
