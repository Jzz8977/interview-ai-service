---
id: "fe-144"
title: "title与h1、b与strong、i与em的区别分别是什么？"
issue_number: 144
issue_url: "https://github.com/haizlin/fe-interview/issues/144"
labels: ["html"]
created_at: "2019-05-24T20:32:24Z"
direction: "frontend"
category: "html"
---

# title与h1、b与strong、i与em的区别分别是什么？

## 题目原文（来自 Issue #144）

第39天 title与h1、b与strong、i与em的区别分别是什么？

## 社区答案（3 条评论）

### 答案 1（@git710，7 👍）

+ `title`标签写在body里面不会被渲染,只能写在head里面,对网站SEO比较重要
+ `h1`标签写在body里面,但是写在head里(不推荐),渲染的时候会自动渲染到body里面去
+ `b`标签与`strong`标签在表现上是一样的,都自带`font-weight: bold`属性
+ `i`标签与`em`标签在表现上是一样的,都自带`font-style: italic`属性
+ `b`标签与`i`标签是物理标记,告诉浏览器以何种格式显示文字
+ `strong`标签与`em`标签是逻辑标记,逻辑元素告诉浏览器这些文字有怎么样的重要性
> - **b**: bold ; 
> -  **strong**: strong ; 
> - **i**: Italic ; 
> - **em**: emphasize;

---

### 答案 2（@Konata9，0 👍）

关于 `title` 和 `h1`，`title` 是网页的标题。主要面向的对象是搜索引擎和通过搜索结果过来的人（面向外人，可以理解为报纸首页的标题）。而 `h1` 是网页内部的标题，是给已经进到页面的人看的（可以理解为报纸某个版面的大标题）。从人类的语境上来理解，两者并没有差别。

`b` 与 `strong` 的效果人眼上是无法区分的。在语义上，`b` 仅表示加粗既装饰用，我们应该使用 CSS 而不应该使用 `b`；而 `strong` 则表示被包围的内容很重要，是语气上的感觉。对于搜索引擎来说，会把 `b` 和 `strong` 视为同一含义。因此我们在使用上需要注意。

`i` 与 `em` 的区别类似 `b` 和 `strong` 的区别。`i` 用于斜体展示，我们应该使用 CSS 而不应该使用 `i`；而 `em` 则是对内容的强调，但程度没有 `strong` 那么高。同样，对搜索引擎来说，两者是没有区别的。

参考文章：
[title タグと h1 タグは完全同一がいい?](https://webtan.impress.co.jp/e/2013/09/06/15972)
[文字を強調するタグ strong・b・em・i の違いと SEO 効果](https://nandemo-nobiru.com/2096/)

---

### 答案 3（@smile-2008，0 👍）

关于 title 和 h1，title 是网页的标题。主要面向的对象是搜索引擎和通过搜索结果过来的人（面向外人，可以理解为报纸首页的标题）。而 h1 是网页内部的标题，是给已经进到页面的人看的（可以理解为报纸某个版面的大标题）。从人类的语境上来理解，两者并没有差别。

b 与 strong 的效果人眼上是无法区分的。在语义上，b 仅表示加粗既装饰用，我们应该使用 CSS 而不应该使用 b；而 strong 则表示被包围的内容很重要，是语气上的感觉。对于搜索引擎来说，会把 b 和 strong 视为同一含义。因此我们在使用上需要注意。

i 与 em 的区别类似 b 和 strong 的区别。i 用于斜体展示，我们应该使用 CSS 而不应该使用 i；而 em 则是对内容的强调，但程度没有 strong 那么高。同样，对搜索引擎来说，两者是没有区别的。



---
