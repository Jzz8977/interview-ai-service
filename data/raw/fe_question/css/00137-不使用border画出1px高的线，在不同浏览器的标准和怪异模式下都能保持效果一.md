---
id: "fe-137"
title: "不使用border画出1px高的线，在不同浏览器的标准和怪异模式下都能保持效果一样"
issue_number: 137
issue_url: "https://github.com/haizlin/fe-interview/issues/137"
labels: ["css"]
created_at: "2019-05-22T20:25:35Z"
direction: "frontend"
category: "css"
---

# 不使用border画出1px高的线，在不同浏览器的标准和怪异模式下都能保持效果一样

## 题目原文（来自 Issue #137）

第37天 不使用border画出1px高的线，在不同浏览器的标准和怪异模式下都能保持效果一样

## 社区答案（10 条评论）

### 答案 1（@yxkhaha，7 👍）

```
 <div style="width: 100%;height: 1px;"></div>
 <hr size="1">
```

---

### 答案 2（@sajiaHLX，3 👍）

既然是css那么就用css的方法啊！
`.box::after{
      content: "";
      display: block;
      width: 100px;
      height: 1px;
      background-color: black;
    }`

---

### 答案 3（@rocky-191，0 👍）

用border-image是否可以实现

---

### 答案 4（@tzjoke，0 👍）

我不知道不用border怎么搞，期待楼主公布答案~不过楼上的肯定不对，hr这个标签跨浏览器行为完全不同，就这么一个size属性绝对不行

---

### 答案 5（@Konata9，0 👍）

能想到的方法就是使用 `div` 的 `height` 进行模拟。

```css
.border {
  width: 100%;
  height: 1px;
  background: blue;
}
```

```html
<div class="border"></div>
```


---

### 答案 6（@blueRoach，0 👍）

height: 1px; background-color: red;

---

### 答案 7（@qiqingfu，0 👍）

box-shadow

---

### 答案 8（@hou499，0 👍）

```css
.box1 {
    height: 38px;
    width: 100%;
    box-shadow: 0 1px 0 0 #000;
}

.box2 {
    background-color: #000;
    height: 1px;
}

.box3:after{
    content: '';
    display: block;
    height: 1px;
    background-color: #000;
}

hr {
    height: 1px;
    border-width: 0;
    color: #000;
    background-color: #000;
}
```

```html
<div class="box1">
    <br>
    box-shadow
</div>

<br>
height: 1px;
<div class="box2"></div>

<br>
:after{... height: 1px;}
<div class="box3"></div>

<br>
hr
<hr>
```

![](https://raw.githubusercontent.com/hou499/cloudimg/master/img/line-1px.jpg)

不太明白标准和怪异模式的区别以及怎样设置，这四条线在各浏览器下都是1px，IE9以下不支持`box-shadow`，IE8以下不支持伪元素，IE5下第二条线是为什么会变成这样子有没有大佬能解下惑...

![](https://raw.githubusercontent.com/hou499/cloudimg/master/img/line-ie5.jpg)


---

### 答案 9（@smile-2008，0 👍）

> 能想到的方法就是使用 `div` 的 `height` 进行模拟。
> 
> ```css
> .border {
>   width: 100%;
>   height: 1px;
>   background: blue;
> }
> ```
> 
> ```
> <div class="border"></div>
> ```



---

### 答案 10（@an31742，0 👍）

.line {
  position: relative;
}

.line::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.5em; /* 调整这个值以控制线的位置 */
  width: 100%;
  height: 1px;
  background-color: black; /* 线的颜色 */
  transform-origin: 0 0;
  transform: scaleY(0.5); /* 调整这个值以控制线的粗细 */
}


---
