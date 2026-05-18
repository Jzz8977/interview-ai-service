---
id: "fe-490"
title: "写个例子说明HTML5在移动端如何打开APP？"
issue_number: 490
issue_url: "https://github.com/haizlin/fe-interview/issues/490"
labels: ["html"]
created_at: "2019-06-22T21:14:58Z"
direction: "frontend"
category: "html"
---

# 写个例子说明HTML5在移动端如何打开APP？

## 题目原文（来自 Issue #490）

第68天 写个例子说明HTML5在移动端如何打开APP？

## 社区答案（4 条评论）

### 答案 1（@hengliyin，2 👍）

用 a 标签就可以，原理是使用 deeplink 。

```
<a href="yourapp://page/xxx" />
```


---

### 答案 2（@jintangWang，2 👍）

比如说：
``` html
<a href="zhihu://">打开知乎</a>
```
`Android` 是利用 `deeplink`， `iOS` 是利用 `URL Schemes`

---

### 答案 3（@smile-2008，2 👍）

> 比如说：
> 
> ```
> <a href="zhihu://">打开知乎</a>
> ```
> 
> `Android` 是利用 `deeplink`， `iOS` 是利用 `URL Schemes`



---

### 答案 4（@chenyuwen456456，0 👍）

以上 a标签 触发的 在微信内置浏览器中是无效的
可以使用 微信的开发标签实现 唤起app

---
