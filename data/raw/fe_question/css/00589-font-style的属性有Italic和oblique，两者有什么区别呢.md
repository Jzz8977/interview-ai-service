---
id: "fe-589"
title: "font-style的属性有Italic和oblique，两者有什么区别呢"
issue_number: 589
issue_url: "https://github.com/haizlin/fe-interview/issues/589"
labels: ["css"]
created_at: "2019-07-08T20:34:20Z"
direction: "frontend"
category: "css"
---

# font-style的属性有Italic和oblique，两者有什么区别呢

## 题目原文（来自 Issue #589）

第84天 font-style的属性有Italic和oblique，两者有什么区别呢

## 社区答案（6 条评论）

### 答案 1（@fuhao97，9 👍）

italic和oblique都是向右倾斜的文字, 但区别在于Italic是指斜体字，而Oblique是倾斜的文字，对于没有斜体的字体应该使用Oblique属性值来实现倾斜的文字效果.

---

### 答案 2（@nowherebutup，6 👍）

粗浅的认识是:
文字具有斜体,正常体的属性,但不是每种文字都具有斜体的属性,所以当希望这些没有倾斜属性的文字产生倾斜的效果,就要使用oblique的属性,使其文字倾斜,产生italic的效果

---

### 答案 3（@smile-2008，1 👍）

> italic 是使用当前字体的斜体字体，而 oblique 只是单纯地让文字倾斜。
> 如果当前字体没有对应的斜体字体，则退而求其次，解析为 oblique，也就是单纯形状倾斜



---

### 答案 4（@dondonZh，0 👍）

母鸡

---

### 答案 5（@chenweihuan，0 👍）

> italic和oblique都是向右倾斜的文字, 但区别在于Italic是指斜体字，而Oblique是倾斜的文字，对于没有斜体的字体应该使用Oblique属性值来实现倾斜的文字效果.

>想问一下，哪些具体的字没有斜体啊？请教

---

### 答案 6（@LeiDeMing，0 👍）

italic 是使用当前字体的斜体字体，而 oblique 只是单纯地让文字倾斜。
如果当前字体没有对应的斜体字体，则退而求其次，解析为 oblique，也就是单纯形状倾斜

---
