---
id: "fe-743"
title: "a标签的href和onclick属性同时存在时哪个先触发？"
issue_number: 743
issue_url: "https://github.com/haizlin/fe-interview/issues/743"
labels: ["html"]
created_at: "2019-07-13T20:41:45Z"
direction: "frontend"
category: "html"
---

# a标签的href和onclick属性同时存在时哪个先触发？

## 题目原文（来自 Issue #743）

第89天 a标签的href和onclick属性同时存在时哪个先触发？

## 社区答案（5 条评论）

### 答案 1（@xxf1996，16 👍）

应该是`onclick`属性先触发，判断依据是在`onclik`中使用`preventDefault`方法可以阻止`a`标签的跳转，说明`a`标签的跳转行为是一个默认行为；如下：

```html
<a href="https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/a" onclick="event.preventDefault()">test</a>
```


---

### 答案 2（@xjt31012，16 👍）

测试了一下，是 `href` 里的先触发

---

### 答案 3（@kruzabc，1 👍）

```
<a href="javascript:alert(1)" onclick="alert(2)">点一下试试，看谁先触发</a>

<a href="javascript:alert(1)" onclick="alert(2);return false;">点一下试试</a>
```

`onclick`事件先触发， 如果函数执行返回`false`(全等), 则`href`不会被触发。
只在`chrome`  和 `frrefox` 中试过

---

### 答案 4（@haizhilin2013，0 👍）

@xjt31012 为什么呢？

---

### 答案 5（@huangsw0411，0 👍）

先执行onclick，最后载入到href的链接。

---
