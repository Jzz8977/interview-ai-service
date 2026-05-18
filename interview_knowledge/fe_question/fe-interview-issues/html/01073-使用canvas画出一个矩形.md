---
id: "fe-1073"
title: "使用canvas画出一个矩形"
issue_number: 1073
issue_url: "https://github.com/haizlin/fe-interview/issues/1073"
labels: ["html"]
created_at: "2019-08-16T20:33:54Z"
direction: "frontend"
category: "html"
---

# 使用canvas画出一个矩形

## 题目原文（来自 Issue #1073）

第123天 使用canvas画出一个矩形

## 社区答案（4 条评论）

### 答案 1（@ghost，0 👍）

```html
<canvas width="1000" height="500" id="cvs"></canvas>
...
<script>
document.getElementById('cvs').getContext('2d').fillRect(100, 100, 800, 300)
</script>
```

---

### 答案 2（@LiunanYang，0 👍）

```
<canvas id="canvas" width="300" height="300"></canvas>

<script>
  var canvas = document.getElementById("canvas")
  if(canvas.getContext){
    var ctx = canvas.getContext("2d")
    ctx.fillStyle="rgb(200,0,0)"
    ctx.fillRect(10,10,60,30)
  }
</script>
```

---

### 答案 3（@Joan428，0 👍）

`<script> var canvas = document.getElementById('canvas'); var ctx = canvas.getContext('2d'); ctx.beginPath(); ctx.rect(200,200,100,100); ctx.closePath(); ctx.stroke(); </script>`

---

### 答案 4（@Konata9，0 👍）

Canvas 中内置的图形只有矩形，其余图形都需要通过路径来进行绘制。可以使用 `canvas` 的 `fillRect` 方法来绘制矩形。

参考文档：[MDN Canvas 教程](https://developer.mozilla.org/zh-CN/docs/Web/API/Canvas_API)

---
