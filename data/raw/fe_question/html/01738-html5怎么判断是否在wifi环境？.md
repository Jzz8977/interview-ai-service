---
id: "fe-1738"
title: "html5怎么判断是否在wifi环境？"
issue_number: 1738
issue_url: "https://github.com/haizlin/fe-interview/issues/1738"
labels: ["html"]
created_at: "2020-01-05T20:36:05Z"
direction: "frontend"
category: "html"
---

# html5怎么判断是否在wifi环境？

## 题目原文（来自 Issue #1738）

第265天 html5怎么判断是否在wifi环境？
[我也要出题](http://web.haizlin.cn/interview/)

## 社区答案（4 条评论）

### 答案 1（@ijse，0 👍）

https://developer.mozilla.org/en-US/docs/Web/API/Network_Information_API

```js
const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
console.log(connection.type === 'wifi')
```




---

### 答案 2（@omitchen，0 👍）

> https://developer.mozilla.org/en-US/docs/Web/API/Network_Information_API
> 
> ```js
> const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
> console.log(connection.type === 'wifi')
> ```
确定是type？


---

### 答案 3（@zhaofeipeter，0 👍）

NetworkInformation 在实验阶段，不可用

---

### 答案 4（@Wyt-GitHub8000，0 👍）

判断是否在 wifi 环境可以使用 navigator.connection 对象。navigator.connection 返回的是一个 NetworkInformation 对象，其中包含了当前网络的一些信息，包括当前网络连接的类型。其中，effectiveType 表示的就是当前网络连接的类型，可以是 slow-2g、2g、3g、4g 或 5g，而 effectiveType 为 wifi 表示当前网络连接为 wifi。

因此，可以使用以下代码来判断是否在 wifi 环境：

if (navigator.connection && navigator.connection.effectiveType === 'wifi') {
  console.log('当前连接为 wifi');
} else {
  console.log('当前连接不是 wifi');
}
需要注意的是，navigator.connection 对象并不是所有浏览器都支持，目前只有 Chrome 和 Firefox 浏览器支持该对象。而在其他浏览器中，可以通过判断网络连接的速度等参数来推测当前网络连接的类型。

---
