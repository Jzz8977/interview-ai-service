---
id: "fe-122"
title: "Standards模式和Quirks模式有什么区别？"
issue_number: 122
issue_url: "https://github.com/haizlin/fe-interview/issues/122"
labels: ["html"]
created_at: "2019-05-19T20:34:30Z"
direction: "frontend"
category: "html"
---

# Standards模式和Quirks模式有什么区别？

## 题目原文（来自 Issue #122）

第34天 Standards模式和Quirks模式有什么区别？

## 社区答案（15 条评论）

### 答案 1（@tzjoke，5 👍）

楼上公式其实没必要，其实很简单，标准模式宽度就是内容本身，而怪异模式是内容加上padding加上border，但是不加margin

可以看到很多网站都使用 ` * { box-sizing: border-box; } ` 这个样式，因为浏览器默认是标准模式，也就是 `content-box` , 而大家其实更习惯使用怪异模式

---

### 答案 2（@github-linong，4 👍）

怪异盒模型：元素内容宽度=width-margin2-border2-padding2?

其实我建议这样说
标准盒模型：元素内容宽度=width，元素实际宽度=margin2+border2+padding2+width
怪异盒模型：元素内容宽度=width-border2-padding2，元素实际宽度=margin2+border2+padding2+width=margin2+width

http://jsrun.net/mhyKp/edit

---

### 答案 3（@xiangshuo1992，0 👍）

一开始我以为是浏览器的极速模式和兼容模式。

后来查了下是浏览器渲染模式，最大区别还是盒模型的解释吧
标准盒模型：元素实际宽度=margin*2+border*2+padding*2+width
怪异盒模型：元素内容宽度=width-margin*2-border*2-padding*2

后面的同学继续解释下

---

### 答案 4（@superXJg，0 👍）

楼上说的好。

---

### 答案 5（@cleverboy32，0 👍）

Standards 严格按照 w3c 统一标准， 怪异模式，兼容不同浏览器的规范

---

### 答案 6（@DarthVaderrr，0 👍）

怪异模式是IE的默认盒模型，我觉得这是IE浏览器唯一让我肯定的地方。盒子的大小就是你给定的样式的大小，不用自己计算padding和border造成的向外渲染的差值，布局很方便很稳定。

---

### 答案 7（@Konata9，0 👍）

总结一下前面老哥们的回答。毕竟提还是要自己答的。

怪异模式和标准模式最早是为了对旧版本网页进行兼容而设计的，可以通过 `<!DOCTYPE>` 来进行区分。

两者最主要的区别就是在盒子模型上，元素的宽度。
在标准模式下，元素的宽度只是指 width，如果添加了 `padding` 和 `border` 元素实际的宽度需要加上 `padding` 和 `border`s。
在怪异模式下，元素的 width 是包含了 `padding` 和 `border`。

通过 CSS 的 `{box-sizing: border-box;}` 来对盒模型进行设置。

虽然标准模式可以算是标准，但实际使用过程中怪异模式反而更符合人的直觉（个人认为）,这样可以减少对 `padding` 和 `border` 的额外计算。

---

### 答案 8（@zivenday，0 👍）

想问问大家，html5没有dtd，我知道是它不基于sgml，html4浏览器有自己的方式解释同一个html,导致诸多差异。那么这种差异和混合模式有什么关系。html5难道各个浏览器也有差异吧？为啥它不需要兼容各种模式呢

---

### 答案 9（@Toeat，0 👍）

怪异盒模型在移动端表现良好，标椎下百分比不好计算，用了box-sizing:border-box;可以让你在百分比布局下不打乱布局

---

### 答案 10（@adi0754，0 👍）

标准盒模型：元素内容宽度=width
怪异盒模型：元素内容宽度=width-border2-padding2

---
