---
id: "fe-1375"
title: "HTML5的output是非常棒的一个标签，你对它有了解吗？"
issue_number: 1375
issue_url: "https://github.com/haizlin/fe-interview/issues/1375"
labels: ["html"]
created_at: "2019-10-15T20:36:12Z"
direction: "frontend"
category: "html"
---

# HTML5的output是非常棒的一个标签，你对它有了解吗？

## 题目原文（来自 Issue #1375）

第183天 HTML5的output是非常棒的一个标签，你对它有了解吗？

## 社区答案（6 条评论）

### 答案 1（@forever-z-133，1 👍）

既然觉得好用那就用起来呗，结果发现有点坑，
绑的是 oninput 事件，初始时是没结果的，那怎么 js 触发呢，但 dispatchEvent 不了；
后来异步想改公式怎么办，好像又回到了 addEventListener 上，拓展成问题；
冗长的 oninput 字符串；oninput 只能接收全局变量的函数。
嵌套 form 取的还是父级 form 的数据；

```html
<form onsubmit="return false" oninput="add(result, b, a)">
  <input type="range" name="b" value="50" max="20" /> +
  <input type="number" name="a" value="10" /> =
  <output name="result"></output>
</form>
```
```js
function add(output, ...doms) {
  output.value = doms.reduce((re, dom) => re + parseFloat(dom.value), 0);
}
```

但撇开这些，它依旧是很棒的概念，
自己用 vue 等写个 output 组件也有了依据标杆。

---

### 答案 2（@NicholasBaiYa，0 👍）

**output** 与 **input**对应，一个是输入,一个是输出.
```html
<form oninput="result.value=parseInt(a.value)+parseInt(b.value)">
    <input type="range" name="b" value="50" /> +
    <input type="number" name="a" value="10" /> =
    <output name="result"></output>
</form>
```

---

### 答案 3（@wh739789893，0 👍）

虽然没怎么看懂底层原理...但是感觉好厉害...我们学习的时候没遇见这个标签...看来还是我们学习的太少了..

---

### 答案 4（@liugezhou，0 👍）

> HTML <output> 标签表示计算或用户操作的结果。

> 从MDN Web文档中查到以下代码：
```
<form oninput="result.value=parseInt(a.value)+parseInt(b.value)">
    <input type="range" name="b" value="50" /> +
    <input type="number" name="a" value="10" /> =
    <output name="result"></output>
</form>
```
> 这种标签太不常用了，之前没听说过。
> 请问有人用到这个标签吗？

---

### 答案 5（@chenyunping66，0 👍）

output:表示计算用户操作的结果。开始表情和结束标签都不能省略。
oninput: 在用户输入时输出的计算属性
`<form oninput="result.value=parseInt(a.value)+parseInt(b.value)">
    <input type="range" name="b" value="50" /> +
    <input type="number" name="a" value="10" /> =
    <output name="result"></output>
</form>`

---

### 答案 6（@vkboo，0 👍）

[参考链接](https://github.com/haizlin/fe-interview/issues/1255#issuecomment-535035065)

---
