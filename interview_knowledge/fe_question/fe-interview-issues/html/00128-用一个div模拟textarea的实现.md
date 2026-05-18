---
id: "fe-128"
title: "用一个div模拟textarea的实现"
issue_number: 128
issue_url: "https://github.com/haizlin/fe-interview/issues/128"
labels: ["html"]
created_at: "2019-05-20T20:41:18Z"
direction: "frontend"
category: "html"
---

# 用一个div模拟textarea的实现

## 题目原文（来自 Issue #128）

第35天 用一个div模拟textarea的实现

## 社区答案（16 条评论）

### 答案 1（@AnsonZnl，10 👍）

哈哈 ，在补充一点，加上`overflow:auto;`会更像哦；
补充一下完整代码：
```
<!DOCTYPE html>
<html>
<head>
    <title>用一个div模拟textarea的实现</title>
</head>
<style>
.edit{
    width: 300px;
    height: 200px;
    padding: 5px;
    border: solid 1px #ccc;
    resize: both;
    overflow:auto;
}
</style>
<body>
    <h3>用一个div模拟textarea的实现</h3>
      <div class="edit" contenteditable="true">
        这里是可以编辑的内容，配合容器的 overflow ，多行截断，自定义滚动条，简直好用的不要不要的。
    </div>
</body>
</html>
```
我在codepen上做了一个演示地址，有兴趣的可以查看：https://codepen.io/ansonznl/pen/LozrgK

---

### 答案 2（@git710，3 👍）

上面的代码实现了div变为可编辑状态,但是textarea标签可以在右下角自由拉伸
```css
<div class="edit" contenteditable="true" style="resize: both"></div>
```
这样就可以啦

---

### 答案 3（@lizhesystem，1 👍）

添加一点，如果设置`contenteditable="true" `属性后，如果直接复制html内容的话会出现把样式也复制进去。

如果不需要该需求的话可以设置` contenteditable="plaintext-only"`就可以了，这个属性代表只可输入纯文本，但是复制的格式还是存在的。

contenteditable 属性可以设置这几个值：`"events", "caret", "typing", "plaintext-only", "true", and "false"`

---

### 答案 4（@xiangshuo1992，0 👍）

```html
  <div class="edit" contenteditable="true">这里是可以编辑的内容，配合容器的 overflow ，多行截断，自定义滚动条，简直好用的不要不要的</div>

```

---

### 答案 5（@18163759011，0 👍）

加上一个最小高度和最小宽度，这样用户体验会更好

---

### 答案 6（@xiangshuo1992，0 👍）

楼上都很赞

---

### 答案 7（@tzjoke，0 👍）

如果样子也要像的话，可以加上 `appearance` 属性。。。

---

### 答案 8（@Vi-jay，0 👍）

```html
<div  contenteditable="true"></div>
```


---

### 答案 9（@hc951221，0 👍）

楼上都是大佬，萌新佩服

---

### 答案 10（@Konata9，0 👍）

主要是利用了 HTML5 提供的 contenteditable 属性，让普通的 `div` 可以进行编辑。
结合 CSS 可以做到拉伸、滚动等效果。

如果需要对输入的值进行处理，就还需要用上 JS。

codepen 地址：https://codepen.io/Konata9/pen/yLBovJE

---
