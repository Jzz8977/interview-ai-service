---
id: "fe-162"
title: "span与span之间有看不见的空白间隔是什么原因引起的？有什么解决办法？"
issue_number: 162
issue_url: "https://github.com/haizlin/fe-interview/issues/162"
labels: ["css"]
created_at: "2019-05-28T20:36:24Z"
direction: "frontend"
category: "css"
---

# span与span之间有看不见的空白间隔是什么原因引起的？有什么解决办法？

## 题目原文（来自 Issue #162）

第43天 span与span之间有看不见的空白间隔是什么原因引起的？有什么解决办法？

## 社区答案（21 条评论）

### 答案 1（@canwdev，10 👍）

间隔是由于代码中的回车换行（空白节点）引起的。

```html
<style>
    .wrap>span {
      background: red;
    }
</style>
<div class="wrap">
  <span>hello</span>
  <span>world</span>
</div>
```

上面代码中的span可以明显地看到有间隔，解这几种决办法：

- 去掉换行，将 span 写成一行 `<span>hello</span><span>world</span>`
- 父元素使用 flex 布局：`.wrap {display: flex; flex-direction: row;}`
- 父元素设置 `font-size: 0;`，span 子元素再设置字体大小 `font-size: 16px;`
- span 子元素设置 `float: left`

---

### 答案 2（@zhyat，3 👍）

可能是设置成了inline-block。
第一种解决方案是，去掉span标签内的空白。
第二种解决方案是，设置margin负值，但要根据字体调整，不方便大规模使用。

---

### 答案 3（@zhangkuibao，3 👍）

~补充一下~
产生空白的原因：元素被当成行内元素排版的时候，元素之间的空白符（空格、回车换行等）都会被浏览器转换成一个空白字符，这个字符的大小受font-size影响

---

### 答案 4（@cleverboy32，1 👍）

@haizhilin2013 对啊 我就看不懂这道题在问啥 - -

---

### 答案 5（@xiangshuo1992，0 👍）

补充一下：
可以设置父元素 `font-size: 0;` 解决，或者父元素设置 `display:flex/inline-flex;`，
应该还有很多方案，欢迎补充。

---

### 答案 6（@cleverboy32，0 👍）

不是我吐槽 这题目也才粗糙了

---

### 答案 7（@xiangshuo1992，0 👍）

> 不是我吐槽 这题目也才粗糙了

@cleverboy32 题目确实不是很完美，亲可以PR提供优质题目哈。欢迎拍砖，但是高质量的喷才是能力的体现。

---

### 答案 8（@haizhilin2013，0 👍）

@cleverboy32 欢迎PR！

---

### 答案 9（@haizhilin2013，0 👍）

@cleverboy32 @xiangshuo1992 题目难易程度我一般是这么定义的。连续问3个why，如果我都能自己答得上来，表示这道题我懂了。
1. 出题者的意图是什么？
2. 造成这问题的表面原因和深入原因是什么？
3. 解决方案有哪些？哪个比较好？

---

### 答案 10（@undefinedYu，0 👍）

@楼上，你遇见过这bug不？

---
