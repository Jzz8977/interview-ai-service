---
id: "fe-275"
title: "有使用过HTML5的拖放API吗？说说你对它的理解"
issue_number: 275
issue_url: "https://github.com/haizlin/fe-interview/issues/275"
labels: ["html"]
created_at: "2019-06-16T20:39:16Z"
direction: "frontend"
category: "html"
---

# 有使用过HTML5的拖放API吗？说说你对它的理解

## 题目原文（来自 Issue #275）

第62天 有使用过HTML5的拖放API吗？说说你对它的理解

## 社区答案（6 条评论）

### 答案 1（@yxkhaha，3 👍）

* 图片默认自带拖拽功能，非图片元素设置draggable属性为true即可拖拽。
* 被拖拽元素的事件：
1. ondragstart 拖拽的一瞬间触发
2. ondrag 拖拽期间连续触发
3. ondragend 拖拽结束触发
* 目标元素事件（将拖拽元素释放的地方）：
1. ondragenter 进入目标元素触发（鼠标光标进入）
2. ondragover 进入离开目标元素连续触发
3. ondragleave 离开目标元素触发
4. ondrop 在目标元素上释放鼠标触发
* 默认状态下，一个元素不能放在另一个元素上面，需要在ondragover上阻止默认事件。

---

### 答案 2（@ducky-YFH，3 👍）

直接上例子
```html
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="ie=edge">
  <title>Document</title>
  <style>
    .box {
      display: inline-block;
      width: 30px;
      height: 30px;
      background: pink;
    }

    .container {
      width: 200px;
      height: 200px;
      border: 1px solid rgb(72, 182, 167);
    }
  </style>
</head>

<body>
  <div class="box" draggable="true"></div>
  <div class="container"></div>
  <script>
    let box = document.querySelector(".box");
    let container = document.querySelector(".container");
    // 移动元素
    box.addEventListener("dragstart", function (e) {
      console.log("我要移动了")
      e.dataTransfer.setData("box", e.target.className);
    })
    // 目标元素
    container.addEventListener("dragenter", function () {
      console.log("你每次进入我这里都会触发");
    })
    container.addEventListener("dragover", function (e) {
      // 要阻止浏览器默认行为，不然触发不了了下面的drop事件
      e.preventDefault();
      console.log("你每次在我里面都会不停地触发");
    })
    // drop 要阻止dragover才能触发
    container.addEventListener('drop', function (e) {
      console.log("在我里面松开鼠标就会触发");
      var data = e.dataTransfer.getData("box");
      e.target.appendChild(document.getElementsByClassName(data)[0]);
    })
    container.addEventListener("dragleave", function () {
      console.log("你离开我的时候就会触发");
    })
  </script>
</body>

</html>
```

---

### 答案 3（@forever-z-133，0 👍）

用来做过排序，还要写临时插入，最终放手插入和数据改变。
其实相比 jqueryUI 里的 draggable 插件，我们还需要写蛮多代码的。
但这个 api 也注定不会扩充到那么强大，可能标准之初大佬们就没打算去加入那些边界判断吧。
还有一点是，他和 scroll 一样，会存在边滑动边改变 scrollTop 这类尴尬的情况。

---

### 答案 4（@rocky-191，0 👍）

之前用过sortable.js来处理拖拽

---

### 答案 5（@Lucenova，0 👍）

jquery UI我使用过，提供的api已经差不多够用， 原生的在实现的拖拽的层面能有更大的自由度把

---

### 答案 6（@smile-2008，0 👍）

> * 图片默认自带拖拽功能，非图片元素设置draggable属性为true即可拖拽。
> * 被拖拽元素的事件：
> 
> 1. ondragstart 拖拽的一瞬间触发
> 2. ondrag 拖拽期间连续触发
> 3. ondragend 拖拽结束触发
> 
> * 目标元素事件（将拖拽元素释放的地方）：
> 
> 1. ondragenter 进入目标元素触发（鼠标光标进入）
> 2. ondragover 进入离开目标元素连续触发
> 3. ondragleave 离开目标元素触发
> 4. ondrop 在目标元素上释放鼠标触发
> 
> * 默认状态下，一个元素不能放在另一个元素上面，需要在ondragover上阻止默认事件。



---
