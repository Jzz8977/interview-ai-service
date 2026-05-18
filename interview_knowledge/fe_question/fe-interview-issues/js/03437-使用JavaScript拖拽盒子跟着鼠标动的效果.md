---
id: "fe-3437"
title: "使用JavaScript拖拽盒子跟着鼠标动的效果"
issue_number: 3437
issue_url: "https://github.com/haizlin/fe-interview/issues/3437"
labels: ["js"]
created_at: "2021-01-13T20:39:25Z"
direction: "frontend"
category: "js"
---

# 使用JavaScript拖拽盒子跟着鼠标动的效果

## 题目原文（来自 Issue #3437）

第639天 使用JavaScript拖拽盒子跟着鼠标动的效果
[3+1官网](http://www.h-camel.com/index.html)
[我也要出题](http://www.h-camel.com/contribution.html)

## 社区答案（1 条评论）

### 答案 1（@xujs0813，1 👍）

```html
#box {
        position: absolute;
        width: 100px;
        height: 100px;
        cursor: move;
        background: red;
      }
<div id="box"></div>
```
```js
// 简单滴
      const box = document.getElementById("box");
      box.addEventListener("mousedown", function (e) {
        const { clientX: startX, clientY: startY } = e;
        const {x: left, y: top} = box.getBoundingClientRect()

        window.addEventListener("mousemove", onMousemove);

        function onMousemove (event) {
          const { clientX: x, clientY: y } = event;
          const dx = x - startX;
          const dy = y - startY;
          box.style.top = dy + top + "px";
          box.style.left = dx + left + "px";
        };

        window.addEventListener("mouseup",unbind)

        function unbind(){
            window.removeEventListener("mousemove", onMousemove);
            window.removeEventListener('mouseup', unbind)
        }
      });
```


---
