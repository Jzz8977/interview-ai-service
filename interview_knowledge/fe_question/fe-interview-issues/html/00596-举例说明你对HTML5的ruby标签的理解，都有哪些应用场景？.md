---
id: "fe-596"
title: "举例说明你对HTML5的ruby标签的理解，都有哪些应用场景？"
issue_number: 596
issue_url: "https://github.com/haizlin/fe-interview/issues/596"
labels: ["html"]
created_at: "2019-07-10T20:41:45Z"
direction: "frontend"
category: "html"
---

# 举例说明你对HTML5的ruby标签的理解，都有哪些应用场景？

## 题目原文（来自 Issue #596）

第86天 举例说明你对HTML5的ruby标签的理解，都有哪些应用场景？

## 社区答案（5 条评论）

### 答案 1（@xiangshuo1992，18 👍）

```html
<section>
  <ruby class="spz">
    <rb>茕</rb>
    <rt>qióng</rt>
    <rb>茕</rb>
    <rt>qióng</rt>
    <rb>孑</rb>
    <rt>jié</rt>
    <rb>立</rb>
    <rt>lì</rt>
    <rb>沆</rb>
    <rt>hàng</rt>
    <rb>瀣</rb>
    <rt>xiè</rt>
    <rb>一</rb>
    <rt>yī</rt>
    <rb>气</rb>
    <rt>qì</rt>
  </ruby>
  <ruby class="spz">
    <rb>踽</rb>
    <rt>jǔ</rt>
    <rb>踽</rb>
    <rt>jǔ</rt>
    <rb>独</rb>
    <rt>dú</rt>
    <rb>行</rb>
    <rt>xíng</rt>
    <rb>醍</rb>
    <rt>tí</rt>
    <rb>醐</rb>
    <rt>hú</rt>
    <rb>灌</rb>
    <rt>guàn</rt>
    <rb>顶</rb>
    <rt>dǐng</rt>
  </ruby>
  <ruby class="spz">
    <rb>绵</rb>
    <rt>mián</rt>
    <rb>绵</rb>
    <rt>mián</rt>
    <rb>瓜</rb>
    <rt>guā</rt>
    <rb>瓞</rb>
    <rt>dié</rt>
    <rb>奉</rb>
    <rt>fèng</rt>
    <rb>为</rb>
    <rt>wéi</rt>
    <rb>圭</rb>
    <rt>guī</rt>
    <rb>臬</rb>
    <rt>niè</rt>
  </ruby>
  <ruby class="spz">
    <rb>龙</rb>
    <rt>lóng</rt>
    <rb>行</rb>
    <rt>xíng</rt>
    <rb>龘</rb>
    <rt>dá</rt>
    <rb>龘</rb>
    <rt>dá</rt>
    <rb>犄</rb>
    <rt>jī</rt>
    <rb>角</rb>
    <rt>jiǎo</rt>
    <rb>旮</rb>
    <rt>gā</rt>
    <rb>旯</rb>
    <rt>lá</rt>
  </ruby>
</section>
```
![image](https://user-images.githubusercontent.com/21164035/61017798-13f2a800-a3c7-11e9-951a-b18a3d2a20ec.png)


---

### 答案 2（@vuesea，5 👍）


<ruby class="spz">
	<rb>呵</rb>
	<rt>sha</rt>
	<rb>呵</rb>
	<rt>bi</rt>		
</ruby>


![image](https://user-images.githubusercontent.com/40725567/61118009-6799ea00-a4ca-11e9-8434-28f444b65e9f.png)


---

### 答案 3（@smile-2008，1 👍）

> ruby 包含多个rt,rp标签构成,用以表示注释



---

### 答案 4（@dondonZh，0 👍）

<ruby> 标签定义 ruby 注释（中文注音或字符）。

在东亚使用，显示的是东亚字符的发音。

与 <ruby> 以及 <rt> 标签一同使用：

ruby 元素由一个或多个字符（需要一个解释/发音）和一个提供该信息的 rt 元素组成，还包括可选的 rp 元素，定义当浏览器不支持 "ruby" 元素时显示的内容。 (摘自博客)

---

### 答案 5（@nowherebutup，0 👍）

ruby 包含多个rt,rp标签构成,用以表示注释

---
